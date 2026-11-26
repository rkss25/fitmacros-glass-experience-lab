// CL-1 food curation: exact identity proposals + pinned source records, not automatic USDA imports.
import {normalizeText} from './runtime-query.mjs';
const exact=value=>String(value??'').trim().replace(/\s+/g,' ').toLowerCase();
const ndb=value=>String(value??'').padStart(5,'0');
const nist='https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-us-customary-measures-metric';
const volumeUnits={
 ml:{mlPerUnit:1,labels:['ml','milliliter','millilitre'],authority:'SI metric volume'},
 liter:{mlPerUnit:1000,labels:['liter','litre'],authority:'SI metric volume'},
 fl_oz_us:{mlPerUnit:29.57,labels:['fl oz'],authority:nist},
 tsp_us:{mlPerUnit:4.93,labels:['tsp','teaspoon'],authority:nist},
 tbsp_us:{mlPerUnit:14.79,labels:['tbsp','tablespoon','serving 1 tbsp'],authority:nist}
};
export const sourceKey=(datasetId,recordId)=>datasetId+':'+recordId;
export function validateProposals(items,registry,taxonomy,lock){
 const ids=new Set(),keys=new Set(),identities=new Map(registry.identities.map(r=>[r.id,r]));
 if(identities.size!==registry.identities.length)throw Error('Duplicate registry ID');
 for(const item of items){
  const r=identities.get(item.id),[family,child,...extra]=String(item.category).split('/');
  if(!r||r.kind!=='food'||r.identityKey!==item.identityKey||!['reserved','active'].includes(r.status)||ids.has(item.id)||keys.has(item.identityKey))throw Error('Unregistered or duplicate proposal '+item.id);
  if(extra.length||!taxonomy.families[family]?.includes(child))throw Error('Unknown classification '+item.category);
  if(!normalizeText(item.name)||!Array.isArray(item.aliases)||item.aliases.some(a=>typeof a!=='string'||!normalizeText(a)))throw Error('Invalid names/aliases '+item.id);
  const source=lock.datasets.find(s=>s.id===item.source?.datasetId);
  if(!source||source.root==='SurveyFoods'||!exact(item.source.description)||item.source.recordId!=null&&!/^\d+$/.test(item.source.recordId))throw Error('Unapproved Food source '+item.id);
  const p=item.portion;
  if(!['g','mL'].includes(p?.unit)||!Array.isArray(p.labels)||!p.labels.length||p.labels.some(x=>!exact(x))||!Number.isFinite(p.factor)||p.factor<=0||p.factor>10)throw Error('Invalid portion proposal '+item.id);
  if(p.sourceAmount!=null&&(!Number.isFinite(p.sourceAmount)||p.sourceAmount<=0||p.sourcePortionId==null))throw Error('Invalid explicit source quantity '+item.id);
  if(p.unit==='mL'&&(!item.source.recordId||p.sourcePortionId==null||p.sourceAmount==null||!volumeUnits[p.volumeUnit]||p.labels.some(l=>!volumeUnits[p.volumeUnit].labels.includes(exact(l)))||!Number.isFinite(p.defaultMl)||p.defaultMl<=0||p.factor!==1||p.labels.some(l=>exact(l)==='serving 1 tbsp')&&p.sourceAmount!==1))throw Error('Invalid portion: liquid needs exact volume evidence '+item.id);
  if(p.sourcePortionId!=null&&(!Number.isSafeInteger(p.sourcePortionId)||!Number.isFinite(p.expectedGrams)||p.expectedGrams<=0))throw Error('Invalid explicit portion evidence '+item.id);
  ids.add(item.id);keys.add(item.identityKey);
 }
}
export function selectFood(item,rows){
 const same=rows.filter(r=>r.datasetId===item.source.datasetId&&exact(r.description)===exact(item.source.description)&&(!item.source.ndbNumber||ndb(r.ndbNumber)===item.source.ndbNumber)&&(!item.source.recordId||r.recordId===item.source.recordId));
 const pending=(reason,extra={})=>({id:item.id,name:item.name,identityKey:item.identityKey,category:item.category,reason,...extra});
 if(same.length!==1)return {pending:pending(same.length?'ambiguous_source':'source_description_not_found',{matches:same.map(r=>({datasetId:r.datasetId,recordId:r.recordId,description:r.description}))})};
 const source=same[0];
 if(source.missingCore.length)return {pending:pending('incomplete_core',{recordId:source.recordId,missingCore:source.missingCore})};
 const p=item.portion;
 const eligible=source.portionCandidates.filter(x=>x.amount===(p.sourceAmount??1)&&Number.isSafeInteger(x.sourcePortionId)&&x.sourcePortionId>0&&Number.isFinite(x.gramWeight)&&x.gramWeight>0&&x.gramWeight*p.factor<=5000);
 let chosen=null,matchedLabel=null;
 for(const label of p.labels){
  const matches=eligible.filter(x=>(p.sourcePortionId==null||x.sourcePortionId===p.sourcePortionId)&&[x.modifier,x.description,x.measureUnit].some(v=>exact(v)===exact(label)));
  if(!matches.length)continue;
  if(new Set(matches.map(x=>x.gramWeight)).size!==1)return {pending:pending('ambiguous_portion',{recordId:source.recordId,portionCandidates:source.portionCandidates})};
  chosen=[...matches].sort((a,b)=>a.sourcePortionId-b.sourcePortionId)[0];matchedLabel=label;break;
 }
 if(!chosen||p.expectedGrams!=null&&chosen.gramWeight!==p.expectedGrams)return {pending:pending('portion_evidence_unresolved',{recordId:source.recordId,portionCandidates:source.portionCandidates})};
 const conversion=p.unit==='mL'?volumeUnits[p.volumeUnit]:null;
 const sourceVolumeMl=conversion?chosen.amount*conversion.mlPerUnit:null;
 const gramsPerMl=conversion?chosen.gramWeight/sourceVolumeMl:null;
 const amount=conversion?p.defaultMl:chosen.gramWeight*p.factor;
 if(conversion&&(!Number.isFinite(gramsPerMl)||gramsPerMl<=0||amount*gramsPerMl>5000))return {pending:pending('invalid_density',{recordId:source.recordId})};
 const densityEvidence=conversion?{method:'estimate from same source gram mass and explicit volume; not laboratory density',datasetId:source.datasetId,recordId:source.recordId,portionId:chosen.sourcePortionId,sourceLabel:matchedLabel,sourceAmount:chosen.amount,sourceGramWeight:chosen.gramWeight,sourceVolumeMl,mlPerUnit:conversion.mlPerUnit,conversionAuthority:conversion.authority,gramsPerMl}:null;
 return {food:{...item,source,defaultAmount:amount,measureUnit:p.unit,gramsPerMl,densityEvidence,portionEvidence:{basis:conversion?'explicit curator metric-volume default supported by same-record volume/mass evidence':'source mass multiplied by explicit curator portion factor',datasetId:source.datasetId,recordId:source.recordId,portionId:chosen.sourcePortionId,sourceLabel:matchedLabel,sourceAmount:chosen.amount,sourceGramWeight:chosen.gramWeight,factor:p.factor,defaultAmount:amount,unit:p.unit,...(chosen.sourceMeasureEvidence?{sourceMeasureEvidence:chosen.sourceMeasureEvidence}:{}),...(conversion?{densityEvidence}:{})}}};
}
export function curateFoods(items,rows,options){
 validateProposals(items,options.registry,options.taxonomy,options.lock);
 const selected=[],pending=[],used=new Set();
 for(const item of [...items].sort((a,b)=>a.id<b.id?-1:1)){
  const result=selectFood(item,rows);
  if(result.pending){pending.push(result.pending);continue;}
  const food=result.food,key=sourceKey(food.source.datasetId,food.source.recordId);
  if(used.has(key))throw Error('One source record assigned to multiple canonical identities: '+key);
  used.add(key);selected.push(food);
 }
 return {selected,pending};
}
export function populateFoodMaster(db,selected,{lock,taxonomy}){
 const dataset=db.prepare('insert into source_datasets values (?,?,?,?,?,?)');
 const record=db.prepare('insert into source_records values (?,?,?)');
 const classification=db.prepare('insert into classifications values (?,?,?)');
 const entity=db.prepare('insert into entities(id,kind,name,classification_id,identity_key,preparation,variety,component,brand,status) values (?,?,?,?,?,?,?,?,?,?)');
 const alias=db.prepare('insert into aliases values (?,?,?)');
 const link=db.prepare('insert into entity_sources values (?,?,?)');
 const nutrient=db.prepare('insert into nutrients values (?,?,?,?,?,?,?)');
 const portion=db.prepare('insert into portions values (?,?,?,?,?,?)');
 const publication=db.prepare('insert into entity_publication(entity_id,source_label,source_url,dataset_id,record_id,fat_content,quantity_grams,quantity_evidence) values (?,?,?,?,?,?,?,?)');
 const barcode=db.prepare('insert into barcodes values (?,?,?)');
 const readable=s=>s.replaceAll('_',' ');
 db.exec('begin');
 try{
 for(const s of [...lock.datasets].sort((a,b)=>a.id<b.id?-1:1))dataset.run(s.id,s.release,s.url,s.sha256,s.rights,s.attribution);
 for(const [family,children] of Object.entries(taxonomy.families).sort(([a],[b])=>a<b?-1:1)){
  classification.run(family,null,readable(family));
  for(const child of [...children].sort())classification.run(family+'/'+child,family,readable(child));
 }
 for(const f of selected){
  const s=f.source, datasetInfo=lock.datasets.find(x=>x.id===s.datasetId);
  record.run(s.datasetId,s.recordId,s.description);
  entity.run(f.id,'food',f.name,f.category,f.identityKey,f.preparation??null,f.variety??null,f.component??null,f.brand??null,'active');
  link.run(f.id,s.datasetId,s.recordId);
  if(s.commercial)barcode.run(s.commercial.gtin,f.id,JSON.stringify(s.commercial));
  const seen=new Set();
  for(const a of [...f.aliases].sort()){const key=normalizeText(a);if(seen.has(key))continue;seen.add(key);alias.run(f.id,a,'en');}
  for(const [key,n] of Object.entries(s.nutrients))nutrient.run(f.id,key,n.amount,n.method,s.datasetId,s.recordId,JSON.stringify({basis:s.basis,reason:n.reason??null,observations:n.evidence}));
  portion.run(f.id,f.defaultAmount,f.measureUnit,JSON.stringify(f.portionEvidence),f.gramsPerMl,f.densityEvidence?JSON.stringify(f.densityEvidence):null);
  publication.run(f.id,datasetInfo.publicationLabel??('USDA FoodData Central · '+datasetInfo.release),datasetInfo.publicationUrl??('https://fdc.nal.usda.gov/food-details/'+s.recordId+'/nutrients'),s.datasetId,s.recordId,f.fatContent??null,null,null);
 }
 db.exec('commit');
 }catch(e){db.exec('rollback');throw e;}
}
