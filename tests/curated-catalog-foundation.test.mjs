import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createMaster,validateMaster,rebuildSearch,units} from '../scripts/catalog/master.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('canonical 37 nutrient keys and ordering',()=>{
 const keys=[...read('src/domain/types.ts').match(/export const nutrientKeys = \[([\s\S]*?)\] as const/)[1].matchAll(/'([^']+)'/g)].map(x=>x[1]);
 assert.equal(keys.length,37);assert.deepEqual(Object.keys(units),keys);
});
test('empty master is not a production release',()=>{
 const db=createMaster();try{assert.deepEqual(validateMaster(db),[]);assert.ok(validateMaster(db,{production:true}).length);}finally{db.close();}
});
test('relational constraints, zero/null, active gate and FTS alias',()=>{
 const db=createMaster();
 try{
 db.exec("insert into classifications values ('test',null,'Test'); insert into source_datasets values ('test','fixture','fixture','"+'a'.repeat(64)+"','fixture','fixture'); insert into source_records values ('test','1','fixture');");
 const insert=db.prepare("insert into entities(id,kind,name,classification_id,identity_key,status) values (?,?,?,'test',?,?)");
 insert.run('f','food','Eggplant','fixture-food','active');insert.run('r','recipe','Fixture recipe','fixture-recipe','draft');insert.run('m','meal','Fixture meal','fixture-meal','draft');
 assert.ok(validateMaster(db).length);
 db.exec("insert into entity_sources values ('f','test','1'); insert into aliases values ('f','aubergine','en'); insert into portions values ('f',50,'g','fixture',null,null);");
 const n=db.prepare('insert into nutrients values (?,?,?,?,?,?,?)');
 for(const key of Object.keys(units)){const known=['calories','protein','carbohydrates','total_fat'].includes(key);n.run('f',key,known?0:null,known?'reported':'unknown',known?'test':null,known?'1':null,known?'fixture':null);}
 assert.deepEqual(validateMaster(db,{production:true}),[]);
 assert.equal(db.prepare("select amount from nutrients where entity_id='f' and nutrient_key='calories'").get().amount,0);
 assert.equal(db.prepare("select amount from nutrients where entity_id='f' and nutrient_key='vitamin_c'").get().amount,null);
 assert.throws(()=>db.exec("insert into portions values ('r',100,'mL','fixture',null,null)"));
 assert.throws(()=>db.exec("insert into components values ('f',0,'r',10,'fixture')"));
 assert.throws(()=>db.exec("insert into components values ('r',0,'m',10,'fixture')"));
 db.exec("insert into components values ('r',0,'f',10,'fixture'); insert into components values ('m',0,'r',10,'fixture');");
 assert.throws(()=>db.exec("update entities set kind='meal' where id='f'"));
 rebuildSearch(db);
 assert.equal(db.prepare("select entity_id from entity_search where entity_search match ?").get('aubergine*').entity_id,'f');
 }finally{db.close();}
});
