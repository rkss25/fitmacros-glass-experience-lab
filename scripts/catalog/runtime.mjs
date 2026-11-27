// Offline generator/probe only. The future app adapter uses the same parameterized SQL.
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {units} from './master.mjs';
import {normalizeText,searchKey,searchTokens,deletionKeys,searchRequest,queryParameters,typoMatch,gtin,SEARCH_SQL,DETAIL_SQL,LEGACY_SQL,BARCODE_SQL,SUMMARY} from './runtime-query.mjs';
import {foodRank} from './canonical-presentation.mjs';
const keys=Object.keys(units);
const byText=(a,b)=>a<b?-1:a>b?1:0;
const schema=readFileSync(new URL('../../catalog/runtime-schema.sql',import.meta.url),'utf8');
export function buildRuntime(path,records,{mode='probe',version='cl0b-probe',compatibilityFoods=[],historicalCollisions=[],searchPriorities={},clean=false}={}){
 if(!['probe','curated'].includes(mode)||!version||!records.length)throw Error('Invalid runtime build');
 if(clean&&(compatibilityFoods.length||historicalCollisions.length||records.some(r=>r.legacyIds?.length)))throw Error('Clean catalog cannot contain legacy definitions or aliases');
 const db=new DatabaseSync(path);
 try{
 db.exec(clean?schema.replace(/create table compatibility_foods\([^\n]+\n/,'').replace(/create table legacy_ids\([^\n]+\n/,'').replace('pragma user_version=3','pragma user_version=5'):schema);
 db.exec('create table profiles(item_id integer primary key references items(row_id),'+keys.map(k=>k+' real check('+k+'>=0 and '+k+'<1e308)').join(',')+') strict');
 const meta=db.prepare('insert into catalog_meta values (?,?)');
 for(const [k,v] of Object.entries({mode,version,nutrientBasis:'per100g',nutrientCount:String(keys.length)}))meta.run(k,v);
 const item=db.prepare('insert into items values ('+Array(19).fill('?').join(',')+')');
 const profile=db.prepare('insert into profiles values ('+Array(keys.length+1).fill('?').join(',')+')');
 const alias=db.prepare('insert into aliases values (?,?,?,?)');
 const fts=db.prepare('insert into item_search(rowid,name,aliases,attributes) values (?,?,?,?)');
 const bar=db.prepare('insert into barcodes values (?,?)');
 const legacy=clean?null:db.prepare('insert into legacy_ids values (?,?)');
 const component=db.prepare('insert into components values (?,?,?,?)');
 const recipe=db.prepare('insert into recipe_metadata values (?,?)');
 const priority=db.prepare('insert into search_priority values (?,?,?)');
 const allowedCollisions=new Set(historicalCollisions);
 if(allowedCollisions.size!==historicalCollisions.length||[...allowedCollisions].some(id=>typeof id!=='string'||!id))throw Error('Invalid historical collision allowlist');
 const compatibility=clean?null:db.prepare('insert into compatibility_foods values (?,?)');
 const term=db.prepare('insert into search_terms values (?)');
 const del=db.prepare('insert into term_deletions values (?,?)');
 const rows=[...records].sort((a,b)=>byText(a.id,b.id));
 const identifiers=new Map(),allTerms=new Set();
 db.exec('begin');
 for(let i=0;i<rows.length;i++){
  const r=rows[i],rowId=i+1;
  if(typeof r.id!=='string'||!r.id||!normalizeText(r.name)||identifiers.has(r.id))throw Error('Invalid/duplicate identity');
  if(mode==='curated'&&(r.id.startsWith('probe:')||r.defaultAmount==null||r.category==null||!r.sourceLabel||!r.sourceUrl&&r.kind==='food'))throw Error('Unapproved curated record: '+r.id);
  if(!r.per100||keys.some(k=>!Object.hasOwn(r.per100,k)||r.per100[k]!==null&&(!Number.isFinite(r.per100[k])||r.per100[k]<0)))throw Error('Invalid nutrient profile: '+r.id);
  if(mode==='curated'&&['calories','protein','carbohydrates','total_fat'].some(k=>r.per100[k]===null))throw Error('Incomplete core: '+r.id);
  identifiers.set(r.id,rowId);
  const attributes=[r.preparation,r.variety,r.component,r.fatContent,r.brand].filter(Boolean).join(' ');
  item.run(rowId,r.id,r.kind,r.name,searchKey(r.name),r.category??null,r.preparation??null,r.variety??null,r.component??null,r.fatContent??null,r.brand??null,r.defaultAmount??null,r.measureUnit??null,r.gramsPerMl??null,r.quantityGrams??null,r.sourceLabel,r.sourceUrl,...foodRank(r));
  profile.run(rowId,...keys.map(k=>r.per100[k]));
  if(r.recipe!=null){if(r.kind!=='recipe'||typeof r.recipe!=='object'||!r.recipe.method)throw Error('Invalid recipe metadata '+r.id);recipe.run(rowId,JSON.stringify(r.recipe));}
  else if(mode==='curated'&&r.kind==='recipe')throw Error('Missing curated recipe metadata '+r.id);
  const aliasRows=[...(r.aliases??[])].sort((a,b)=>byText(normalizeText(a.alias),normalizeText(b.alias))||byText(a.locale??'',b.locale??'')||byText(a.alias,b.alias));
  const aliasKeys=new Set();
  for(const a of aliasRows){
   const key=searchKey(a.alias),locale=a.locale??'',identity=JSON.stringify([key,locale]);
   if(!key||aliasKeys.has(identity))continue;aliasKeys.add(identity);alias.run(rowId,key,a.alias,locale);
  }
  const aliasText=aliasRows.map(a=>searchKey(a.alias)).join(' ');
  fts.run(rowId,searchKey(r.name),aliasText,searchKey(attributes));
  for(const t of searchTokens([r.name,aliasText,attributes].join(' ')))if(deletionKeys(t).length)allTerms.add(t);
  for(const code of [...(r.barcodes??[])].sort()){const normalized=gtin(code);if(!normalized)throw Error('Invalid GTIN: '+code);bar.run(normalized,rowId);}
 }
 for(const r of rows){
  const rowId=identifiers.get(r.id);
  for(const id of [...(r.legacyIds??[])].sort()){if(identifiers.has(id))throw Error('Legacy/canonical ID collision: '+id);legacy.run(id,rowId);}
  for(const [position,c] of (r.components??[]).entries()){
   const child=rows[identifiers.get(c.id)-1];
   if(!child||!(r.kind==='recipe'&&child.kind==='food'||r.kind==='meal'&&['food','recipe'].includes(child.kind)))throw Error('Invalid component relation');
   component.run(rowId,position,identifiers.get(c.id),c.grams);
  }
 }
 for(const [key,ids] of Object.entries(searchPriorities).sort(([a],[b])=>byText(a,b))){
  if(key!==searchKey(key)||!key||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)throw Error('Invalid search priority '+key);
  for(const [position,id] of ids.entries()){
   const rowId=identifiers.get(id);if(rowId===undefined)throw Error('Unknown priority ID '+id);
   if(!db.prepare('select rowid from item_search where item_search match ? and rowid=?').get(searchRequest(key).match,rowId))throw Error('Priority is not a matching search candidate '+id);
   priority.run(key,rowId,position);
  }
 }
 const actualCollisions=new Set();
 for(const food of [...compatibilityFoods].sort((a,b)=>byText(a.id,b.id))){
  if(typeof food.id!=='string'||!food.id||(identifiers.has(food.id)&&!allowedCollisions.has(food.id))||db.prepare('select 1 from legacy_ids where legacy_id=?').get(food.id)||!food.name||!food.per100)throw Error('Invalid compatibility identity');
  if(keys.some(k=>!Object.hasOwn(food.per100,k)||food.per100[k]!==null&&(!Number.isFinite(food.per100[k])||food.per100[k]<0)))throw Error('Invalid compatibility profile: '+food.id);
  if(identifiers.has(food.id))actualCollisions.add(food.id);
  compatibility.run(food.id,JSON.stringify(food));
 }
 if(actualCollisions.size!==allowedCollisions.size||[...allowedCollisions].some(id=>!actualCollisions.has(id)))throw Error('Historical collision allowlist mismatch');
 for(const t of [...allTerms].sort()){term.run(t);for(const key of deletionKeys(t))del.run(key,t);}
 db.exec("insert into item_search(item_search) values('optimize');commit;vacuum;");
 const issues=db.prepare('pragma foreign_key_check').all();
 if(issues.length||db.prepare('pragma integrity_check').get().integrity_check!=='ok'||db.prepare('select count(*) n from item_search').get().n!==rows.length)throw Error('Runtime integrity failure');
 return db;
 }catch(e){db.close();throw e;}
}
export function searchRuntime(db,input,options={}){
 const r=searchRequest(input,options);
 if(!r.words.length)return {rows:[],corrected:false}; // Recents/Favorites owned by personal data.
 const stmt=db.prepare(SEARCH_SQL);
 const rows=stmt.all(...queryParameters(r));if(rows.length||r.offset>0)return {rows,corrected:false};
 const fallback=typoMatch(r,keys=>db.prepare('select distinct term from term_deletions where signature in ('+keys.map(()=>'?').join(',')+') order by term limit 256').all(...keys).map(x=>x.term));
 const corrected=fallback?stmt.all(...queryParameters(r,fallback)):[];return {rows:corrected,corrected:corrected.length>0};
}
// Exact historical definition only. Caller must know the previous catalog generation; no implicit canonical fallback.
export function getHistoricalRuntimeDetail(db,id){
 if(db.prepare('pragma user_version').get().user_version===5)return null;
 const old=db.prepare('select food_json from compatibility_foods where id=?').get(id);return old?JSON.parse(old.food_json):null;
}
export function getRuntimeDetail(db,id){
 const direct=db.prepare(DETAIL_SQL).get(id);
 if(!direct&&db.prepare('pragma user_version').get().user_version===5)return null;
 const resolved=direct??(()=>{const x=db.prepare(LEGACY_SQL).get(id);return x?db.prepare(DETAIL_SQL).get(x.id):undefined;})();
 if(!resolved)return getHistoricalRuntimeDetail(db,id);
 const r=resolved;
 const recipe=r.kind==='recipe'?db.prepare('select recipe_json from recipe_metadata where item_id=?').get(r.row_id):null;
 return {id:r.id,kind:r.kind,name:r.name,subtitle:[r.component,r.variety,r.preparation,r.fat_content,r.brand].filter(Boolean).join(' · '),source:r.source_label,sourceUrl:r.source_url,barcode:db.prepare('select gtin from barcodes where item_id=? order by gtin limit 1').get(r.row_id)?.gtin??null,per100:Object.fromEntries(keys.map(k=>[k,r[k]])),defaultLogAmount:r.default_amount,measureUnit:r.measure_unit,gramsPerMl:r.grams_per_ml,quantityGrams:r.quantity_grams,category:r.category,preparation:r.preparation,components:db.prepare('select i.id,i.name,c.grams from components c join items i on i.row_id=c.child_id where c.parent_id=? order by c.position').all(r.row_id),...(recipe?{recipe:JSON.parse(recipe.recipe_json)}:{})};
}
export function findRuntimeBarcode(db,value){const normalized=gtin(value);if(!normalized)return null;const hit=db.prepare(BARCODE_SQL).get(normalized);return hit?getRuntimeDetail(db,hit.id):null;}
export function queryPlan(db,input){
 const r=searchRequest(input);
 return {search:db.prepare('explain query plan '+SEARCH_SQL).all(...queryParameters(r)).map(x=>x.detail),detail:db.prepare('explain query plan '+DETAIL_SQL).all('x').map(x=>x.detail),barcode:db.prepare('explain query plan '+BARCODE_SQL).all('00016000275263').map(x=>x.detail),...(db.prepare('pragma user_version').get().user_version===5?{}:{legacy:db.prepare('explain query plan '+LEGACY_SQL).all('x').map(x=>x.detail)})};
}
