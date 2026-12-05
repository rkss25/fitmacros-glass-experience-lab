import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoStateWriter} from '../../src/data/demoStateWriter';
import {upsertStoredEntries} from '../../src/data/diaryEntries';
import {nutrientKeys,type LogEntry,type Nutrients} from '../../src/domain/types';

const entry=(id:string,foodName=id):LogEntry=>({
 id,foodId:id,foodName,date:'2026-12-05',meal:'Lunch',grams:120,createdAt:0,
 nutrients:{...Object.fromEntries(nutrientKeys.map(key=>[key,null])),calories:105} as Nutrients,
});
type Snapshot={entries:LogEntry[];favorite:boolean};
const tick=()=>new Promise<void>(resolve=>setImmediate(resolve));
function fixture(initial:Snapshot={entries:[],favorite:false}){
 let visible=initial,disk=initial;
 const writes:{snapshot:Snapshot;ack:()=>void;fail:()=>void}[]=[];
 const errors:boolean[]=[];
 const writer=createDemoStateWriter(initial,{
  write:snapshot=>new Promise<void>((resolve,reject)=>{
   writes.push({snapshot,ack:()=>{disk=JSON.parse(JSON.stringify(snapshot));resolve();},
    fail:()=>reject(new Error('write failed'))});
  }),
  publish:next=>{visible=next;},
  report:failed=>errors.push(failed),
 });
 return {writer,writes,errors,get visible(){return visible;},get disk(){return disk;}};
}
const upsert=(...entries:LogEntry[])=>(s:Snapshot)=>({...s,entries:upsertStoredEntries(s.entries,entries)});
const favorite=(s:Snapshot)=>({...s,favorite:true});

test('a later ordinary write never drops an acknowledged diary entry',async()=>{
 const f=fixture(), banana=entry('banana');
 const saved=f.writer.commit(upsert(banana));
 f.writer.update(favorite);
 await tick();
 assert.equal(f.visible.entries.length,0);
 assert.equal(f.writes.length,1);
 f.writes[0]!.ack();
 await saved;
 assert.deepEqual(f.disk,{entries:[banana],favorite:false});
 await tick();
 assert.deepEqual(f.writes[1]!.snapshot,{entries:[banana],favorite:true});
 f.writes[1]!.ack();
 await tick();
 assert.deepEqual(f.disk,{entries:[banana],favorite:true});
});

test('two durable batches from the same caller preserve each other and legacy entries',async()=>{
 const legacy={...entry('legacy'),servingGrams:32};
 const f=fixture({entries:[legacy],favorite:false});
 const a=entry('A'), b=entry('B'), c=entry('C');
 const first=f.writer.commit(upsert(a)),second=f.writer.commit(upsert(b,c));
 await tick();
 assert.equal(f.writes.length,1);
 f.writes[0]!.ack();
 await first;
 assert.deepEqual(f.disk.entries,[legacy,a]);
 await tick();
 assert.deepEqual(f.writes[1]!.snapshot.entries,[legacy,a,b,c]);
 f.writes[1]!.ack();
 await second;
 assert.deepEqual(f.disk.entries,[legacy,a,b,c]);
 assert.deepEqual(f.visible,f.disk);
});

test('failed save does not publish its draft; ordinary writes and retry still work',async()=>{
 const f=fixture(), draft=entry('draft');
 const failed=f.writer.commit(upsert(draft));
 const failure=assert.rejects(failed,/write failed/);
 f.writer.update(favorite);
 await tick();
 f.writes[0]!.fail();
 await failure;
 assert.deepEqual(f.errors,[true]);
 await tick();
 assert.deepEqual(f.writes[1]!.snapshot,{entries:[],favorite:true});
 f.writes[1]!.ack();
 const retry=f.writer.commit(upsert(draft));
 await tick();
 assert.deepEqual(f.visible,{entries:[],favorite:true});
 f.writes[2]!.ack();
 await retry;
 assert.deepEqual(f.disk,{entries:[draft],favorite:true});
 assert.deepEqual(f.errors,[true,false,false]);
});

test('ordinary updates remain optimistic, including while an ordinary write is pending',async()=>{
 const f=fixture();
 f.writer.update(favorite);
 assert.equal(f.visible.favorite,true);
 await tick();
 f.writer.update(upsert(entry('A')));
 assert.equal(f.visible.entries[0]?.id,'A');
 const saved=f.writer.commit(upsert(entry('B')));
 f.writes[0]!.fail();
 await tick();
 f.writes[1]!.ack();
 await tick();
 f.writes[2]!.ack();
 await saved;
 assert.deepEqual(f.disk.entries.map(e=>e.id),['A','B']);
 assert.equal(f.disk.favorite,true);
});

test('later deletes and same-ID edits take effect in submission order',async()=>{
 const f=fixture(), original=entry('A');
 const first=f.writer.commit(upsert(original));
 f.writer.update(s=>({...s,entries:s.entries.filter(e=>e.id!=='A')}));
 const edited=entry('A','Updated');
 const final=f.writer.commit(upsert(edited));
 await tick();
 f.writes[0]!.ack();
 await first;
 await tick();
 assert.deepEqual(f.writes[1]!.snapshot.entries,[]);
 f.writes[1]!.ack();
 await tick();
 f.writes[2]!.ack();
 await final;
 assert.deepEqual(f.disk.entries,[edited]);
});

test('a retry of the same acknowledged ID updates once without changing its nutrition snapshot',async()=>{
 const current=entry('A');
 const updated={...current,grams:160,portion:{serving:2,weight:80},nutrients:{...current.nutrients,calories:140}};
 const f=fixture({entries:[current],favorite:true});
 const saved=f.writer.commit(upsert(updated));
 await tick();
 f.writes[0]!.ack();
 await saved;
 assert.deepEqual(f.disk,{entries:[updated],favorite:true});
});
