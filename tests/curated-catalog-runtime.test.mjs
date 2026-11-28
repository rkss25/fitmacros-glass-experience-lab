import test from 'node:test';
import assert from 'node:assert/strict';
import {units} from '../scripts/catalog/master.mjs';
import {buildRuntime,searchRuntime,getRuntimeDetail,getHistoricalRuntimeDetail,findRuntimeBarcode,queryPlan} from '../scripts/catalog/runtime.mjs';
import {canonicalPresentation} from '../scripts/catalog/canonical-presentation.mjs';
import {gtin,searchRequest,oneEdit} from '../scripts/catalog/runtime-query.mjs';
const per100=Object.fromEntries(Object.keys(units).map(k=>[k,null]));Object.assign(per100,{calories:100,protein:5,carbohydrates:2,total_fat:8,water:0});
const base={kind:'food',category:'eggs',sourceLabel:'Fixture only',sourceUrl:'https://example.invalid/fixture',defaultAmount:50,measureUnit:'g',per100};
const records=[
 {...base,id:'fixture-egg-raw',name:'Egg',preparation:'raw',variety:'Whole',aliases:[{alias:'eggs'},{alias:'chicken egg'}],legacyIds:['old-egg']},
 {...base,id:'fixture-egg-boiled',name:'Boiled Egg',kind:'recipe',preparation:'boiled',components:[{id:'fixture-egg-raw',grams:50}]},
 {...base,id:'fixture-chicken-breast',name:'Chicken Breast',preparation:'raw',category:'meat_poultry',aliases:[{alias:'chicken fillet'}]},
 {...base,id:'fixture-aubergine',name:'Eggplant',category:'vegetables',aliases:[{alias:'Aubergine'},{alias:'Aubergíné'}]},
 {...base,id:'fixture-milk',name:'Milk',category:'dairy_alternatives',measureUnit:'mL',defaultAmount:250,gramsPerMl:1.03,barcodes:['016000275263']}
];
test('indexed search: canonical, aliases, word-order independence, prefix, explicit preparation and safe literals',()=>{
 const db=buildRuntime(':memory:',records);try{
 assert.equal(searchRuntime(db,'egg').rows[0].id,'fixture-egg-raw');
 assert.equal(searchRuntime(db,'boiled egg').rows[0].id,'fixture-egg-boiled');
 assert.equal(searchRuntime(db,'egg boiled').rows[0].id,'fixture-egg-boiled');
 assert.equal(searchRuntime(db,'breast chick').rows[0].id,'fixture-chicken-breast');
 assert.equal(searchRuntime(db,'aubergíné').rows[0].id,'fixture-aubergine');
 assert.equal(searchRuntime(db,'chikcen breast').rows[0].id,'fixture-chicken-breast');
 assert.equal(searchRuntime(db,'chikcen breast').corrected,true);
 assert.equal(searchRuntime(db,'egg',{kind:'recipe'}).rows[0].kind,'recipe');
 assert.equal(searchRuntime(db,'egg',{limit:1}).rows.length,1);
 assert.deepEqual(searchRuntime(db,'').rows,[]);
 assert.doesNotThrow(()=>searchRuntime(db,'egg" OR * --'));
 assert.equal(searchRuntime(db,'egg').rows[0].vitamin_c,undefined);
 assert.match(queryPlan(db,'egg').search.join(' '),/VIRTUAL TABLE INDEX/i);
 }finally{db.close();}
});
test('detail, legacy and exact GTIN: null/zero, volume density, no all-catalog hydration',()=>{
 const db=buildRuntime(':memory:',records);try{
 const item=getRuntimeDetail(db,'old-egg');assert.equal(item.id,'fixture-egg-raw');assert.equal(Object.keys(item.per100).length,37);
 assert.equal(item.per100.water,0);assert.equal(item.per100.vitamin_c,null);
 assert.equal(findRuntimeBarcode(db,'016000275263').id,'fixture-milk');
 assert.equal(findRuntimeBarcode(db,'00016000275263').gramsPerMl,1.03);
 assert.equal(findRuntimeBarcode(db,'016000275264'),null);
 assert.equal(getRuntimeDetail(db,'missing'),null);
 assert.equal(gtin('016000275263'),'00016000275263');
 assert.equal(gtin('00016000275263'),'00016000275263');
 assert.equal(gtin('016000275264'),null);
 assert.equal(oneEdit('chikcen','chicken'),true);
 assert.throws(()=>searchRequest('egg',{limit:101}),/Invalid result page/);
 }finally{db.close();}
});
test('production compilation fails closed for unapproved records and invalid relations',()=>{
 assert.throws(()=>buildRuntime(':memory:',[{...records[0],id:'probe:1'}],{mode:'curated'}),/Unapproved/);
 assert.throws(()=>buildRuntime(':memory:',[{...records[0],defaultAmount:null,measureUnit:null}],{mode:'curated'}),/Unapproved/);
 assert.throws(()=>buildRuntime(':memory:',[{...records[0],components:[{id:records[0].id,grams:1}]}]),/Invalid component/);
 assert.throws(()=>buildRuntime(':memory:',[{...records[0],legacyIds:[records[0].id]}]),/collision/);
});

