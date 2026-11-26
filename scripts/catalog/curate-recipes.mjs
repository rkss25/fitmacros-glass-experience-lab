// CL-2: published FNDDS finished profiles and separately pinned ingredient evidence.
// Existing master/runtime remain the only catalog authorities; no recipe is inferred from a name.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {normalizeText,searchRequest} from './runtime-query.mjs';
import {units} from './master.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const key=v=>String(v??'').trim();
const positive=v=>Number.isFinite(v)&&v>0;
const exactDescription=v=>normalizeText(String(v??'').replace(/\(includes foods for usda.s food distribution program\)/gi,''));
const ndb=v=>/^\d{1,6}$/.test(key(v))?String(Number(v)):null;
const core=['calories','protein','carbohydrates','total_fat'];
export function describeIngredientBatch(raw,foods){
 const byNdb=new Map();
 for(const f of foods){
  if(!['usda-sr-2018-04','usda-foundation-2026-10'].includes(f.source.datasetId))continue;
  const code=ndb(f.source.ndbNumber);if(!code)continue;
  const values=byNdb.get(code)??[];values.push(f);byNdb.set(code,values);
 }
 const sequences=new Set();
 const ingredients=[...raw].sort((a,b)=>Number(a.sequence)-Number(b.sequence)).map(row=>{
  const sequence=Number(row.sequence);
  if(!Number.isSafeInteger(sequence)||sequence<1||sequences.has(sequence)||!key(row.ingredientCode)||!key(row.ingredientDescription)||!Number.isFinite(row.grams)||row.grams<0||!key(row.retentionCode))throw Error('Invalid ingredient evidence row '+row.row);
  sequences.add(sequence);
  const code=ndb(row.ingredientCode);
  const matches=(code?byNdb.get(code)??[]:[]).filter(f=>exactDescription(f.source.description)===exactDescription(row.ingredientDescription));
  const foodId=matches.length===1?matches[0].id:null;
  return {...row,foodId,linkStatus:foodId?'exact-ndb-and-description':matches.length>1?'ambiguous-canonical-identity':code?'no-exact-canonical-food':'nested-or-special-source-code'};
 });
 if(!ingredients.length||!ingredients.some(i=>i.grams>0))throw Error('Empty ingredient evidence');
 const rawMassGrams=ingredients.reduce((s,i)=>s+i.grams,0);
 const moistureValues=[...new Set(ingredients.map(i=>i.moistureChange))];
 const moistureChange=moistureValues.length===1&&Number.isFinite(moistureValues[0])&&moistureValues[0]>-100?moistureValues[0]:null;
 const adjustedMassGrams=moistureChange===null?null:rawMassGrams*(1+moistureChange/100);
 // FNDDS weights describe source formulation batches, not necessarily 100 g.
 // Apply the documented recipe-level moisture change to total raw batch mass.
 // Derived model yield, not a measured cooked weight or nutrient recalculation.
 const finishedGrams=positive(adjustedMassGrams)?adjustedMassGrams:null;
 const positiveRows=ingredients.filter(i=>i.grams>0);
 const allLinked=positiveRows.every(i=>i.foodId!==null);
 const components=allLinked&&finishedGrams!==null?positiveRows.map(i=>({id:i.foodId,grams:i.grams,evidence:i})):[];
 return {ingredients,rawMassGrams,moistureChange,adjustedMassGrams,finishedGrams,allLinked,components,linkedCount:ingredients.filter(i=>i.foodId!==null).length};
}
// Independent calculated path for a future explicitly reviewed formulation. Do not use it to replace a published FNDDS profile.
// Each contributing nutrient requires its own measured/approved retention factor when adjustment is requested.
export function calculateRecipeProfile(ingredients,finishedGrams,{method,finishedMassEvidence,waterAdjustmentGrams=null}={}){
 if(!positive(finishedGrams)||!key(finishedMassEvidence)||!ingredients.length||!['ingredient_calculated','yield_adjusted','retention_adjusted','standardized'].includes(method))throw Error('Recipe calculation requires explicit method and finished mass evidence');
 const mass=ingredients.reduce((s,i)=>{if(!positive(i.grams)||!i.per100||!key(i.evidence))throw Error('Invalid calculated ingredient');return s+i.grams;},0);
 if(method==='ingredient_calculated'&&Math.abs(mass-finishedGrams)>1e-8)throw Error('Unadjusted recipe mass mismatch');
 if(waterAdjustmentGrams!==null&&!Number.isFinite(waterAdjustmentGrams))throw Error('Invalid water adjustment');
 const per100={};
 for(const k of Object.keys(units)){
  let amount=0,unknown=false;
  for(const i of ingredients){
   const value=i.per100[k];
   const factor=method==='retention_adjusted'?i.retention?.[k]:1;
   if(factor!=null&&(!Number.isFinite(factor)||factor<0||factor>1))throw Error('Invalid retention factor '+k);
   if(value==null||factor==null){unknown=true;break;}
   if(!Number.isFinite(value)||value<0)throw Error('Invalid ingredient nutrient '+k);
   amount+=value*i.grams/100*factor;
  }
  if(k==='water'&&Math.abs(mass-finishedGrams)>1e-8){
   if(waterAdjustmentGrams===null)unknown=true;
   else amount+=waterAdjustmentGrams;
  }
  if(!unknown&&amount<0)throw Error('Negative finished nutrient '+k);
  per100[k]=unknown?null:amount*100/finishedGrams;
 }
 return per100;
}
export function loadPublishedRecipes(staging,sourceLock,selection,rows,foods,registry,taxonomy){
 const dir=resolve(staging,'evidence/fndds-ingredients'),receipt=read(resolve(dir,'receipt.json')),raw=read(resolve(dir,'ingredient-rows.json'));
 if(receipt.status!=='normalized-pinned-review'||receipt.sha256!==sourceLock.sha256||receipt.url!==sourceLock.url||receipt.bytes!==sourceLock.bytes||receipt.ingredientRows!==raw.length||receipt.unparsedRows.length)throw Error('FNDDS ingredient source pin or normalization mismatch');
 const groups=new Map();
 for(const i of raw){const list=groups.get(i.foodCode)??[];list.push(i);groups.set(i.foodCode,list);}
 const sourceRows=new Map(rows.filter(r=>r.datasetId==='usda-fndds-2021-2023').map(r=>[r.recordId,r]));
 const registered=new Map(registry.identities.map(r=>[r.id,r])),ids=new Set(),keys=new Set(),sourceIds=new Set(),selected=[],pending=[];
 for(const item of selection.items){
  const id=item.id,reg=registered.get(id),[family,child,...extra]=item.category.split('/');
  if(!reg||reg.kind!=='recipe'||reg.identityKey!==item.identityKey||!['active','reserved'].includes(reg.status)||ids.has(id)||keys.has(item.identityKey)||family!=='recipes'||extra.length||!taxonomy.families[family]?.includes(child)||item.source.datasetId!=='usda-fndds-2021-2023'||sourceIds.has(item.source.recordId))throw Error('Invalid recipe identity '+id);
  ids.add(id);keys.add(item.identityKey);sourceIds.add(item.source.recordId);
  const r=sourceRows.get(item.source.recordId);
  const hold=(reason,detail=null)=>pending.push({id,source:item.source,reason,detail});
  if(!r||!r.foodCode||String(r.foodCode).startsWith('9999')||r.missingCore.length){hold('source-missing-or-ingredient-only');continue;}
  const portions=r.portionCandidates.filter(p=>p.sourcePortionId===item.portion.sourcePortionId);
  if(portions.length!==1||portions[0].gramWeight!==item.portion.expectedGrams||!positive(portions[0].gramWeight)||!key(portions[0].description)||/not specified|quantity not|amount not|dry, yields/i.test(portions[0].description)){hold('portion-mismatch');continue;}
  const p=portions[0],ingredientRows=groups.get(String(r.foodCode))??[];
  if(!ingredientRows.length||ingredientRows.some(i=>exactDescription(i.description)!==exactDescription(r.description))){hold('ingredient-source-description-or-code-mismatch',r.description);continue;}
  let batch;try{batch=describeIngredientBatch(ingredientRows,foods);}catch(e){hold('ingredient-evidence-invalid',e.message);continue;}
  const name=item.name??r.description;
  if(!normalizeText(name))throw Error('Empty recipe name '+id);
  const aliases=item.aliases??[];
  for(const a of aliases)searchRequest(a);
  const metadata={method:'published',compositionAuthority:'USDA FNDDS published finished-food nutrient profile; representative generic nutritional formulation, not a cookbook or exact product ingredient list',foodCode:String(r.foodCode),sourceRecordId:r.recordId,sourceDescription:r.description,ingredientSourceId:sourceLock.id,ingredientSourceSha256:sourceLock.sha256,portion:{sourcePortionId:p.sourcePortionId,label:p.description,grams:p.gramWeight},ingredientWeightBasis:'source edible ingredient weights for the whole model batch before recipe-level moisture adjustment; not per-serving weights; scale by serving grams / finishedGrams when needed; do not sum component nutrients to replace published profile',ingredients:batch.ingredients,rawMassGrams:batch.rawMassGrams,moistureChangePercent:batch.moistureChange,adjustedMassGrams:batch.adjustedMassGrams,finishedGrams:batch.finishedGrams,yieldStatus:batch.finishedGrams===null?'unresolved-source-model-yield':batch.moistureChange===0?'source-model-no-moisture-adjustment':'source-model-moisture-adjusted-batch',retentionStatus:'source retention codes retained; published nutrition not adjusted again',componentStatus:batch.components.length?'complete-exact-canonical-batch':'source-evidence-only; unresolved canonical mapping or yield',linkedCount:batch.linkedCount};
  selected.push({...item,name,aliases,source:r,defaultAmount:p.gramWeight,measureUnit:'g',metadata,components:batch.components});
 }
 return {selected,pending,receipt};
}
export function populateRecipeMaster(db,recipes,{sourceLock}){
 const record=db.prepare('insert into source_records values (?,?,?)');
 const entity=db.prepare("insert into entities(id,kind,name,classification_id,identity_key,preparation,status) values (?,'recipe',?,?,?,null,'active')");
 const link=db.prepare('insert into entity_sources values (?,?,?)');
 const alias=db.prepare('insert into aliases values (?,?,?)');
 const nutrient=db.prepare('insert into nutrients values (?,?,?,?,?,?,?)');
 const portion=db.prepare('insert into portions values (?,?,?,?,?,?)');
 const publication=db.prepare('insert into entity_publication(entity_id,source_label,source_url,dataset_id,record_id) values (?,?,?,?,?)');
 const prep=db.prepare('insert into recipe_preparation values (?,?,?,?)');
 const component=db.prepare('insert into components values (?,?,?,?,?)');
 db.exec('begin');
 try{
 for(const f of recipes){
  const s=f.source,m=f.metadata;
  record.run(s.datasetId,s.recordId,s.description);record.run(sourceLock.id,m.foodCode,s.description);
  entity.run(f.id,f.name,f.category,f.identityKey);link.run(f.id,s.datasetId,s.recordId);link.run(f.id,sourceLock.id,m.foodCode);
  const seen=new Set();
  for(const a of f.aliases){const k=normalizeText(a);if(seen.has(k))continue;seen.add(k);alias.run(f.id,a,'en');}
  for(const [k,n] of Object.entries(s.nutrients))nutrient.run(f.id,k,n.amount,n.method,s.datasetId,s.recordId,JSON.stringify({basis:'published finished edible per100g; not recalculated',observations:n.evidence,reason:n.reason??null}));
  portion.run(f.id,f.defaultAmount,'g',JSON.stringify(m.portion),null,null);
  publication.run(f.id,'USDA FNDDS 2021–2023 · published generic recipe','https://fdc.nal.usda.gov/food-details/'+s.recordId+'/nutrients',s.datasetId,s.recordId);
  prep.run(f.id,'published',m.finishedGrams,JSON.stringify(m));
  for(const [position,c] of f.components.entries())component.run(f.id,position,c.id,c.grams,JSON.stringify(c.evidence));
 }
 db.exec('commit');
 }catch(e){db.exec('rollback');throw e;}
}
