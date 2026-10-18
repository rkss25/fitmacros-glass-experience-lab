import test from 'node:test';
import assert from 'node:assert/strict';
import {seedLedger,transitionLedger,selectToday,selectInsights,shiftDay,isLedgerShape} from '../src/ledger.mjs';
test('deterministic seeded persona and timeline',()=>{
 assert.deepEqual(seedLedger('2026-10-18'),seedLedger('2026-10-18'));
 assert.equal(seedLedger('2026-10-18','new').logs.length,0);
 assert.ok(seedLedger('2026-10-18','active').logs.length>20);
});
test('date moving handles leap and year transitions',()=>{
 assert.equal(shiftDay('2024-02-28',1),'2024-02-29');
 assert.equal(shiftDay('2026-01-01',-1),'2025-12-31');
});
test('logging a food is visible in Today and Insights from same ledger',()=>{
 const base=seedLedger('2026-10-18','new');
 const next=transitionLedger(base,{type:'LOG_FOOD',foodId:'chicken',date:'2026-10-17',category:'Lunch',servings:1.5});
 assert.equal(base.logs.length,0);
 assert.equal(next.foods.find(f=>f.id==='chicken').calories,520);
 assert.equal(selectToday(next,'2026-10-17').totals.calories,780);
 assert.equal(selectInsights(next,'2026-10-18').trend.at(-2).calories,780);
});
test('create food never logs it, deletion is immutable, reset isolates demo personas',()=>{
 const before=seedLedger('2026-10-18','new');
 const create=transitionLedger(before,{type:'CREATE_FOOD',food:{name:'Apple',description:'Fresh',details:'',servingLabel:'1 medium',photoUri:null,calories:90,proteinG:0,carbsG:25,fatG:0}});
 assert.equal(create.logs.length,0);assert.equal(create.foods.length,before.foods.length+1);
 const withLog=transitionLedger(create,{type:'LOG_FOOD',foodId:'custom-1',date:'2026-10-18',time:'09:00',category:'Snack',servings:2});
 const after=transitionLedger(withLog,{type:'DELETE_LOG',id:'local-2'});
 assert.equal(withLog.logs.length,1);assert.equal(after.logs.length,0);
 const reset=transitionLedger(after,{type:'RESET',persona:'busy'});
 assert.equal(reset.persona,'busy');assert.ok(reset.logs.length>0);
});
test('invalid values rejected and persistence shape checked',()=>{
 const s=seedLedger('2026-10-18','new');
 assert.ok(isLedgerShape(s));assert.ok(!isLedgerShape({schemaVersion:0}));
 assert.throws(()=>transitionLedger(s,{type:'LOG_FOOD',foodId:'bogus',date:s.anchor,category:'Lunch',servings:1}),/does not exist/);
 assert.throws(()=>transitionLedger(s,{type:'ADD_WEIGHT',date:s.anchor,weightKg:-2}),/Invalid weight/);
});
