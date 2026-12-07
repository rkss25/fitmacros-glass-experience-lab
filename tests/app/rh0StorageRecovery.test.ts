import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoStateWriter} from '../../src/data/demoStateWriter';
import {loadDemoState,normalizeSavedDemoState,assertValidDemoState} from '../../src/data/demoHydration';
import {removeStoredEntries,upsertStoredEntries,visibleDiaryEntries} from '../../src/data/diaryEntries';
import {deleteLibraryFood,deleteLibraryCollection,collectionAsFood,type LibraryCollection} from '../../src/domain/personalLibrary';
import {copyMealEntriesForDestinations,copyDayEntriesForDates,moveMealEntries} from '../../src/domain/mealBulk';
import {HISTORICAL_ID,COLLIDING_ID} from '../../src/domain/catalogReference';
import {nutrientKeys,type DemoState,type Food,type LogEntry,type Nutrients} from '../../src/domain/types';

const nutrients={...Object.fromEntries(nutrientKeys.map(key=>[key,null])),calories:100,protein:0} as Nutrients;
const entry:LogEntry={id:'demo-history-1-0',foodId:COLLIDING_ID,foodName:'Egg',date:'2026-12-05',
 meal:'Breakfast',grams:100,nutrients,createdAt:1,portion:{serving:2,weight:50}};
const food:Food={id:'personal-food-a',name:'A',subtitle:'Your food',source:'Personal food',
 sourceUrl:'',barcode:null,per100:{calories:100,protein:null},defaultLogAmount:100};
const recipe:LibraryCollection={id:'recipe-a',name:'Recipe',kind:'recipe',updatedAt:1,ingredients:[{foodId:food.id,grams:100}]};
const meal:LibraryCollection={id:'meal-a',name:'Meal',kind:'meal',updatedAt:1,ingredients:[{recipeId:recipe.id,grams:100}]};
const base:DemoState={mode:'active',profile:{email:'demo@fitmacros.app',verifiedInDemo:true,birthday:'1994-05-14',
 bmrCalculationSex:'female',heightCm:165,weightKg:67.5,activity:'moderate',goal:'maintain',targetWeightKg:67.5,weeklyPaceFraction:0},
 targets:[{effectiveDate:'2026-12-05',calories:2000,protein:100,carbohydrates:200,total_fat:70}],
 entries:[entry],widgets:[{id:'cal',metric:'calories'}],userFoods:[food],userCollections:[],favoriteFoodIds:[food.id]};
const seed=normalizeSavedDemoState({...base,mode:'welcome',entries:[]},false);
const saved=normalizeSavedDemoState(base,false);
const clone=<T>(value:T):T=>JSON.parse(JSON.stringify(value)) as T;
const change=(state:DemoState):DemoState=>({...state,mode:'onboarding'});
function fixture(raw:string|null=JSON.stringify(saved)){
 let disk=raw,visible=clone(seed),reads=0,failRead=false,failWrite=false;
 const writes:DemoState[]=[],errors:boolean[]=[];
 const writer=createDemoStateWriter(visible,{initiallyBlocked:true,publish:next=>{visible=next;},
  report:failed=>{errors.push(failed);},write:async snapshot=>{
   if(failWrite)throw Error('write failed');
   writes.push(clone(snapshot));disk=JSON.stringify(snapshot);
  }});
 const read=async()=>{reads++;if(failRead)throw Error('read failed');return disk;};
 return {writer,writes,errors,read,
  failRead:()=>{failRead=true;},allowRead:()=>{failRead=false;},
  failWrite:()=>{failWrite=true;},allowWrite:()=>{failWrite=false;},
  restore:(curated=false)=>writer.restore(()=>loadDemoState(read,()=>clone(seed),s=>normalizeSavedDemoState(s,curated))),
  get disk(){return disk;},get visible(){return visible;},get reads(){return reads;}};
}

