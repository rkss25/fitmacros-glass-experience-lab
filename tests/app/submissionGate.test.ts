import test from 'node:test';
import assert from 'node:assert/strict';
import {createSubmissionGate} from '../../src/ui/submissionGate';

test('Copy: rapid repeated activation commits only once before dialog dismissal',async()=>{
 const gate=createSubmissionGate();
 let count=0;
 const first=gate.run(()=>{count++;});
 const repeats=await Promise.all([gate.run(()=>{count++;}),gate.run(()=>{count++;})]);
 assert.deepEqual(repeats,[false,false]);
 assert.equal(await first,true);
 assert.equal(count,1);
 assert.equal(await gate.run(()=>{count++;}),false);
 assert.equal(count,1);
});
test('Move: concurrent pending calls do not execute twice, completion remains consumed',async()=>{
 const gate=createSubmissionGate();
 let complete!:()=>void,invocations=0;
 const first=gate.run(()=>{invocations++;return new Promise<void>(resolve=>{complete=resolve;});});
 assert.equal(gate.locked,true);
 assert.equal(await gate.run(()=>{invocations++;}),false);
 complete();
 assert.equal(await first,true);
 assert.equal(gate.locked,true);
 assert.equal(invocations,1);
});
test('failed submission is unlocked for one intentional retry',async()=>{
 const gate=createSubmissionGate();
 let calls=0;
 await assert.rejects(gate.run(()=>{calls++;throw new Error('disk full');}),/disk full/);
 assert.equal(gate.locked,false);
 assert.equal(await gate.run(()=>{calls++;}),true);
 assert.equal(await gate.run(()=>{calls++;}),false);
 assert.equal(calls,2);
});
test('new dialog operation permits an independent intentional copy',async()=>{
 const first=createSubmissionGate(),second=createSubmissionGate();
 let entries=0;
 assert.equal(await first.run(()=>{entries++;}),true);
 assert.equal(await second.run(()=>{entries++;}),true);
 assert.equal(entries,2);
});
