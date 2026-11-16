import test from 'node:test';
import assert from 'node:assert/strict';
import {fixedModalCheckDisabled} from '../../src/ui/fixedModalCheck';
test('unchanged tracked edits cannot submit; valid creations may submit',()=>{
 assert.equal(fixedModalCheckDisabled(false,false),true);
 assert.equal(fixedModalCheckDisabled(false,true),false);
 assert.equal(fixedModalCheckDisabled(false,undefined),false);
 assert.equal(fixedModalCheckDisabled(true,true),true);
 assert.equal(fixedModalCheckDisabled(true,undefined),true);
});
