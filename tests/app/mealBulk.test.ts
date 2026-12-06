import test from 'node:test';
import assert from 'node:assert/strict';
import type {LogEntry} from '../../src/domain/types';
import {copyDayEntries,copyMealEntries,copyMealEntriesCartesian,mealEntryIds,moveMealEntries,pastMealDays} from '../../src/domain/mealBulk';

const breakfast={
 id:'source-breakfast',foodId:'food',foodName:'Oatmeal',date:'2026-10-22',
 meal:'Breakfast',grams:150,nutrients:{calories:220,protein:10},createdAt:5
} as LogEntry;
const lunch={...breakfast,id:'source-lunch',meal:'Lunch' as const};
test('Copy supports multiple dates, leaves sources unchanged and preserves nutrient snapshots',()=>{
 const original=[breakfast];
 const copies=copyMealEntries(original,['2026-10-23','2026-10-24','2026-10-23','2026-10-22'],
  '2026-10-22','fixed',1000);
 assert.equal(copies.length,3);
 assert.deepEqual(copies.map(x=>x.date),['2026-10-23','2026-10-24','2026-10-22']);
 assert.notEqual(copies[0]?.id,breakfast.id);
 assert.notEqual(copies[0]?.id,copies[1]?.id);
 assert.equal(copies[0]?.grams,150);
 assert.deepEqual(copies[0]?.nutrients,breakfast.nutrients);
 assert.notEqual(copies[0]?.nutrients,breakfast.nutrients,'snapshot object is isolated');
 assert.equal(original[0]?.date,'2026-10-22');
});
test('Copy excludes invalid destination strings and unrelated source entries',()=>{
 const copied=copyMealEntries([breakfast,{...lunch,date:'2026-10-21'}],
  ['2026-02-30','invalid','2026-10-22','2026-10-23'],'2026-10-22','fixed',10);
 assert.equal(copied.length,2);
 assert.equal(copied[0]?.meal,'Breakfast');
});
test('Copy Cartesian product preserves snapshots and allows intentional original date and meal',()=>{
 const sources=[breakfast];
 const copied=copyMealEntriesCartesian(sources,['2026-10-22','2026-10-23'],
  ['Breakfast','Dinner'],'2026-10-22','cartesian',2000);
 assert.equal(copied.length,4);
 assert.deepEqual(copied.map(v=>[v.date,v.meal]),[
  ['2026-10-22','Breakfast'],['2026-10-22','Dinner'],
  ['2026-10-23','Breakfast'],['2026-10-23','Dinner']
 ]);
 assert.equal(new Set(copied.map(v=>v.id)).size,4);
 copied.forEach(v=>{assert.deepEqual(v.nutrients,breakfast.nutrients);
  assert.notEqual(v.nutrients,breakfast.nutrients);});
 assert.deepEqual(sources,[breakfast]);
});
test('Delete All targets only the requested date and meal',()=>{
 const otherDay={...breakfast,id:'other',date:'2026-10-21'};
 assert.deepEqual(mealEntryIds([breakfast,lunch,otherDay],'2026-10-22','Breakfast'),[breakfast.id]);
 assert.deepEqual(mealEntryIds([breakfast,lunch,otherDay],'2026-10-21','Breakfast'),['other']);
});

test('Move preserves original IDs, snapshot values and null semantics without mutating sources',()=>{
 const original=[breakfast,{...lunch,nutrients:{calories:null,protein:15}} as LogEntry];
 const moved=moveMealEntries(original,'2026-10-25','Dinner');
 assert.equal(moved.length,2);
 assert.deepEqual(moved.map(x=>x.id),original.map(x=>x.id));
 assert.deepEqual(moved.map(x=>x.meal),['Dinner','Dinner']);
 assert.ok(moved.every(x=>x.date==='2026-10-25'));
 assert.equal(moved[1]!.nutrients.calories,null);
 assert.deepEqual(moved[0]!.nutrients,breakfast.nutrients);
 assert.notEqual(moved[0]!.nutrients,breakfast.nutrients);
 assert.equal(original[0]!.date,'2026-10-22');
 assert.equal(original[0]!.meal,'Breakfast');
 assert.deepEqual(moveMealEntries([breakfast],'2026-02-30','Dinner'),[]);
});


