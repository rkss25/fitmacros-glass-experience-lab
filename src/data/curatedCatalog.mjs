// Read-only application-facing adapter for the canonical indexed runtime catalog.
// The caller supplies a synchronous SQLite query interface; no native dependency here.
import {SEARCH_SQL,DETAIL_SQL,LEGACY_SQL,BARCODE_SQL,searchRequest,queryParameters,typoMatch,gtin} from '../../scripts/catalog/runtime-query.mjs';
const expectedVersion='cl3-meals-candidate-v1';
const kinds=['food','recipe','meal'];
const core=['calories','protein','carbohydrates','total_fat'];
const positive=x=>Number.isFinite(x)&&x>0;
const historicAlias='legacy:fitmacros-egg-raw';
export function createCuratedCatalog(query,nutrientKeys){
 const all=(sql,params=[])=>query(sql,params),one=(sql,params=[])=>all(sql,params)[0];
 const metadata=Object.fromEntries(all('select key,value from catalog_meta').map(r=>[r.key,r.value]));
 if(metadata.version!==expectedVersion||metadata.mode!=='curated'||metadata.nutrientBasis!=='per100g'||metadata.nutrientCount!=='37'||nutrientKeys.length!==37||one('pragma user_version')?.user_version!==3)throw Error('Unsupported curated catalog version');
 if(one('pragma quick_check')?.quick_check!=='ok'||all('pragma foreign_key_check').length)throw Error('Corrupt curated catalog');
 // Prove FTS5 is available on the actual connection, not only at build time.
 all("select rowid from item_search where item_search match ? limit 1",['"egg"']);
 const count=one('select count(*) n from items').n;
 if(count!==1723||one('select count(*) n from compatibility_foods').n!==12688||one('select count(*) n from barcodes').n!==154)throw Error('Curated catalog count mismatch');
 const old=(id)=>{const row=one('select food_json from compatibility_foods where id=?',[id===historicAlias?'fitmacros-egg-raw':id]);return row?{...JSON.parse(row.food_json),...(id===historicAlias?{id:historicAlias}:{}),catalogKind:'food',catalogVersion:'legacy'}:null;};
 const recipeIngredients=(rowId,portion)=>{
  const row=one('select recipe_json from recipe_metadata where item_id=?',[rowId]);
  if(!row)return [];
  const meta=JSON.parse(row.recipe_json);
  if(!positive(meta.finishedGrams)||!Array.isArray(meta.ingredients))return [];
  return meta.ingredients.filter(i=>positive(i.grams)).map((i,index)=>({id:i.foodId??'fndds-ingredient:'+meta.foodCode+':'+index,name:i.ingredientDescription,grams:i.grams*portion/meta.finishedGrams}));
 };
 const detail=(id,{historical=false}={})=>{
  if(historical||id===historicAlias)return old(id);
  let row=one(DETAIL_SQL,[id]);
  if(!row){const alias=one(LEGACY_SQL,[id]);if(alias)row=one(DETAIL_SQL,[alias.id]);}
  if(!row)return old(id);
  const mass=row.default_amount*(row.measure_unit==='mL'?row.grams_per_ml:1);
  if(!positive(mass)||!kinds.includes(row.kind))throw Error('Invalid curated detail '+id);
  let composition=[];
  if(row.kind==='recipe')composition=recipeIngredients(row.row_id,mass);
  if(row.kind==='meal')composition=all('select i.row_id,i.id,i.kind,i.name,c.grams from components c join items i on i.row_id=c.child_id where c.parent_id=? order by c.position',[row.row_id]).map(c=>{const items=c.kind==='recipe'?recipeIngredients(c.row_id,c.grams):[];return {id:c.id,name:c.name,grams:c.grams,...(items.length?{items}:{})};});
  return {id:row.id,name:row.name,subtitle:[row.component,row.variety,row.preparation,row.fat_content,row.brand].filter(Boolean).join(' · '),source:row.source_label,sourceUrl:row.source_url,barcode:one('select gtin from barcodes where item_id=? order by gtin limit 1',[row.row_id])?.gtin??null,per100:Object.fromEntries(nutrientKeys.map(k=>[k,row[k]??null])),defaultLogAmount:row.default_amount,measureUnit:row.measure_unit,...(row.grams_per_ml==null?{}:{gramsPerMl:row.grams_per_ml}),...(row.quantity_grams==null?{}:{quantityGrams:row.quantity_grams}),...(row.preparation==='raw'||row.preparation==='cooked'?{preparation:row.preparation}:{}),curated:true,catalogKind:row.kind,catalogVersion:expectedVersion,...(composition.length?{composition}:{})};
 };
 const search=(input,{kind=null,limit=30,offset=0}={})=>{
  let req;try{req=searchRequest(input,{kind,limit,offset});}catch{return [];}
  if(!req.words.length)return [];
  let rows=all(SEARCH_SQL,queryParameters(req));
  if(!rows.length&&offset===0){const fallback=typoMatch(req,keys=>all('select distinct term from term_deletions where signature in ('+keys.map(()=>'?').join(',')+') order by term limit 256',keys).map(r=>r.term));if(fallback)rows=all(SEARCH_SQL,queryParameters(req,fallback));}
  // Only the requested bounded page is hydrated; no full-table profile query.
  return rows.map(r=>detail(r.id));
 };
 const barcode=value=>{const code=gtin(value);if(!code||/^0+$/.test(code))return null;const hit=one(BARCODE_SQL,[code]);return hit?detail(hit.id):null;};
 return {version:expectedVersion,count,curated:true,search,detail,barcode,historical:old};
}
