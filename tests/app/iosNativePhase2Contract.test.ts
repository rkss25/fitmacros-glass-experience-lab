import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native tab selection uses iOS and not a competing Pan recognizer',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/NativeTabs.Trigger name="today"/);
 assert.match(tabs,/NativeTabs.Trigger name="insights"/);
 assert.doesNotMatch(tabs,/Gesture.Pan|PanResponder|withSpring/);
});




