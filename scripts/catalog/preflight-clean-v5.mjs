// Check the retained, published candidate without acquiring sources or staging the app.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,statSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {queryParameters,searchRequest,SEARCH_SQL} from './runtime-query.mjs';

const filename=process.argv[2];
if(!filename||process.argv.length!==3)throw Error('Usage: node scripts/catalog/preflight-clean-v5.mjs /path/to/fitmacros-canonical-basic-v2.db');
const expected='eeb89ea2fbfb1bca5c4cb766edae39b4f8f099db24069e1f4ee3f6f081dbc2b4';
assert.equal(statSync(filename).size,15630336,'Not the verified v5 runtime size');
const sha256=createHash('sha256').update(readFileSync(filename)).digest('hex');
assert.equal(sha256,expected,'Not the verified v5 runtime digest');

const db=new DatabaseSync(filename,{readOnly:true});
try{
 const all=(s)=>db.prepare(s).all();
 assert.equal(db.prepare('pragma integrity_check').get().integrity_check,'ok');
 assert.deepEqual(all('pragma foreign_key_check'),[]);
 assert.equal(db.prepare('pragma user_version').get().user_version,5);
 const meta=Object.fromEntries(all('select key,value from catalog_meta').map(r=>[r.key,r.value]));
 assert.deepEqual(meta,{mode:'curated',version:'clean-library-candidate-v2',nutrientBasis:'per100g',nutrientCount:'37'});
 assert.deepEqual(all('select kind,count(*) n from items group by kind order by kind').map(r=>[r.kind,r.n]),[['food',6965],['meal',262],['recipe',1696]]);
 assert.equal(db.prepare('select count(*) n from profiles').get().n,8923);
 assert.equal(all('pragma table_info(profiles)').filter(c=>c.name!=='item_id').length,37);
 assert.equal(db.prepare('select count(*) n from barcodes').get().n,3047);
 assert.deepEqual(all("select name from sqlite_master where type='table' and name in ('compatibility_foods','legacy_ids')"),[]);
 const search=db.prepare(SEARCH_SQL);
 const first=(q,kind=null)=>search.get(...queryParameters(searchRequest(q,{kind,limit:1})));
 const cases=[
  ...['potato','potatoes','raw potato','potato raw','whole potato','potato whole','whole raw potato','potato raw whole'].map(q=>[q,'fm_food_000030','Potato','raw']),
  ...['russet potato','potato russet'].map(q=>[q,'fm_food_000250','Potato','raw']),
  ...['potato skin','skin potato'].map(q=>[q,'fm_food_000976','Potato','raw']),
  ...['boiled potato','potato boiled'].map(q=>[q,'fm_recipe_000096','Boiled Potato','boiled']),
  ...['mashed potato','potato mashed'].map(q=>[q,'fm_recipe_000097','Mashed Potato','mashed']),
  ['whole milk','fm_food_000105','Milk',null]
 ];
 for(const [query,id,name,preparation] of cases){
  const row=first(query);
  assert.deepEqual([row?.id,row?.name,row?.preparation],[id,name,preparation],query);
 }
 // Quick Log queries each indexed section by kind rather than displaying the global rank.
 const sectionCases=[
  ['potato','food','fm_food_000030'],['potato whole','food','fm_food_000030'],
  ['whole potato','food','fm_food_000030'],['potato russet','food','fm_food_000250'],
  ['potato skin','food','fm_food_000976'],
  ['boiled potato','recipe','fm_recipe_000096'],['mashed potato','recipe','fm_recipe_000097']
 ];
 for(const [query,kind,id] of sectionCases)assert.equal(first(query,kind)?.id,id,query+' in '+kind);
 const sameTitleVariants=search.all(...queryParameters(searchRequest('potato',{kind:'food',limit:8})));
 assert.equal(sameTitleVariants.length,8);
 assert.ok(sameTitleVariants.every(r=>r.name==='Potato'&&r.preparation==='raw'));
 assert.ok(sameTitleVariants.some(r=>r.id==='fm_food_000976'));
 const qualifiers=r=>[r.component,r.variety,r.preparation,r.fat_content,r.brand].filter(Boolean);
 assert.equal(new Set(sameTitleVariants.map(r=>qualifiers(r).join(' · '))).size,sameTitleVariants.length,
  'Known same-title results must have distinct source qualifiers');
 // Fixed IDs are useful for a future demo fixture; never substitute search rank for identity.
 const identity=db.prepare('select id,kind,name,preparation from items where id=?');
 const seedCandidates=[['fm_food_000001','Banana'],['fitmacros-egg-raw','Egg']];
 for(const [id,name] of seedCandidates){
  const r=identity.get(id);
  assert.deepEqual([r?.kind,r?.name,r?.preparation],['food',name,'raw'],id);
 }
 const historicalIds=JSON.parse(readFileSync(new URL('../../catalog/demo-history-reference-ids.json',import.meta.url),'utf8'));
 const exactMatches=historicalIds.filter(id=>identity.get(id));
 assert.deepEqual(exactMatches,['fitmacros-egg-raw'],'Old demo compatibility assumptions changed');
 const describe=q=>{const r=first(q);return {query:q,id:r?.id??null,name:r?.name??null,variety:r?.variety??null};};
 console.log(JSON.stringify({status:'artifact-preflight-only',sha256,version:meta.version,entries:8923,verifiedQueries:cases.length,
  verifiedSectionQueries:sectionCases.length,
  defaultPotatoRows:sameTitleVariants.map(r=>({id:r.id,name:r.name,qualifiers:qualifiers(r)})),
  seedCandidates:seedCandidates.map(([id])=>id),
  historicalReferenceCheck:{total:historicalIds.length,exactMatches,missing:historicalIds.length-exactMatches.length},
  rankingObservations:[describe('milk whole'),describe('pork')],nativeAppStaged:false},null,2));
}finally{db.close();}
