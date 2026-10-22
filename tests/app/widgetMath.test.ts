import test from 'node:test';
import assert from 'node:assert/strict';
import {chartIntervals,entriesInRange,foodContributors,macroDistribution} from '../../src/ui/widgetMath';
import {nutrientKeys,type LogEntry,type Nutrients} from '../../src/domain/types';
const entry=(id:string,name:string,protein:number|null,carbs:number|null,fat:number|null,date='2026-10-21'):LogEntry=>{
 const nutrients=Object.fromEntries(nutrientKeys.map(k=>[k,null])) as Nutrients;
 nutrients.protein=protein;nutrients.carbohydrates=carbs;nutrients.total_fat=fat;
 return {id,foodId:name.toLowerCase(),foodName:name,date,meal:'Breakfast',grams:100,createdAt:1,nutrients};
};
test('weekly intervals are Monday through Sunday and use stable weekday labels',()=>{
 const w=chartIntervals('2026-10-21','Weekly');
 assert.equal(w.length,7);assert.equal(w[0]?.start,'2026-10-19');
 assert.equal(w[6]?.start,'2026-10-25');assert.deepEqual(w.map(x=>x.label),['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
});
test('monthly intervals cover calendar month; yearly intervals cover twelve calendar months',()=>{
 const m=chartIntervals('2026-10-21','Monthly');
 assert.equal(m.length,31);assert.equal(m[0]?.start,'2026-10-01');
 const y=chartIntervals('2026-10-21','Yearly');
 assert.equal(y.length,12);assert.equal(y[11]?.end,'2026-10-31');
});
test('contributors aggregate repeated foods, rank desc and place remaining into Others',()=>{
 const entries=[
  entry('1','Eggs',10,2,4),entry('2','Eggs',7,0,2),
  entry('3','Yogurt',12,5,3),entry('4','Oats',4,12,3),
  entry('5','Unknown',null,null,null)
 ];
 const data=foodContributors(entries,'protein',2);
 assert.deepEqual(data.top.map(x=>x.name),['Eggs','Yogurt']);
 assert.equal(data.top[0]?.amount,17);
 assert.equal(data.others?.amount,4);
 assert.equal(data.missing,1);
 assert.ok(Math.abs((data.top.reduce((s,x)=>s+x.percent,0)+(data.others?.percent??0))-100)<.0001);
 assert.equal(entriesInRange(entries,'2026-10-21','2026-10-21').length,5);
});
test('macro stackbar uses 4/4/9 kcal per gram and reports incomplete source data',()=>{
 const data=macroDistribution([entry('1','Eggs',10,20,10),entry('2','Unknown',null,null,null)]);
 assert.deepEqual(data.kcal,[40,80,90]);
 assert.equal(data.total,210);
 assert.ok(Math.abs(data.percent.reduce((a,b)=>a+b,0)-100)<.0001);
 assert.equal(data.incomplete,true);
});

test('top-five contributor presentation has exactly five ranked foods plus true Others',()=>{
 const entries=Array.from({length:9},(_,i)=>entry('rank-'+i,'Food '+i,9-i,0,0));
 const rows=foodContributors(entries,'protein',5);
 assert.equal(rows.top.length,5);
 assert.equal(rows.others?.amount,4+3+2+1);
 assert.equal(rows.all.length,9);
 assert.deepEqual(rows.top.map(x=>x.amount),[9,8,7,6,5]);
 const formatted=[...rows.top,rows.others!].map(row=>row.percent.toFixed(1));
 assert.equal(formatted.length,6);
 assert.ok(Math.abs(formatted.reduce((total,v)=>total+Number(v),0)-100)<=.3);
});
