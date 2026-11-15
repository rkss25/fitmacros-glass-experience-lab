import assert from 'node:assert/strict';
import {test} from 'node:test';
import {isDesktopExperience} from '../../src/ui/platformLayout';
test('coach desktop shell is web-only',()=>{
 assert.equal(isDesktopExperience('web',1200),true);
 assert.equal(isDesktopExperience('web',700),false);
 assert.equal(isDesktopExperience('ios',1300),false);
 assert.equal(isDesktopExperience('android',1300),false);
});