test('read rejection followed by available writes never replaces saved bytes or publishes a mutation',async()=>{
 const f=fixture(),raw=f.disk;
 f.failRead();
 await assert.rejects(f.restore(),/could not be read/);
 await assert.rejects(f.writer.commit(change),/recovered/);
 await assert.rejects(f.writer.update(change),/recovered/);
 await assert.rejects(f.writer.retryPending(),/recovered/);
 assert.equal(f.disk,raw);assert.equal(f.writes.length,0);assert.equal(f.visible.mode,'welcome');
 f.allowRead();await f.restore();
 assert.deepEqual(f.visible,saved);assert.equal(f.disk,raw);assert.equal(f.writes.length,0);
});
for(const [name,raw] of [
 ['empty string',''],['malformed JSON','{invalid'],['null JSON','null'],
 ['invalid top-level schema',JSON.stringify({...saved,entries:{}})],
 ['invalid nested snapshot',JSON.stringify({...saved,entries:[{...entry,nutrients:{calories:100}}]})],
 ['invalid date',JSON.stringify({...saved,entries:[{...entry,date:'2026-02-30'}]})],
 ['invalid personal collection',JSON.stringify({...saved,userCollections:[{...recipe,ingredients:[{foodId:food.id,grams:-1}]}]})],
] as const){
 test(name+' is preserved without a replacement write',async()=>{
  const f=fixture(raw);
  await assert.rejects(f.restore(),/unreadable or invalid/);
  await assert.rejects(f.writer.commit(change),/recovered/);
  assert.equal(f.disk,raw);assert.equal(f.writes.length,0);
 });
}
test('first install writes one valid seed before enabling ordinary actions',async()=>{
 const f=fixture(null);await f.restore();
 assert.deepEqual(f.writes,[seed]);assert.deepEqual(f.visible,seed);
 await f.writer.commit(change);assert.equal(f.visible.mode,'onboarding');
});
test('valid restored state is published without rewriting storage; repeat restore cannot clobber newer state',async()=>{
 const f=fixture();await f.restore();await f.writer.commit(change);await f.restore();
 assert.equal(f.reads,1);assert.equal(f.writes.length,1);assert.equal(f.visible.mode,'onboarding');
});
test('legacy normalization preserves exact logged snapshots and applies only established migrations',async()=>{
 const legacy=clone(saved);
 delete (legacy.profile as Partial<DemoState['profile']>).weeklyPaceFraction;
 legacy.profile.goal='lose';legacy.favoriteFoodIds=[COLLIDING_ID,COLLIDING_ID];
 legacy.userCollections=[{...recipe,ingredients:[{foodId:COLLIDING_ID,grams:100}]}];
 legacy.goalsWidgets=undefined;
 const f=fixture(JSON.stringify(legacy));await f.restore(true);
 assert.equal(f.visible.profile.weeklyPaceFraction,.005);
 assert.deepEqual(f.visible.favoriteFoodIds,[HISTORICAL_ID]);
 assert.equal(f.visible.userCollections?.[0]?.ingredients[0]?.foodId,HISTORICAL_ID);
 assert.deepEqual(f.visible.entries,legacy.entries);assert.deepEqual(f.visible.entries[0]?.nutrients,nutrients);
 assert.equal(f.writes.length,1);
});
test('failed migration write does not unlock the writer; retry restores safely',async()=>{
 const legacy={...saved,goalsWidgets:undefined},raw=JSON.stringify(legacy),f=fixture(raw);
 f.failWrite();await assert.rejects(f.restore(),/write failed/);
 assert.equal(f.disk,raw);await assert.rejects(f.writer.commit(change),/recovered/);
 f.allowWrite();await f.restore();assert.equal(f.writes.length,1);
});
test('invalid migration cannot persist a malformed result',async()=>{
 const f=fixture(),raw=f.disk;
 await assert.rejects(f.writer.restore(()=>loadDemoState(f.read,()=>seed,s=>({...s,entries:[{...entry,grams:0}]}))),/invalid/);
 assert.equal(f.disk,raw);assert.equal(f.writes.length,0);
});
test('an in-flight restore deduplicates reads and rejects reset and ordinary mutations',async()=>{
 const f=fixture();let resolveRead!:(value:string|null)=>void;
 const read=new Promise<string|null>(resolve=>{resolveRead=resolve;});
 const first=f.writer.restore(()=>loadDemoState(()=>read,()=>seed,s=>normalizeSavedDemoState(s,false)));
 const second=f.writer.restore(()=>{throw Error('duplicate read');});
 assert.equal(first,second);
 await assert.rejects(f.writer.reset(()=>seed),/recovery attempt/);
 await assert.rejects(f.writer.commit(change),/recovered/);
 resolveRead(JSON.stringify(saved));await first;await second;
 assert.equal(f.writes.length,0);assert.deepEqual(f.visible,saved);
});
test('only explicit reset may replace corrupt storage; failed reset leaves it protected',async()=>{
 const f=fixture('corrupt');await assert.rejects(f.restore());
 f.failWrite();await assert.rejects(f.writer.reset(()=>seed),/write failed/);
 assert.equal(f.disk,'corrupt');await assert.rejects(f.writer.commit(change),/recovered/);
 f.allowWrite();await f.writer.reset(()=>{assertValidDemoState(seed);return seed;});
 assert.deepEqual(f.visible,seed);assert.equal(f.disk,JSON.stringify(seed));assert.equal(f.writes.length,1);
});
test('failed durable edit is not included when pending optimistic changes are retried',async()=>{
 const f=fixture();await f.restore();f.failWrite();
 await assert.rejects(f.writer.update(s=>({...s,favoriteFoodIds:[]})),/write failed/);
 await assert.rejects(f.writer.commit(change),/write failed/);
 assert.equal(f.visible.mode,'active');assert.deepEqual(f.visible.favoriteFoodIds,[]);
 f.allowWrite();await f.writer.retryPending();
 assert.equal(JSON.parse(f.disk!).mode,'active');assert.deepEqual(JSON.parse(f.disk!).favoriteFoodIds,[]);
 assert.deepEqual(f.errors,[false,true,true,false]);
});
test('queued library creation blocks a later food deletion atomically',async()=>{
 const f=fixture();await f.restore();
 const add=f.writer.commit(s=>({...s,userCollections:[recipe,meal]}));
 const remove=f.writer.commit(s=>deleteLibraryFood(s,food.id));
 const rejected=assert.rejects(remove,/used in a saved recipe or meal/);
 await add;await rejected;
 assert.equal(f.writes.length,1);assert.deepEqual(f.visible.userFoods,[food]);
 assert.deepEqual(f.visible.favoriteFoodIds,[food.id]);assert.deepEqual(f.visible.entries,saved.entries);
 await assert.rejects(f.writer.commit(s=>deleteLibraryCollection(s,recipe.id)),/used in a saved meal/);
 assert.equal(f.writes.length,1);
 await f.writer.commit(s=>deleteLibraryCollection(s,meal.id));
 await f.writer.commit(s=>deleteLibraryCollection(s,recipe.id));
 await f.writer.commit(s=>deleteLibraryFood(s,food.id));
 assert.deepEqual(f.visible.userFoods,[]);assert.deepEqual(f.visible.userCollections,[]);
 assert.deepEqual(f.visible.favoriteFoodIds,[]);assert.deepEqual(f.visible.entries,saved.entries);
 assert.equal(collectionAsFood(recipe,f.visible.userFoods!,f.visible.userCollections),null);
});
test('failed deletion leaves both the entry and tombstone unchanged; retry hides history exactly once',async()=>{
 const f=fixture();await f.restore();f.failWrite();
 await assert.rejects(f.writer.commit(s=>removeStoredEntries(s,[entry.id])),/write failed/);
 assert.deepEqual(f.visible.entries,[entry]);assert.equal(f.visible.deletedDemoEntryIds,undefined);
 f.allowWrite();await f.writer.commit(s=>removeStoredEntries(s,[entry.id]));
 await f.writer.commit(s=>removeStoredEntries(s,[entry.id]));
 assert.deepEqual(f.visible.deletedDemoEntryIds,[entry.id]);assert.deepEqual(visibleDiaryEntries(f.visible,[entry]),[]);
});
test('failed copy uses stable retry identities, preserves individual portion and all nutrient snapshots',async()=>{
 const f=fixture();await f.restore();
 const stamp={salt:'fixed',timestamp:123};
 const copy=()=>copyMealEntriesForDestinations([entry],['2026-12-06'],['Lunch','Dinner'],entry.date,stamp);
 const dayCopy=()=>copyDayEntriesForDates([entry],['2026-12-07'],entry.date,stamp);
 const first=[...copy(),...dayCopy()];f.failWrite();
 await assert.rejects(f.writer.commit(s=>({...s,entries:upsertStoredEntries(s.entries,first)})),/write failed/);
 assert.deepEqual(f.visible.entries,[entry]);f.allowWrite();
 const retry=[...copy(),...dayCopy()];assert.deepEqual(retry,first);
 await f.writer.commit(s=>({...s,entries:upsertStoredEntries(s.entries,retry)}));
 await f.writer.commit(s=>({...s,entries:upsertStoredEntries(s.entries,retry)}));
 assert.equal(f.visible.entries.length,4);
 for(const copy of retry){assert.deepEqual(copy.nutrients,nutrients);assert.deepEqual(copy.portion,entry.portion);}
 const moved=moveMealEntries([entry],'2026-12-08','Snack');
 await f.writer.commit(s=>({...s,entries:upsertStoredEntries(s.entries,moved)}));
 const reopened=clone(f.visible);
 assert.equal(visibleDiaryEntries(reopened,[entry]).filter(x=>x.id===entry.id).length,1);
 assert.deepEqual(reopened.entries.find(x=>x.id===entry.id)?.nutrients,nutrients);
 assert.equal(Object.keys(nutrients).length,37);
});
