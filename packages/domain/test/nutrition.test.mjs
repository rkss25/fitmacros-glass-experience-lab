import test from 'node:test';
import assert from 'node:assert/strict';
import { createFoodDefinition,createFoodLog,createAutoLogSchedule,dailyTotals,logsForDate,nutritionTrend } from '../src/nutrition.mjs';
import {scaleNutrition,MACRO_KEYS} from '../src/nutrition.mjs';

const makeFood = () => createFoodDefinition({
  id:'food-chicken',name:'Grilled Chicken',description:'100g cooked',servingLabel:'100 g',
  calories:165,proteinG:31,carbsG:0,fatG:3.6
});
const makeLog = (food,attrs={}) => createFoodLog({
  id:'log-1',food,date:'2026-10-18',time:'12:30',category:'Lunch',servings:1.5,...attrs
});

test('food stores one base serving and no category', () => {
  const f=makeFood();
  assert.equal(f.calories,165);
  assert.equal(f.category,undefined);
  assert.throws(() => createFoodDefinition({...f,category:'Lunch'}),/belong to a log/);
  assert.throws(() => createFoodDefinition({...f,servings:2}),/belong to a log/);
});

test('logging adds servings and category without mutating the base food', () => {
  const food=makeFood();
  const log=makeLog(food);
  assert.equal(log.servings,1.5);
  assert.equal(log.category,'Lunch');
  assert.equal(log.calories,247.5);
  assert.equal(log.proteinG,46.5);
  assert.equal(food.calories,165);
  assert.equal(food.category,undefined);
});

test('same definition can be logged under multiple meal categories', () => {
  const food=makeFood();
  const breakfast=makeLog(food,{id:'b',category:'Breakfast',servings:1});
  const dinner=makeLog(food,{id:'d',category:'Dinner',servings:2});
  assert.equal(dailyTotals([breakfast,dinner],'2026-10-18').calories,495);
});

test('daily totals and insights trend derive from the exact same log ledger', () => {
  const food=makeFood();
  const logs=[makeLog(food),makeLog(food,{id:'log-2',date:'2026-10-17',servings:2})];
  assert.equal(dailyTotals(logs,'2026-10-18').calories,247.5);
  const trend=nutritionTrend(logs,['2026-10-17','2026-10-18']);
  assert.deepEqual(trend.map(x=>x.calories),[330,247.5]);
  assert.equal(logsForDate(logs,'2026-10-18').length,1);
});

test('auto-log supports separate recurring occurrences without modifying food', () => {
  const food=makeFood();
  const schedule=createAutoLogSchedule({
    id:'s1',foodId:food.id,startDate:'2026-10-18',days:[1,3,5],
    occurrences:[{id:'breakfast',category:'Breakfast',time:'07:30',servings:1},
                 {id:'snack',category:'Snack',time:'16:00',servings:0.5}]
  });
  assert.equal(schedule.occurrences.length,2);
  assert.equal(schedule.occurrences[1].servings,0.5);
  assert.equal(food.category,undefined);
});

test('invalid dates, amounts, category and schedules are rejected', () => {
  const food=makeFood();
  assert.throws(()=>makeLog(food,{servings:0}),/positive/);
  assert.throws(()=>makeLog(food,{date:'2026-02-30'}),/calendar date/);
  assert.throws(()=>makeLog(food,{category:'Brunch'}),/category/);
  assert.throws(()=>createAutoLogSchedule({id:'s',foodId:food.id,startDate:'2026-10-18',occurrences:[]}),/one auto-log/);
});

test('unbounded servings are rejected instead of producing overflow',()=>{
  const food=makeFood();
  assert.throws(()=>makeLog(food,{servings:101}),/between 0 and 100/);
});


test('scaled nutrition matches immutable logged snapshot at quarter servings',()=>{
 const serving=createFoodDefinition({id:'quarter-food',name:'Quarter test',servingLabel:'1 portion',calories:385,proteinG:18,carbsG:54,fatG:12});
 const projected=scaleNutrition(serving,0.25);
 const logged=createFoodLog({id:'sample',food:serving,date:'2026-10-18',time:'13:00',category:'Lunch',servings:0.25});
 for(const key of MACRO_KEYS)assert.equal(projected[key],logged[key]);
 assert.equal(projected.calories,96.3);
 assert.equal(serving.calories,385);
});
