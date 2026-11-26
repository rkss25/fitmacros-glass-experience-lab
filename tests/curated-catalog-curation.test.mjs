import test from 'node:test';
import assert from 'node:assert/strict';
import {selectFood,curateFoods,populateFoodMaster} from '../scripts/catalog/curate-foods.mjs';
import {createMaster,units} from '../scripts/catalog/master.mjs';
import {masterRuntimeRecords} from '../scripts/catalog/release-master.mjs';
import {buildRuntime,getRuntimeDetail,searchRuntime} from '../scripts/catalog/runtime.mjs';
const source={id:'test',root:'SRLegacyFoods',release:'test',url:'https://example.invalid',sha256:'a'.repeat(64),rights:'test',attribution:'test'};
const proposal={id:'fixture-egg',identityKey:'whole-egg',name:'Egg',category:'eggs/whole',preparation:'raw',aliases:['eggs'],source:{datasetId:'test',description:'Egg, raw',ndbNumber:'01123'},portion:{unit:'g',labels:['large'],factor:1,sourcePortionId:1,expectedGrams:50}};
const nutrients=Object.fromEntries(Object.keys(units).map(k=>[k,{amount:['calories','protein','carbohydrates','total_fat'].includes(k)?1:null,method:['calories','protein','carbohydrates','total_fat'].includes(k)?'reported':'unknown',evidence:[]}]));
const row={datasetId:'test',recordId:'1',ndbNumber:1123,description:'Egg, raw',basis:'per 100 g edible portion',nutrients,missingCore:[],portionCandidates:[{sourcePortionId:1,gramWeight:50,amount:1,modifier:'large',measureUnit:'undetermined'}]};
const options={lock:{datasets:[source]},registry:{identities:[{id:proposal.id,kind:'food',identityKey:proposal.identityKey,status:'reserved'}]},taxonomy:{families:{eggs:['whole']}}};
test('curation uses exact source identity and source-backed portion, not a generic fallback',()=>{
 assert.equal(selectFood(proposal,[row]).food.defaultAmount,50);
 assert.equal(selectFood(proposal,[{...row,description:'Egg, boiled'}]).pending.reason,'source_description_not_found');
 assert.equal(selectFood(proposal,[row,{...row,recordId:'2'}]).pending.reason,'ambiguous_source');
 assert.equal(selectFood(proposal,[{...row,missingCore:['protein']}]).pending.reason,'incomplete_core');
 assert.equal(selectFood(proposal,[{...row,portionCandidates:[]}]).pending.reason,'portion_evidence_unresolved');
 assert.equal(selectFood(proposal,[{...row,portionCandidates:[{...row.portionCandidates[0],gramWeight:51}]}]).pending.reason,'portion_evidence_unresolved');
 const p={...proposal,portion:{unit:'g',labels:['large'],factor:.5}};
 assert.equal(selectFood(p,[row]).food.defaultAmount,25);
 assert.equal(selectFood(p,[{...row,portionCandidates:[...row.portionCandidates,{...row.portionCandidates[0],sourcePortionId:2,gramWeight:55}]}]).pending.reason,'ambiguous_portion');
});
test('candidate master compiles exactly, preserves nullable nutrients and indexes aliases',()=>{
 const {selected,pending}=curateFoods([proposal],[row],options);assert.equal(selected.length,1);assert.deepEqual(pending,[]);
 const db=createMaster();
 try{
  populateFoodMaster(db,selected,options);
  const records=masterRuntimeRecords(db,{...options,registry:{identities:options.registry.identities.map(r=>({...r,status:'active'}))}});
  const runtime=buildRuntime(':memory:',records,{mode:'curated',version:'fixture'});
  try{const f=getRuntimeDetail(runtime,proposal.id);assert.equal(f.defaultLogAmount,50);assert.equal(f.per100.calories,1);assert.equal(f.per100.vitamin_c,null);assert.equal(searchRuntime(runtime,'eggs').rows[0].id,proposal.id);}finally{runtime.close();}
 }finally{db.close();}
});
test('rejects unregistered IDs, liquid proposals without approved density and duplicate source assignment',()=>{
 assert.throws(()=>curateFoods([{...proposal,id:'unknown'}],[row],options),/Unregistered/);
 assert.throws(()=>curateFoods([{...proposal,portion:{...proposal.portion,unit:'mL'}}],[row],options),/Invalid portion/);
 const other={...proposal,id:'other',identityKey:'other'};
 assert.throws(()=>curateFoods([proposal,other],[row],{...options,registry:{identities:[...options.registry.identities,{id:'other',kind:'food',identityKey:'other',status:'reserved'}]}}),/multiple canonical/);
});

test('explicit published multiple and fractional source amounts preserve source mass',()=>{
 const multiple={...row,portionCandidates:[{sourcePortionId:1,gramWeight:113,amount:4,modifier:'oz',measureUnit:'undetermined'}]};
 const p={...proposal,source:{...proposal.source,recordId:'1'},portion:{unit:'g',labels:['oz'],factor:1,sourcePortionId:1,sourceAmount:4,expectedGrams:113}};
 assert.equal(curateFoods([p],[multiple],options).selected[0].defaultAmount,113);
 const fraction={...multiple,portionCandidates:[{...multiple.portionCandidates[0],gramWeight:52,amount:.5,modifier:'cup slices'}]};
 const q={...p,portion:{...p.portion,labels:['cup slices'],factor:2,sourceAmount:.5,expectedGrams:52}};
 assert.equal(curateFoods([q],[fraction],options).selected[0].defaultAmount,104);
 assert.equal(selectFood(p,[{...multiple,recordId:'2'}]).pending.reason,'source_description_not_found');
});
test('liquid density comes from exact source mass and volume, not a universal conversion',()=>{
 const p={...proposal,source:{...proposal.source,recordId:'1'},portion:{unit:'mL',labels:['fl oz'],factor:1,sourcePortionId:1,expectedGrams:30.5,sourceAmount:1,volumeUnit:'fl_oz_us',defaultMl:240}};
 const r={...row,portionCandidates:[{sourcePortionId:1,gramWeight:30.5,amount:1,modifier:'fl oz',measureUnit:'undetermined'}]};
 const {selected}=curateFoods([p],[r],options);const f=selected[0];
 assert.equal(f.defaultAmount,240);assert.equal(f.measureUnit,'mL');assert.equal(f.gramsPerMl,30.5/29.57);
 assert.equal(f.densityEvidence.portionId,1);
 assert.throws(()=>curateFoods([{...p,portion:{...p.portion,labels:['cup']}}],[r],options),/Invalid portion/);
 const db=createMaster();try{
 populateFoodMaster(db,selected,options);
 const rec=masterRuntimeRecords(db,{...options,registry:{identities:options.registry.identities.map(x=>({...x,status:'active'}))}});
 const rt=buildRuntime(':memory:',rec,{mode:'curated'});try{const d=getRuntimeDetail(rt,p.id);assert.equal(d.measureUnit,'mL');assert.equal(d.gramsPerMl,30.5/29.57);assert.equal(d.defaultLogAmount,240);}finally{rt.close();}
 }finally{db.close();}
});
