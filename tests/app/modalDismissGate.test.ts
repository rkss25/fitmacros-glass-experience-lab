import test from 'node:test';
import assert from 'node:assert/strict';
import {createDismissGate} from '../../src/ui/modalDismissGate';

test('a floating sheet allows only one dismissal per visible opening',()=>{
 const gate=createDismissGate(true);
 const request=gate.begin();
 assert.equal(request,0);
 assert.equal(gate.begin(),null);
 assert.equal(gate.shouldComplete(request!),true);
});
test('an interrupted dismissal can be retried, never dispatched twice',()=>{
 const gate=createDismissGate(true);
 const first=gate.begin()!;
 gate.cancel(first);
 assert.equal(gate.shouldComplete(first),false);
 const second=gate.begin();
 assert.notEqual(second,first);
 assert.equal(gate.shouldComplete(first),false);
 assert.equal(gate.shouldComplete(second!),true);
});
test('an exit from an old opening cannot dismiss a reopened sheet',()=>{
 const gate=createDismissGate(true);
 const old=gate.begin()!;
 gate.sync(false);
 assert.equal(gate.shouldComplete(old),false);
 assert.equal(gate.begin(),null);
 gate.sync(true);
 assert.equal(gate.shouldComplete(old),false);
 const current=gate.begin();
 assert.notEqual(current,old);
 assert.equal(gate.shouldComplete(current!),true);
});
