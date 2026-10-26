import test from 'node:test';
import assert from 'node:assert/strict';
import {nutrientKeys,type DemoState,type LogEntry} from '../../src/domain/types';
import {upsertStoredEntries,visibleDiaryEntries} from '../../src/data/diaryEntries';
import {moveMealEntries} from '../../src/domain/mealBulk';

const allUnknown=Object.fromEntries(nutrientKeys.map(key=>[key,null])) as LogEntry['nutrients'];
const historical:LogEntry={
 id:'demo-history-12-0',foodId:'raw-egg',foodName:'Egg',date:'2026-10-14',
 meal:'Breakfast',grams:120,createdAt:1200,
 nutrients:{...allUnknown,calories:170,protein:14}
};
const stored={...historical,id:'seed-banana',foodName:'Banana',date:'2026-10-26'};
const history=[historical];

test('moving generated history persists an ID override and does not resurrect its source after reload',()=>{
 const [moved]=moveMealEntries([historical],'2026-10-15','Lunch');
 assert.ok(moved);
 const entries=upsertStoredEntries([stored],[moved!]);
 assert.deepEqual(entries.map(x=>x.id),['seed-banana','demo-history-12-0']);
 const reloaded=JSON.parse(JSON.stringify({entries})) as Pick<DemoState,'entries'>;
 const visible=visibleDiaryEntries(reloaded,history);
 assert.equal(visible.filter(x=>x.id===historical.id).length,1);
 assert.equal(visible.filter(x=>x.date===historical.date&&x.meal==='Breakfast').length,0);
 assert.equal(visible.find(x=>x.id===historical.id)?.date,'2026-10-15');
 assert.equal(visible.find(x=>x.id===historical.id)?.meal,'Lunch');
 assert.deepEqual(visible.find(x=>x.id===historical.id)?.nutrients,historical.nutrients);
 assert.equal(visible.find(x=>x.id===historical.id)?.grams,120);
 assert.equal(visible.find(x=>x.id===historical.id)?.createdAt,1200);
});
test('repeated edits replace the same persisted ID; a second historical edit never doubles the entry',()=>{
 const first=upsertStoredEntries([],moveMealEntries([historical],'2026-10-15','Lunch'));
 const again=upsertStoredEntries(first,moveMealEntries(first,'2026-10-16','Dinner'));
 assert.equal(again.length,1);
 assert.equal(visibleDiaryEntries({entries:again},history).length,1);
 assert.equal(again[0]?.date,'2026-10-16');
 assert.equal(again[0]?.meal,'Dinner');
 assert.equal(upsertStoredEntries(again,[]),again,'no-op edit retains identity');
});
test('a deleted historical entry stays hidden by tombstone after reload',()=>{
 const state:Pick<DemoState,'entries'|'deletedDemoEntryIds'>={
  entries:[],deletedDemoEntryIds:[historical.id]
 };
 assert.equal(visibleDiaryEntries(JSON.parse(JSON.stringify(state)),history).length,0);
});
test('new entries upsert without changing existing stored food snapshots or order',()=>{
 const added:LogEntry={...historical,id:'log-created',
  nutrients:{...historical.nutrients,calories:90,protein:null}};
 const entries=upsertStoredEntries([stored],[added]);
 assert.equal(entries.length,2);
 assert.equal(Object.keys(entries[1]!.nutrients).length,nutrientKeys.length);
 assert.equal(entries[0],stored);
 assert.equal(entries[1]?.id,added.id);
 assert.deepEqual(entries[1]?.nutrients,added.nutrients);
 assert.deepEqual(stored.nutrients,historical.nutrients);
});
