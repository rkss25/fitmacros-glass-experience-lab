import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createCuratedCatalog} from '../src/data/curatedCatalog.mjs';

const path=process.env.FITMACROS_CATALOG_DB;
test('exact CL-3 runtime asset: application adapter and compatibility', {skip:!path},()=>{
 assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),'7eae310591e266ae2a019872cf15637262bad02e3ff4ae47d547f3e80aa725f0');
 const db=new DatabaseSync(path,{readOnly:true});
 try{
  const query=(sql,params=[])=>db.prepare(sql).all(...params);
  const rows=query('select * from compatibility_foods');
  const keys=Object.keys(JSON.parse(rows[0].food_json).per100);
  const catalog=createCuratedCatalog(query,keys);
  assert.equal(keys.length,37);assert.equal(catalog.count,1723);
  const items=query('select id,kind,name from items');
  for(const item of items){const food=catalog.detail(item.id);assert.equal(food.id,item.id);assert.equal(food.catalogKind,item.kind);assert.equal(Object.keys(food.per100).length,37);if(item.kind!=='food')assert.ok(food.composition?.length);}
  for(const row of rows){const old=catalog.historical(row.id);assert.equal(old.catalogVersion,'legacy');delete old.catalogVersion;delete old.catalogKind;assert.deepEqual(old,JSON.parse(row.food_json));}
  const codes=query('select b.gtin,i.id from barcodes b join items i on i.row_id=b.item_id');assert.equal(codes.length,154);
  for(const code of codes)assert.equal(catalog.barcode(code.gtin)?.id,code.id);
  assert.equal(catalog.barcode('00000000000000'),null);assert.equal(catalog.barcode('bad barcode'),null);
  assert.equal(catalog.detail('fitmacros-egg-raw').per100.protein,12.6);
  assert.equal(catalog.detail('legacy:fitmacros-egg-raw').per100.protein,12.56);
  assert.equal(catalog.historical('fitmacros-egg-raw').per100.protein,12.56);
  assert.ok(catalog.search('chikcen breast').length);
  assert.deepEqual(catalog.search(''),[]);
  for(const kind of ['food','recipe','meal'])assert.ok(catalog.search('chicken',{kind}).every(f=>f.catalogKind===kind));
  for(const meal of items.filter(i=>i.kind==='meal'))assert.equal(catalog.search(meal.name,{kind:'meal',limit:1})[0]?.id,meal.id);
  const page=catalog.search('chicken',{limit:20});assert.deepEqual(catalog.search('chicken',{limit:10,offset:10}),page.slice(10));
 }finally{db.close();}
});
