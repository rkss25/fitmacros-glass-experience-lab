// CL-3: assembled meals only. Canonical Foods and finished Recipes are atomic contributors.
import {units} from './master.mjs';
import {normalizeText,searchRequest} from './runtime-query.mjs';
import {calculateRecipeProfile} from './curate-recipes.mjs';
const positive=v=>Number.isFinite(v)&&v>0;
export function compileMeals(selection,foods,recipes,registry,taxonomy){
 if(selection.schemaVersion!==1||selection.method!=='fitmacros-authored-assembled-meal'||!Array.isArray(selection.items)||!selection.items.length)throw Error('Invalid meal selection');
 const children=new Map([...foods.map(f=>[f.id,{...f,kind:'food'}]),...recipes.map(f=>[f.id,{...f,kind:'recipe'}])]);
 const registered=new Map(registry.identities.map(r=>[r.id,r])),ids=new Set(),names=new Set(),signatures=new Set();
 return selection.items.map(m=>{
  const reg=registered.get(m.id),[family,category,...extra]=m.category.split('/'),nameKey=normalizeText(m.name);
  if(!reg||reg.kind!=='meal'||reg.identityKey!==m.identityKey||!['active','reserved'].includes(reg.status)||family!=='meals'||extra.length||!taxonomy.families.meals?.includes(category)||ids.has(m.id)||!nameKey||names.has(nameKey)||children.has(m.id)||!Array.isArray(m.aliases))throw Error('Invalid meal identity '+m.id);
  ids.add(m.id);names.add(nameKey);for(const a of m.aliases)searchRequest(a);
  if(!Array.isArray(m.components)||m.components.length<2||m.components.length>12)throw Error('Invalid meal component count '+m.id);
  const seen=new Set();
  const components=m.components.map(c=>{
   const f=children.get(c.id);
   if(!f||seen.has(c.id)||!positive(c.amount)||!['g','mL'].includes(c.unit))throw Error('Invalid meal component '+m.id+' '+c.id);
   seen.add(c.id);
   if(c.unit==='mL'&&(f.kind!=='food'||f.measureUnit!=='mL'||!positive(f.gramsPerMl)||!f.densityEvidence))throw Error('Unverified meal volume conversion '+c.id);
   const grams=c.unit==='mL'?c.amount*f.gramsPerMl:c.amount;
   if(!positive(grams)||grams>5000)throw Error('Invalid meal mass '+c.id);
   const per100=Object.fromEntries(Object.keys(units).map(k=>[k,f.source.nutrients[k].amount]));
   return {id:f.id,kind:f.kind,name:f.name,grams,amount:c.amount,unit:c.unit,gramsPerMl:c.unit==='mL'?f.gramsPerMl:null,per100,evidence:JSON.stringify({method:'explicit fitmacros edible serving quantity',amount:c.amount,unit:c.unit,grams,childId:f.id,childKind:f.kind,sourceDataset:f.source.datasetId,sourceRecord:f.source.recordId,...(c.unit==='mL'?{densityEvidence:f.densityEvidence,gramsPerMl:f.gramsPerMl}:{})})};
  });
  const signature=[...seen].sort().join('|');if(signatures.has(signature))throw Error('Duplicate meal constituent set '+m.id);signatures.add(signature);
  const defaultAmount=components.reduce((s,c)=>s+c.grams,0);
  if(!positive(defaultAmount)||defaultAmount>5000)throw Error('Invalid finished meal mass '+m.id);
  const per100=calculateRecipeProfile(components,defaultAmount,{method:'ingredient_calculated',finishedMassEvidence:'Sum of explicitly authored ready-to-eat constituent grams; no further preparation or loss'});
  if(['calories','protein','carbohydrates','total_fat'].some(k=>!Number.isFinite(per100[k])))throw Error('Incomplete meal core '+m.id);
  return {...m,kind:'meal',defaultAmount,measureUnit:'g',per100,components};
 });
}
export function populateMealMaster(db,meals){
 const entity=db.prepare("insert into entities(id,kind,name,classification_id,identity_key,status) values (?,'meal',?,?,?,'active')");
 const component=db.prepare('insert into components values (?,?,?,?,?)');
 const source=db.prepare('insert or ignore into entity_sources select ?,dataset_id,record_id from entity_sources where entity_id=?');
 const alias=db.prepare('insert into aliases values (?,?,?)');
 const nutrient=db.prepare('insert into nutrients values (?,?,?,?,?,?,?)');
 const portion=db.prepare('insert into portions values (?,?,?,?,?,?)');
 const pub=db.prepare('insert into entity_publication(entity_id,source_label,source_url) values (?,?,?)');
 db.exec('begin');
 try{
 for(const m of meals){
  entity.run(m.id,m.name,m.category,m.identityKey);
  for(const [i,c] of m.components.entries()){component.run(m.id,i,c.id,c.grams,c.evidence);source.run(m.id,c.id);}
  for(const a of m.aliases)alias.run(m.id,a,'en');
  for(const k of Object.keys(units)){
   const amount=m.per100[k],evidence=JSON.stringify({basis:'per100g assembled edible meal',formula:'sum(child per100g * child grams / total grams); unknown if any constituent nutrient unknown',totalGrams:m.defaultAmount,contributors:m.components.map(c=>({id:c.id,grams:c.grams,per100:c.per100[k]}))});
   nutrient.run(m.id,k,amount,amount===null?'unknown':'calculated',null,null,evidence);
  }
  portion.run(m.id,m.defaultAmount,'g',JSON.stringify({basis:'one explicitly authored meal; sum of edible constituent masses',components:m.components.map(c=>({id:c.id,amount:c.amount,unit:c.unit,grams:c.grams}))}),null,null);
  pub.run(m.id,'fitmacros · assembled meal','https://github.com/rkss25/fitmacros-glass-experience-lab/blob/main/docs/CURATED_LIBRARY_CL3_2026_11_26.md');
 }
 db.exec('commit');
 }catch(e){db.exec('rollback');throw e;}
}
