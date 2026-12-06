import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('retired iOS scrub selector is absent and native UIKit tabs are the sole owner',()=>{
 assert.ok(!existsSync('src/ui/NativeScrubTabs.ios.tsx'));
 assert.ok(!existsSync('src/ui/NativeScrubTabs.tsx'));
 const tabs=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(tabs,/import \{NativeTabs\} from 'expo-router\/native-tabs'/);
 assert.doesNotMatch(tabs,/NativeScrubTabs|Gesture\.Pan|SlidingSelectionFill/);
 assert.doesNotMatch(shell,/NativeScrubTabs|awaitingRoute|nativeBottom/);
});

test('native segmented control has a lint-safe official default import alias',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const fallback=src('src/ui/NativePeriodTabs.tsx');
 assert.match(native,/import ExpoSegmentedControl from '@expo\/ui\/community\/segmented-control'/);
 assert.match(native,/<ExpoSegmentedControl testID=\{testID\}/);
 assert.doesNotMatch(native,/import SegmentedControl from/);
 assert.doesNotMatch(fallback,/import React from 'react'/);
});

test('native navigation retains four content tabs and the non-selecting Plus without duplicate Log Food',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/from 'expo-router\/native-tabs'/);
 assert.doesNotMatch(tabs,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(tabs,/log-food-action|prominent disabled|plus-accent/);
 assert.match(readFileSync('app/(main)/log/index.tsx','utf8'),/return null/);
 assert.match(readFileSync('app/log-entry.tsx','utf8'),/return null/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" disabled accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" renderingMode="template"\/>/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5); // Four content destinations and one non-selecting action.
});
