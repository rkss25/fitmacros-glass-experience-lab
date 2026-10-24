import test from 'node:test';
import assert from 'node:assert/strict';
import type {LogEntry} from '../../src/domain/types';
import {copyMealEntries,copyMealEntriesCartesian,mealEntryIds,moveMealEntries} from '../../src/domain/mealBulk';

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
