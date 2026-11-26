import test from 'node:test';
import assert from 'node:assert/strict';
import {candidateSources,summarizeSource} from '../scripts/catalog/report-acquisition.mjs';
const source={id:'fixture',root:'SRLegacyFoods',release:'fixture',sha256:null};
const receipt={id:'fixture',sha256:'a'.repeat(64),bytes:100};
test('receipt candidate is checked without mutating the source lock',()=>{
 const lock={datasets:[source]};
 assert.equal(candidateSources(lock,[receipt])[0].sha256,receipt.sha256);
 assert.equal(source.sha256,null);
 assert.throws(()=>candidateSources(lock,[]),/Incomplete/);
 assert.throws(()=>candidateSources(lock,[{...receipt,sha256:'bad'}]),/Invalid receipt/);
 assert.throws(()=>candidateSources({datasets:[{...source,sha256:'b'.repeat(64)}]},[receipt]),/Locked checksum changed/);
});
test('report counts real source observations, preserves null and zero and rejects duplicate IDs',()=>{
 const s=candidateSources({datasets:[source]},[receipt])[0];
 const raw={fdcId:1,description:'Synthetic fixture',foodNutrients:[{nutrient:{id:1003,name:'Protein',unitName:'g'},amount:0},{nutrient:{id:1004,name:'Fat',unitName:'g'},amount:0,loq:0.1}],foodPortions:[{gramWeight:50}]};
 const r=summarizeSource([raw],s);
 assert.equal(r.records,1);assert.equal(r.missingCore,1);assert.equal(r.withPortions,1);
 assert.deepEqual(r.coverage.protein,{reported:1,zero:1,unknown:0});
 assert.deepEqual(r.coverage.total_fat,{reported:0,zero:0,unknown:1});
 assert.equal(r.dictionary.find(x=>x.id===1004).loqObservations,1);
 assert.throws(()=>summarizeSource([raw,raw],s),/Duplicate FDC ID/);
 assert.throws(()=>summarizeSource([],s),/Empty source/);
});
