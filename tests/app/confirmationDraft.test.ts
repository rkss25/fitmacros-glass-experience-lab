import test from 'node:test';
import assert from 'node:assert/strict';
import {nutrientKeys,type LogEntry,type Nutrients} from '../../src/domain/types';
import {applyLoggedPortion,reviewFood,snapshotFood,confirmationNutrients,loggedMeasureUnit} from '../../src/domain/confirmationDraft';
import {entryPortionDraft} from '../../src/domain/servingAmount';
import {copyMealEntriesCartesian,moveMealEntries} from '../../src/domain/mealBulk';

const entry:LogEntry={id:'actual-1',foodId:'recipe-1',foodName:'Recipe',date:'2026-12-07',meal:'Lunch',grams:150,
 createdAt:1,referenceAmount:100,measureUnit:'g',portion:{serving:1.5,weight:100},
 nutrients:Object.fromEntries(nutrientKeys.map(k=>[k,k==='protein'?null:k==='calories'?123.456:0])) as Nutrients,
 composition:[{id:'component',name:'Child recipe',grams:100,items:[{id:'ingredient',name:'Ingredient',grams:100}]}]};
test('saved snapshots remain exact until portion changes; nested composition stays immutable',()=>{
 const original=structuredClone(entry),food=snapshotFood(entry);
 assert.equal(applyLoggedPortion(entry,entryPortionDraft(entry,'g')),entry);
 const next=applyLoggedPortion(entry,{serving:'3',weight:'100'})!;
 assert.equal(next.id,entry.id);assert.equal(next.grams,300);
 assert.ok(Math.abs(next.nutrients.calories!-246.912)<.001);assert.equal(next.nutrients.protein,null);
 assert.deepEqual(next.composition,entry.composition);
 const view=reviewFood(food,{serving:'3',weight:'100'},100,entry);
 assert.equal(view.composition[0]!.items![0]!.grams,300);
 assert.deepEqual(entry,original);
 assert.equal(applyLoggedPortion(entry,{serving:'0',weight:'100'}),null);
 assert.equal(loggedMeasureUnit({...entry,measureUnit:'mL',gramsPerMl:undefined}),'g');
});
test('copy creates IDs and move retains IDs only for included entries; totals preserve unknown nutrients',()=>{
 const next=applyLoggedPortion(entry,{serving:'2',weight:'100'})!;
 const excluded={...entry,id:'actual-2'};
 const copied=copyMealEntriesCartesian([next],['2026-12-08'],['Dinner'],entry.date,'test',1);
 assert.equal(copied.length,1);assert.notEqual(copied[0]!.id,entry.id);assert.equal(copied[0]!.grams,200);
 const moved=moveMealEntries([next],'2026-12-08','Dinner');
 assert.deepEqual(moved.map(e=>e.id),[entry.id]);assert.equal(excluded.date,entry.date);
 assert.equal(confirmationNutrients([next,excluded]).protein,null);
 assert.equal(confirmationNutrients([entry]),entry.nutrients);
});
