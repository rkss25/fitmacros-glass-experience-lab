import test from 'node:test';
import assert from 'node:assert/strict';
import {adaptCnfRecord} from '../scripts/catalog/cnf-source-adapter.mjs';
import {selectFood} from '../scripts/catalog/curate-foods.mjs';
const keys=['calories','protein','carbohydrates','total_fat'];
const source={id:'ca-cnf-2026'};
const row={foodCode:'123',description:'Fixture',publicationStatus:'review-only',group:'Fixture',nutrients:Object.fromEntries(keys.map(k=>[k,{amount:1,status:'reported',observations:[{Nutrient_Amount:'1.000'}]}])),userDefinedMeasures:[{typeCode:'6',measureCode:'415',label:'250 ml',numericWeight:245,rawWeight:'245.000',updated:'2026-01-01'}]};
test('CNF direct grams and per100g values, explicit source volume',()=>{
 const r=adaptCnfRecord(row,source,keys);
 assert.equal(r.nutrients.carbohydrates.amount,1);assert.equal(r.portionCandidates[0].gramWeight,245);assert.equal(r.portionCandidates[0].amount,250);
 const p={id:'fixture',name:'Fixture',identityKey:'fixture',category:'test',source:{datasetId:source.id,recordId:'123',description:'Fixture'},portion:{unit:'mL',volumeUnit:'ml',defaultMl:250,labels:['ml'],sourceAmount:250,sourcePortionId:415,expectedGrams:245,factor:1}};
 const f=selectFood(p,[r]).food;assert.equal(f.defaultAmount,250);assert.equal(f.gramsPerMl,.98);assert.equal(f.portionEvidence.sourceMeasureEvidence.publishedWeightGrams,'245.000');
});
test('CNF rejects modified nutrient or non-user-defined measure',()=>{
 assert.throws(()=>adaptCnfRecord({...row,nutrients:{...row.nutrients,calories:{...row.nutrients.calories,amount:2}}},source,keys),/source value mismatch/);
 assert.throws(()=>adaptCnfRecord({...row,userDefinedMeasures:[{...row.userDefinedMeasures[0],typeCode:'3'}]},source,keys),/Invalid CNF source measure/);
});