test('historical compatibility is available by exact ID but absent from ordinary search',()=>{
 const old={id:'legacy-unmapped',name:'Obsolete unique source description',source:'Saved prior definition',per100};
 const db=buildRuntime(':memory:',records,{compatibilityFoods:[old]});
 try{assert.deepEqual(getRuntimeDetail(db,old.id),old);assert.deepEqual(searchRuntime(db,'obsolete unique').rows,[]);assert.deepEqual(getRuntimeDetail(db,'fixture-egg-boiled').components.map(x=>x.id),['fixture-egg-raw']);}finally{db.close();}
});

test('whole tokens and leading food names outrank misleading prefix matches on raw descriptions',()=>{
 const db=buildRuntime(':memory:',[
  {...base,id:'eggplant',name:'Eggplant, raw',preparation:'raw'},
  {...base,id:'whole-egg',name:'Egg, whole, raw, fresh',preparation:'raw'},
  {...base,id:'milkfish',name:'Fish, milkfish, raw',preparation:'raw'},
  {...base,id:'coconut',name:'Nuts, coconut milk, raw',preparation:'raw'},
  {...base,id:'whole-milk',name:'Milk, whole, fluid',preparation:null}
 ]);
 try{assert.equal(searchRuntime(db,'egg').rows[0].id,'whole-egg');assert.equal(searchRuntime(db,'milk').rows[0].id,'whole-milk');assert.equal(searchRuntime(db,'eggp').rows[0].id,'eggplant');}finally{db.close();}
});

test('query-specific preference ranks broad matching variants without overriding explicit queries',()=>{
 const db=buildRuntime(':memory:',[
 {...base,id:'rice-black',name:'Rice',preparation:'raw',variety:'Black',aliases:[{alias:'black rice'}]},
 {...base,id:'rice-white',name:'Rice',preparation:'raw',variety:'White',aliases:[{alias:'white rice'}]}
 ],{searchPriorities:{rice:['rice-white','rice-black']}});
 try{assert.equal(searchRuntime(db,'rice').rows[0].id,'rice-white');assert.equal(searchRuntime(db,'black rice').rows[0].id,'rice-black');assert.equal(searchRuntime(db,'rice black').rows[0].id,'rice-black');assert.equal(searchRuntime(db,'rice',{limit:1,offset:1}).rows[0].id,'rice-black');}finally{db.close();}
 assert.throws(()=>buildRuntime(':memory:',records,{searchPriorities:{egg:['fixture-milk']}}),/not a matching/);
});
test('explicit historical collision keeps old and new definitions separately addressable',()=>{
 const old={id:'fixture-egg-raw',name:'Prior Egg',source:'Prior source',per100:{...per100,protein:4}};
 assert.throws(()=>buildRuntime(':memory:',records,{compatibilityFoods:[old]}),/Invalid compatibility identity/);
 const db=buildRuntime(':memory:',records,{compatibilityFoods:[old],historicalCollisions:[old.id]});
 try{assert.equal(getRuntimeDetail(db,old.id).name,'Egg');assert.equal(getRuntimeDetail(db,old.id).per100.protein,5);assert.deepEqual(getHistoricalRuntimeDetail(db,old.id),old);assert.equal(getHistoricalRuntimeDetail(db,'fixture-milk'),null);assert.equal(searchRuntime(db,'prior egg').rows.length,0);}finally{db.close();}
 assert.throws(()=>buildRuntime(':memory:',records,{historicalCollisions:['fixture-egg-raw']}),/allowlist mismatch/);
});

test('clean runtime removes compatibility and legacy tables and fails closed on old references',()=>{
 const cleanRecords=records.map(({legacyIds,...r})=>r);
 const db=buildRuntime(':memory:',cleanRecords,{clean:true});
 try{
  assert.equal(db.prepare('pragma user_version').get().user_version,5);
  assert.equal(db.prepare("select count(*) n from sqlite_schema where name in ('compatibility_foods','legacy_ids')").get().n,0);
  assert.equal(getRuntimeDetail(db,'old-egg'),null);
  assert.equal(getHistoricalRuntimeDetail(db,'fixture-egg-raw'),null);
  assert.equal(getRuntimeDetail(db,'fixture-egg-raw').per100.protein,5);
  assert.equal(searchRuntime(db,'egg').rows[0].id,'fixture-egg-raw');
  assert.equal(findRuntimeBarcode(db,'016000275263').id,'fixture-milk');
  assert.equal(queryPlan(db,'egg').legacy,undefined);
 }finally{db.close();}
 assert.throws(()=>buildRuntime(':memory:',records,{clean:true}),/Clean catalog cannot contain legacy/);
 assert.throws(()=>buildRuntime(':memory:',cleanRecords,{clean:true,compatibilityFoods:[{id:'retired'}]}),/Clean catalog cannot contain legacy/);
});

