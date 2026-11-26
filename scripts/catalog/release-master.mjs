// Release validation is separate from the earlier structural fixture validator.
import {validateMaster,units} from './master.mjs';
import {gtin,normalizeText} from './runtime-query.mjs';
export function validateReleaseMaster(db,{lock,registry,taxonomy,legacyRequired=[],compatibilityIds=[]}){
 const issues=validateMaster(db,{production:true});
 const fail=(name,rows)=>{if(rows.length)issues.push({name,rows});};
 const sources=new Map(lock.datasets.map(x=>[x.id,x]));
 if(sources.size!==lock.datasets.length)fail('duplicate source lock',lock.datasets.map(x=>x.id));
 fail('unpinned source registry',lock.datasets.filter(x=>!/^[a-f0-9]{64}$/.test(x.sha256??'' )||!x.rights||!x.attribution).map(x=>x.id));
 fail('unapproved source or mismatched lock',db.prepare('select * from source_datasets').all().filter(x=>{const s=sources.get(x.id);return !s||['release','url','sha256','rights','attribution'].some(k=>x[k]!==s[k]);}));
 const expected=Object.entries(units).sort(([a],[b])=>a<b?-1:1),actual=db.prepare('select key,unit from nutrient_definitions order by key').all().map(x=>[x.key,x.unit]);
 if(JSON.stringify(expected)!==JSON.stringify(actual))fail('canonical nutrient definitions',[actual]);
 const classes=db.prepare('select * from classifications').all(),parents=new Map(classes.map(x=>[x.id,x.parent_id]));
 const expectedClasses=new Map();
 for(const [family,children] of Object.entries(taxonomy.families)){expectedClasses.set(family,null);for(const child of children)expectedClasses.set(family+'/'+child,family);}
 fail('taxonomy mismatch',classes.filter(c=>!expectedClasses.has(c.id)||expectedClasses.get(c.id)!==c.parent_id));
 for(const c of classes){const seen=new Set();let id=c.id;while(id!==null&&id!==undefined){if(seen.has(id)){fail('taxonomy cycle',[c.id]);break;}seen.add(id);id=parents.get(id);}}
 const identities=new Map(registry.identities.map(x=>[x.id,x]));
 if(identities.size!==registry.identities.length||new Set(registry.identities.map(x=>x.identityKey)).size!==registry.identities.length)fail('duplicate registered identities',registry.identities);
 const entities=db.prepare('select * from entities').all(),canonical=new Set(entities.map(x=>x.id));
 fail('unregistered or mismatched active identity',entities.filter(e=>e.status==='active'&&(()=>{const r=identities.get(e.id);return !r||r.status!=='active'||r.kind!==e.kind||r.identityKey!==e.identity_key;})()));
 fail('blank active normalized name',entities.filter(e=>e.status==='active'&&!normalizeText(e.name)));
 fail('invalid GTIN checksum',db.prepare('select gtin from barcodes').all().filter(x=>gtin(x.gtin)!==x.gtin));
 const commercialRows=db.prepare("select e.id,e.brand,p.dataset_id,p.record_id,b.gtin,b.evidence,t.amount,t.unit from entities e join entity_publication p on p.entity_id=e.id join portions t on t.entity_id=e.id left join barcodes b on b.entity_id=e.id where e.status='active'").all().filter(x=>sources.get(x.dataset_id)?.root==='BrandedFoods');
 fail('invalid commercial provenance',commercialRows.filter(x=>{try{const c=JSON.parse(x.evidence),s=sources.get(x.dataset_id);return !x.brand||!c.market||!c.publicationDate||c.archiveSha256!==s.sha256||c.recordId!==x.record_id||gtin(c.sourceGtin)!==x.gtin||c.gtin!==x.gtin||x.unit!=='g'||c.servingSize!==x.amount||!['g','gram','grams'].includes(String(c.servingSizeUnit).toLowerCase());}catch{return true;}}));
 fail('multiple commercial barcode identities',commercialRows.filter((x,i,a)=>a.findIndex(y=>y.id===x.id)!==i));
 fail('legacy/canonical collision',db.prepare('select legacy_id from legacy_identifiers').all().filter(x=>canonical.has(x.legacy_id)));
 fail('active primary source or publication missing',db.prepare("select e.id from entities e left join entity_publication p on p.entity_id=e.id where e.status='active' and (p.entity_id is null or (e.kind='food' and (p.dataset_id is null or p.source_url='')))").all());
 fail('nutrient source not linked to entity',db.prepare("select n.entity_id,n.nutrient_key from nutrients n join entities e on e.id=n.entity_id where e.status='active' and n.dataset_id is not null and not exists(select 1 from entity_sources s where s.entity_id=n.entity_id and s.dataset_id=n.dataset_id and s.record_id=n.record_id)").all());
 fail('calculated recipe without ingredients or finished mass',db.prepare("select e.id from entities e join recipe_preparation r on r.entity_id=e.id where e.status='active' and e.kind='recipe' and r.method<>'published' and (r.finished_grams is null or not exists(select 1 from components c where c.parent_id=e.id))").all());
 // An active meal is a flat assembly of distinct finished items, not another recipe or raw-ingredient expansion.
 fail('invalid assembled meal composition',db.prepare("select e.id from entities e join portions p on p.entity_id=e.id left join components c on c.parent_id=e.id where e.status='active' and e.kind='meal' group by e.id having count(c.child_id)<2 or count(c.child_id)<>count(distinct c.child_id) or p.unit<>'g' or abs(p.amount-sum(c.grams))>1e-8").all());
 fail('meal barcode',db.prepare("select e.id from entities e join barcodes b on b.entity_id=e.id where e.kind='meal'").all());
 fail('meal nutrient reconciliation',db.prepare("select e.id,n.nutrient_key from entities e join portions p on p.entity_id=e.id join nutrients n on n.entity_id=e.id join components c on c.parent_id=e.id left join nutrients child on child.entity_id=c.child_id and child.nutrient_key=n.nutrient_key where e.status='active' and e.kind='meal' group by e.id,n.nutrient_key having case when count(child.amount)<>count(c.child_id) then n.amount is not null else n.amount is null or abs(n.amount-sum(child.amount*c.grams)/p.amount)>max(1e-9,abs(n.amount)*1e-12) end").all());
 const aliases=db.prepare("select l.legacy_id,e.status from legacy_identifiers l join entities e on e.id=l.entity_id").all();
 const resolved=new Set([...entities.filter(e=>e.status==='active').map(e=>e.id),...aliases.filter(a=>a.status==='active').map(a=>a.legacy_id),...compatibilityIds]);
 fail('missing legacy compatibility',legacyRequired.filter(id=>!resolved.has(id)));
 return issues;
}
export function masterRuntimeRecords(db,options){
 const issues=validateReleaseMaster(db,options);if(issues.length)throw Error('Master release validation failed: '+JSON.stringify(issues));
 const get=db.prepare('select * from nutrients where entity_id=? order by nutrient_key');
 const alias=db.prepare('select alias,locale from aliases where entity_id=? order by alias,locale');
 const barcode=db.prepare('select gtin from barcodes where entity_id=? order by gtin');
 const legacy=db.prepare('select legacy_id from legacy_identifiers where entity_id=? order by legacy_id');
 const components=db.prepare('select child_id,grams from components where parent_id=? order by position');
 const recipe=db.prepare('select method,finished_grams,evidence from recipe_preparation where entity_id=?');
 return db.prepare("select e.*,p.amount,p.unit,p.grams_per_ml,pub.source_label,pub.source_url,pub.fat_content,pub.quantity_grams from entities e join portions p on p.entity_id=e.id join entity_publication pub on pub.entity_id=e.id where e.status='active' order by e.id").all().map(r=>({id:r.id,kind:r.kind,name:r.name,category:r.classification_id,preparation:r.preparation,variety:r.variety,component:r.component,fatContent:r.fat_content,brand:r.brand,defaultAmount:r.amount,measureUnit:r.unit,gramsPerMl:r.grams_per_ml,quantityGrams:r.quantity_grams,sourceLabel:r.source_label,sourceUrl:r.source_url,per100:Object.fromEntries(get.all(r.id).map(n=>[n.nutrient_key,n.amount])),aliases:alias.all(r.id),barcodes:barcode.all(r.id).map(x=>x.gtin),legacyIds:legacy.all(r.id).map(x=>x.legacy_id),components:components.all(r.id).map(x=>({id:x.child_id,grams:x.grams})),...(r.kind==='recipe'&&recipe.get(r.id)?{recipe:(()=>{const p=recipe.get(r.id);try{return JSON.parse(p.evidence);}catch{return {method:p.method,finishedGrams:p.finished_grams,evidence:p.evidence};}})()}:{} )}));
}
