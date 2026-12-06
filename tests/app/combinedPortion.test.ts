import test from 'node:test';
import assert from 'node:assert/strict';
import type {Food} from '../../src/domain/types';
import {combinedPortionBasis,scaleCombinedPortions,type ConfirmationPortionSubject} from '../../src/domain/confirmationDraft';
import {portionMass} from '../../src/domain/servingAmount';
const food=(id:string,unit:'g'|'mL'='g',density?:number):Food=>({
 id,name:id,subtitle:'',source:'fixture',sourceUrl:'',barcode:null,
 per100:{calories:100,protein:null},defaultLogAmount:100,measureUnit:unit,gramsPerMl:density
});
const item=(id:string,weight:number,unit:'g'|'mL'='g',density?:number):ConfirmationPortionSubject=>({
 key:id,food:food(id,unit,density),portion:{serving:'1',weight:String(weight)},reference:100
});
test('combined serving scales effective portions, and returns exactly to original pairs',()=>{
 const items=[item('chicken',150),item('rice',150)],basis=combinedPortionBasis(items);
 assert.equal(basis.total,300);assert.equal(basis.unit,'g');
 const scaled=scaleCombinedPortions(basis,{serving:'2',weight:'300'})!;
 assert.deepEqual(scaled,{chicken:{serving:'2',weight:'150'},rice:{serving:'2',weight:'150'}});
 assert.deepEqual(scaleCombinedPortions(basis,{serving:'1',weight:'300'}),{chicken:items[0]!.portion,rice:items[1]!.portion});
 assert.equal(items[0]!.portion.serving,'1');
});
test('individual edit rebases group from effective portions without applying the previous multiplier twice',()=>{
 const items=[item('chicken',150),item('rice',150)],basis=combinedPortionBasis(items);
 const scaled=scaleCombinedPortions(basis,{serving:'2',weight:'300'})!;
 const edited=items.map(i=>({...i,portion:i.key==='chicken'?{serving:'2',weight:'175'}:scaled[i.key]!}));
 const rebased=combinedPortionBasis(edited);
 assert.equal(rebased.total,650);
 const next=scaleCombinedPortions(rebased,{serving:'3',weight:'325'})!;
 assert.equal(portionMass(next.chicken!,'g'),525);
 assert.equal(portionMass(next.rice!,'g'),450);
 assert.deepEqual(scaleCombinedPortions(rebased,{serving:'2',weight:'325'}),{chicken:edited[0]!.portion,rice:edited[1]!.portion});
});
test('mixed units combine mass; all-liquid sets combine volume; per-entry limits remain authoritative',()=>{
 const mixed=[item('solid',150),item('drink',200,'mL',1.05)];
 const basis=combinedPortionBasis(mixed);
 assert.equal(basis.unit,'g');assert.equal(basis.total,360);
 const scaled=scaleCombinedPortions(basis,{serving:'2',weight:'360'})!;
 assert.equal(portionMass(scaled.solid!,'g'),300);
 assert.equal(portionMass(scaled.drink!,'mL',1.05),420);
 const liquids=combinedPortionBasis([item('a',200,'mL',1),item('b',300,'mL',1.1)]);
 assert.equal(liquids.unit,'mL');assert.ok(Math.abs(liquids.total-500)<1e-9);
 assert.notEqual(scaleCombinedPortions(combinedPortionBasis([item('a',3000),item('b',3000)]),{serving:'1',weight:'6000'}),null);
 assert.equal(scaleCombinedPortions(basis,{serving:'100',weight:'360'}),null);
 assert.equal(scaleCombinedPortions(basis,{serving:'',weight:'360'}),null);
 assert.equal(scaleCombinedPortions(combinedPortionBasis([]),{serving:'1',weight:'100'}),null);
});