test('global canonical projection separates source qualifiers, raw whole wins, reordered explicit preparation wins',()=>{
 const rows=[
 {...base,id:'basic',name:'Potato',preparation:'raw',component:'Flesh and skin',category:'vegetables/tubers'},
 {...base,id:'part',name:'Potatoes (Skin Only, Raw)',preparation:'raw',category:'vegetables/tubers'},
 {...base,id:'russet',name:'Potatoes (Russet, without Skin, Raw)',preparation:'raw',category:'vegetables/tubers'},
 {...base,id:'canned',name:'Potatoes (Canned, Drained Solids)',category:'vegetables/tubers'},
 {...base,id:'cooked',name:'Potatoes (Boiled, Flesh, without Salt)',preparation:'cooked',category:'vegetables/tubers'},
 {...base,id:'brand',name:'Brand Potato',brand:'Brand'},
 {...base,id:'boil',kind:'recipe',name:'Potato, boiled, from fresh, peel not eaten, no added fat'},
 {...base,id:'mash',kind:'recipe',name:'Potato, mashed, from fresh, made with whole milk'},
 {...base,id:'meal',kind:'meal',name:'Whole Potato and Chicken'},
 {...base,id:'bread',name:'Whole Wheat Bread',category:'grains_staples/bread'},
 {...base,id:'carrot',name:'Carrots (Raw)',preparation:'raw',category:'vegetables/roots'},
 {...base,id:'carrot-frozen',name:'Carrots (Frozen, Unprepared)',category:'vegetables/roots'},
 ].map(canonicalPresentation);
 assert.equal(rows.find(r=>r.id==='russet').name,'Potato');
 assert.equal(rows.find(r=>r.id==='russet').preparation,'raw');
 assert.match(rows.find(r=>r.id==='russet').variety,/Russet/);
 assert.equal(rows.find(r=>r.id==='bread').name,'Whole Wheat Bread');
 const db=buildRuntime(':memory:',rows,{clean:true});
 try{
  for(const q of ['potato','potatoes','whole potato','potato whole','raw potato','potato raw','uncooked potato'])assert.equal(searchRuntime(db,q).rows[0]?.id,'basic',q);
  for(const q of ['russet potato','potato russet'])assert.equal(searchRuntime(db,q).rows[0]?.id,'russet',q);
  for(const q of ['boiled potato','potato boiled'])assert.equal(searchRuntime(db,q).rows[0]?.id,'boil',q);
  for(const q of ['mashed potato','potato mashed'])assert.equal(searchRuntime(db,q).rows[0]?.id,'mash',q);
  assert.equal(searchRuntime(db,'carrots').rows[0]?.id,'carrot');
  assert.equal(searchRuntime(db,'frozen carrot').rows[0]?.id,'carrot-frozen');
  assert.equal(searchRuntime(db,'whole wheat bread').rows[0]?.id,'bread');
 }finally{db.close();}
});

test('whole-form query inherits staple preference only for matching candidates; reordered cooking prefers shorter exact dish identity',()=>{
 const rows=[
 {...base,id:'cow',name:'Milk',category:'dairy_alternatives/milk',fatContent:'3.25% milkfat',aliases:[{alias:'whole milk'}]},
 {...base,id:'sheep',name:'Milk',category:'dairy_alternatives/milk',variety:'Sheep',component:'Whole',aliases:[{alias:'whole milk'}]},
 {...base,id:'potato',name:'Boiled Potato',kind:'recipe',preparation:'boiled'},
 {...base,id:'sweet',name:'Boiled Sweet Potato',kind:'recipe',preparation:'boiled'},
 ].map(canonicalPresentation);
 const db=buildRuntime(':memory:',rows,{clean:true,searchPriorities:{milk:['cow']}});
 try{assert.equal(searchRuntime(db,'whole milk').rows[0].id,'cow');assert.equal(searchRuntime(db,'sheep milk').rows[0].id,'sheep');assert.equal(searchRuntime(db,'potato boiled').rows[0].id,'potato');}finally{db.close();}
});

test('ordinary raw meat precedes isolated organ, skin and cured variants; explicit component remains searchable',()=>{
 const rows=[
 {...base,id:'whole',name:'Chicken (Broilers or Fryers, Meat and Skin, Raw)',category:'meat_poultry/chicken',preparation:'raw'},
 {...base,id:'skin',name:'Chicken (Skin (Drumsticks and Thighs), Raw)',category:'meat_poultry/chicken',preparation:'raw'},
 {...base,id:'organ',name:'Chicken (Gizzard, Raw)',category:'meat_poultry/chicken',preparation:'raw'},
 {...base,id:'p',name:'Potato',category:'vegetables/tubers',preparation:'raw',component:'Flesh and skin'},
 {...base,id:'ps',name:'Potato',category:'vegetables/tubers',preparation:'raw',variety:'Skin'},
 ].map(canonicalPresentation);
 const db=buildRuntime(':memory:',rows,{clean:true});try{for(const q of ['chicken','raw chicken'])assert.equal(searchRuntime(db,q).rows[0].id,'whole');assert.equal(searchRuntime(db,'chicken gizzard').rows[0].id,'organ');assert.equal(searchRuntime(db,'potato skin').rows[0].id,'ps');assert.equal(searchRuntime(db,'potato').rows[0].id,'p');}finally{db.close();}
});
