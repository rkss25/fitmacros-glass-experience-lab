import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveReviewedProposals} from '../scripts/catalog/reviewed-proposals.mjs';
import {selectFood} from '../scripts/catalog/curate-foods.mjs';
const lock={datasets:[{id:'source',root:'SRLegacyFoods',sha256:'a'.repeat(64)}]};
const record={datasetId:'source',recordId:'42',description:'Exact raw ingredient',missingCore:[],portionCandidates:[{sourcePortionId:101,amount:0.5,gramWeight:75,modifier:'cup',measureUnit:'undetermined'}]};
const item={id:'fixture',source:{datasetId:'source',recordId:'42'},portion:{sourcePortionId:101,unit:'g',factor:2}};
const batch={selectionFormat:'locked-record-portion-v1',items:[item]};
test('reviewed selection uses exact immutable record and explicit fractional portion, preserves legacy batches',()=>{
 const [resolved]=resolveReviewedProposals(batch,[record],lock);
 assert.equal(resolved.source.description,record.description);
 assert.equal(resolved.portion.sourceAmount,0.5);
 assert.equal(resolved.portion.expectedGrams,75);
 assert.equal(selectFood(resolved,[record]).food.defaultAmount,150);
 assert.equal(item.source.description,undefined);
 assert.deepEqual(resolveReviewedProposals({items:[item]},[],lock),[item]);
});
test('reviewed selection rejects absent source, unpinned archive, missing or ambiguous portion and guessed liquid',()=>{
 assert.throws(()=>resolveReviewedProposals(batch,[],lock),/not present/);
 assert.throws(()=>resolveReviewedProposals(batch,[record],{datasets:[{...lock.datasets[0],sha256:null}]}),/Invalid reviewed selector/);
 assert.throws(()=>resolveReviewedProposals(batch,[{...record,portionCandidates:[]}],lock),/not unique/);
 assert.throws(()=>resolveReviewedProposals(batch,[{...record,portionCandidates:[...record.portionCandidates,...record.portionCandidates]}],lock),/not unique/);
 assert.throws(()=>resolveReviewedProposals({...batch,items:[{...item,portion:{...item.portion,unit:'mL',volumeUnit:'tbsp_us',defaultMl:15}}]},[record],lock),/no compatible explicit label/);
});
test('same-record tablespoon mass supports a volume estimate for explicit serving label',()=>{
 const r={...record,portionCandidates:[{sourcePortionId:101,amount:1,gramWeight:20,modifier:'serving 1 tbsp',measureUnit:'undetermined'}]};
 const b={...batch,items:[{...item,portion:{...item.portion,unit:'mL',volumeUnit:'tbsp_us',defaultMl:15,factor:1}}]};
 const [p]=resolveReviewedProposals(b,[r],lock);
 const f=selectFood(p,[r]).food;assert.equal(f.measureUnit,'mL');assert.equal(f.gramsPerMl,20/14.79);assert.equal(f.defaultAmount,15);
});
