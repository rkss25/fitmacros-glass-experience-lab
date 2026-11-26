import test from 'node:test';
import assert from 'node:assert/strict';
import {createMaster,units} from '../scripts/catalog/master.mjs';
import {validateReleaseMaster,masterRuntimeRecords} from '../scripts/catalog/release-master.mjs';
import {buildRuntime,getRuntimeDetail,searchRuntime} from '../scripts/catalog/runtime.mjs';
function setup(){
 const db=createMaster();
 const dataset={id:'fixture',release:'fixture',url:'https://example.invalid/source',sha256:'a'.repeat(64),rights:'fixture',attribution:'fixture'};
 db.prepare('insert into source_datasets values (?,?,?,?,?,?)').run(...Object.values(dataset));
 db.exec("insert into source_records values ('fixture','1','fixture'); insert into classifications values ('eggs',null,'Eggs'); insert into classifications values ('eggs/whole','eggs','Whole'); insert into entities(id,kind,name,classification_id,identity_key,preparation,status) values ('fm-fixture','food','Fixture Egg','eggs/whole','fixture-egg','raw','active'); insert into entity_sources values ('fm-fixture','fixture','1'); insert into portions values ('fm-fixture',50,'g','fixture evidence',null,null); insert into entity_publication(entity_id,source_label,source_url,dataset_id,record_id) values ('fm-fixture','Fixture','https://example.invalid/source','fixture','1'); insert into legacy_identifiers values ('old-fixture','fm-fixture','fixture');");
 const n=db.prepare('insert into nutrients values (?,?,?,?,?,?,?)');
 for(const key of Object.keys(units)){const known=['calories','protein','carbohydrates','total_fat'].includes(key);n.run('fm-fixture',key,known?0:null,known?'reported':'unknown',known?'fixture':null,known?'1':null,known?'fixture':null);}
 const options={lock:{datasets:[dataset]},registry:{identities:[{id:'fm-fixture',kind:'food',identityKey:'fixture-egg',status:'active'}]},taxonomy:{families:{eggs:['whole']}},legacyRequired:['old-fixture']};
 return {db,options};
}
test('validated master compiles to runtime, with exact definitions and legacy IDs',()=>{
 const {db,options}=setup();try{
 assert.deepEqual(validateReleaseMaster(db,options),[]);
 const records=masterRuntimeRecords(db,options);assert.equal(records.length,1);
 const runtime=buildRuntime(':memory:',records,{mode:'curated'});try{assert.equal(getRuntimeDetail(runtime,'old-fixture').id,'fm-fixture');assert.equal(searchRuntime(runtime,'egg').rows[0].id,'fm-fixture');}finally{runtime.close();}
 }finally{db.close();}
});
test('release rejects bad checksum, taxonomy cycle, invalid GTIN, changed nutrient units, missing identities and missing legacy compatibility',()=>{
 const {db,options}=setup();try{
 db.exec("update classifications set parent_id='eggs/whole' where id='eggs'; update nutrient_definitions set unit='g' where key='calories'; insert into barcodes values ('00016000275264','fm-fixture','fixture');");
 const problems=validateReleaseMaster(db,{...options,lock:{datasets:[{...options.lock.datasets[0],sha256:'b'.repeat(64)}]},registry:{identities:[]},legacyRequired:['absent']}).map(x=>x.name);
 for(const name of ['unapproved source or mismatched lock','canonical nutrient definitions','taxonomy cycle','invalid GTIN checksum','unregistered or mismatched active identity','missing legacy compatibility'])assert.ok(problems.includes(name),name);
 assert.throws(()=>masterRuntimeRecords(db,options),/Master release validation failed/);
 }finally{db.close();}
});
