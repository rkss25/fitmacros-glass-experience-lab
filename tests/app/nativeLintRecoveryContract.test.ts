import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('retired iOS scrub source no longer sets preview synchronously in a React effect',()=>{
 const s=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.doesNotMatch(s,/useEffect\(\(\)=>\{\s*if\(mode==='bottom'&&!moving&&!dragging&&previewIndex/);
 assert.match(s,/const safePreview=mode==='bottom'/);
 assert.doesNotMatch(s,/awaitingRoute\.current/);
 assert.match(s,/const awaitingRoute=useSharedValue<number\|null>\(null\)/);
 assert.match(s,/awaitingRoute\.set\(index\)/);
});

test('native segmented control has a lint-safe official default import alias',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const fallback=src('src/ui/NativePeriodTabs.tsx');
 assert.match(native,/import ExpoSegmentedControl from '@expo\/ui\/community\/segmented-control'/);
 assert.match(native,/<ExpoSegmentedControl testID=\{testID\}/);
 assert.doesNotMatch(native,/import SegmentedControl from/);
 assert.doesNotMatch(fallback,/import React from 'react'/);
});

test('lint hotfix leaves actual system tabs and Plus accessory intact',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/from 'expo-router\/native-tabs'/);
 assert.doesNotMatch(tabs,/<NativeTabs.BottomAccessory>/);
 assert.match(tabs,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.match(tabs,/if\(event.data.isPrevented\)logging.open\(\)/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5); // Four destinations + one non-selectable action.
});
