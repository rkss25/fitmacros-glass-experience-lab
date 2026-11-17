import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {headerRegistrationKey} from '../../src/ui/headerRegistration';

const actions=[
 {label:'Go to Date',systemImage:'calendar',onPress:()=>{}},
 {label:'Clear Day',destructive:true,onPress:()=>{}}
];
test('scroll-only inline callback updates preserve one header registration',()=>{
 const newActions=actions.map(action=>({...action,onPress:()=>{}}));
 assert.equal(headerRegistrationKey('Daily nutrition',actions),
  headerRegistrationKey('Daily nutrition',newActions));
});
test('a changed day share payload re-registers the native menu',()=>{
 assert.notEqual(headerRegistrationKey('Monday nutrition',actions),
  headerRegistrationKey('Tuesday nutrition',actions));
});
test('changed menu labels, destructive role and symbol re-register',()=>{
 const original=headerRegistrationKey('Daily nutrition',actions);
 assert.notEqual(original,headerRegistrationKey('Daily nutrition',
  [{...actions[0]!,label:'Jump to Date'},actions[1]!]));
 assert.notEqual(original,headerRegistrationKey('Daily nutrition',
  [actions[0]!,{...actions[1]!,destructive:false}]));
 assert.notEqual(original,headerRegistrationKey('Daily nutrition',
  [{...actions[0]!,systemImage:'trash'},actions[1]!]));
});
test('changing the native Lucide image asset re-registers a SwiftUI menu',()=>{
 const original=headerRegistrationKey(undefined,actions);
 assert.notEqual(original,headerRegistrationKey(undefined,
  [{...actions[0]!,nativeAssetName:'FMMenuCalendarDays'},actions[1]!]));
});
test('added or removed menu items re-register',()=>{
 assert.notEqual(headerRegistrationKey(undefined,actions),
  headerRegistrationKey(undefined,[actions[0]!]));
});
test('native header registration has stable effect dependencies and live action forwarding',()=>{
 const source=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(source,/const latestHeader=useRef<HeaderConfig>\(\{\}\)/);
 assert.match(source,/const registrationKey=headerRegistrationKey\(shareText,menuActions\)/);
 assert.match(source,/menuActions:snapshot\.menuActions\?\.map\(\(action,index\)=>\(\{/);
 assert.match(source,/onPress:\(\)=>latestHeader\.current\.menuActions\?\.\[index\]\?\.onPress\(\)/);
 assert.match(source,/\[registerHeader,route,registrationKey\]/);
 assert.doesNotMatch(source,/\[registerHeader,route,onEdit,onClose,contextAction,shareText,menuActions\]/);
});
