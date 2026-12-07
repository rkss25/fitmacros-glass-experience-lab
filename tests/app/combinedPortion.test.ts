import test from 'node:test';
import assert from 'node:assert/strict';
import type {Food} from '../../src/domain/types';
import {reviewFood,confirmationNutrients} from '../../src/domain/confirmationDraft';
const food=(id:string,unit:'g'|'mL'='g',density?:number):Food=>({
 id,name:id,subtitle:'',source:'fixture',sourceUrl:'',barcode:null,
 per100:{calories:100,protein:null},defaultLogAmount:100,measureUnit:unit,gramsPerMl:density
});
test('independent confirmation portions preserve all other serving and weight values',()=>{
 const chicken=food('chicken'),rice=food('rice');
 const first={serving:'1.5',weight:'100'},second={serving:'2',weight:'75'};
 const before=reviewFood(rice,second,100);
 const draft={...first,weight:'120'};
 const changed=reviewFood(chicken,draft,100);
 assert.equal(changed.grams,180);
 assert.equal(changed.nutrients.calories,180);
 assert.equal(changed.nutrients.protein,null);
 assert.deepEqual(first,{serving:'1.5',weight:'100'});
 assert.deepEqual(second,{serving:'2',weight:'75'});
 assert.deepEqual(reviewFood(rice,second,100),before);
 assert.equal(confirmationNutrients([changed,before]).calories,330);
});
test('volume, per-entry limit, and invalid drafts remain authoritative without a group multiplier',()=>{
 const drink=food('drink','mL',1.05);
 const liquid=reviewFood(drink,{serving:'2',weight:'200'},100);
 assert.equal(liquid.grams,420);
 assert.equal(liquid.nutrients.calories,420);
 assert.equal(reviewFood(drink,{serving:'',weight:'200'},100).valid,false);
 assert.equal(reviewFood(drink,{serving:'100',weight:'200'},100).valid,false);
 const a=reviewFood(food('a'),{serving:'1',weight:'3000'},100);
 const b=reviewFood(food('b'),{serving:'1',weight:'3000'},100);
 assert.equal(a.valid,true);assert.equal(b.valid,true);
 assert.equal(confirmationNutrients([a,b]).calories,6000);
});