test('Copy Day preserves original meal categories, serving metadata and nutrient snapshots across dates',()=>{
 const snacks={...breakfast,id:'source-snack',meal:'Snack' as const,
  grams:42,measureUnit:'mL' as const,gramsPerMl:1.2,
  nutrients:{calories:80,protein:null}} as LogEntry;
 const source=[breakfast,lunch,snacks,{...breakfast,id:'elsewhere',date:'2026-10-21'}];
 const copied=copyDayEntries(source,['2026-10-24','2026-10-23','2026-10-24','invalid'],
  '2026-10-22','snapshot',1000);
 assert.equal(copied.length,6);
 assert.deepEqual(copied.map(e=>e.meal),['Breakfast','Lunch','Snack','Breakfast','Lunch','Snack']);
 assert.deepEqual(copied.map(e=>e.date),[
  '2026-10-23','2026-10-23','2026-10-23','2026-10-24','2026-10-24','2026-10-24'
 ]);
 assert.equal(new Set(copied.map(e=>e.id)).size,6);
 assert.notEqual(copied[0]?.id,breakfast.id);
 assert.deepEqual(copied[2]?.nutrients,snacks.nutrients);
 assert.notEqual(copied[2]?.nutrients,snacks.nutrients);
 assert.equal(copied[2]?.gramsPerMl,1.2);
 assert.equal(copied[2]?.measureUnit,'mL');
 assert.equal(source.length,4);
 assert.equal(copied[1]?.foodName,lunch.foodName);
 assert.deepEqual(copyDayEntries([],['2026-10-23'],'2026-10-22','empty',0),[]);
});


test('Copy Day selection filters source meals before duplicating, preserving originals',()=>{
 const dinner={...breakfast,id:'dinner',meal:'Dinner' as const,nutrients:{calories:null,protein:12}} as LogEntry;
 const originals=[breakfast,lunch,dinner];
 const selected=new Set(['Breakfast','Dinner']);
 const copied=copyDayEntries(originals.filter(entry=>selected.has(entry.meal)),
  ['2026-10-23','2026-10-24'],'2026-10-22','selected-meals',100);
 assert.equal(copied.length,4);
 assert.deepEqual(copied.map(entry=>entry.meal),
  ['Breakfast','Dinner','Breakfast','Dinner']);
 assert.ok(copied.every(entry=>entry.meal!=='Lunch'));
 assert.equal(copied[1]?.nutrients.calories,null);
 assert.notEqual(copied[1]?.nutrients,dinner.nutrients);
 assert.deepEqual(originals,[breakfast,lunch,dinner]);
});

test('Past Meals uses the last 30 calendar days inclusive, only actual entries and the requested category',()=>{
 const make=(id:string,date:string,createdAt=1,meal:LogEntry['meal']='Breakfast'):LogEntry=>({...breakfast,id,date,createdAt,meal});
 const entries=[make('a','2026-12-07',2),make('b','2026-12-07',1),make('edge','2026-11-08'),
  make('outside','2026-11-07'),make('seed-demo','2026-12-07'),make('demo-history-example','2026-12-06'),
  make('other','2026-12-07',1,'Lunch'),make('future','2026-12-08')];
 const result=pastMealDays(entries,'Breakfast','2026-12-07');
 assert.deepEqual(result.map(d=>[d.day,d.section,d.entries.map(e=>e.id)]),[
  ['2026-12-07','recent',['b','a']],['2026-11-08','2026-11',['edge']]
 ]);
 assert.equal(entries[0]!.id,'a','source order not mutated');
 assert.deepEqual(pastMealDays(entries,'Dinner','2026-12-07'),[]);
 assert.deepEqual(pastMealDays(entries,'Breakfast','invalid'),[]);
});
