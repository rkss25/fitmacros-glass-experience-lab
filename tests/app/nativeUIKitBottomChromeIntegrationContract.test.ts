import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');

test('four native tabs plus a distinct neutral glass Log action',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.match(tabs,/hidden=\{logging.isOpen\}/);
 assert.match(tabs,/navBlue/);
 assert.doesNotMatch(tabs,/nativeChrome|FitmacrosBottomChrome|BottomAccessory|prominent/);
 assert.match(shell,/<NativeDetachedLogAction\//);
 assert.match(src('src/ui/NativeDetachedLogAction.ios.tsx'),/logging.open\(\)/);
 assert.match(src('src/ui/NativeDetachedLogAction.ios.tsx'),/onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(src('app/(main)/more.tsx'),/MoreSheetContent onNavigate/);
 assert.match(src('app/simulator.tsx'),/onBack/);
});
test('contextual header actions map to the existing real behavior',()=>{
 const shell=src('src/ui/Shell.tsx');
 const logs=src('app/(main)/today.tsx');
 const insights=src('app/(main)/insights.tsx');
 assert.match(shell,/Icon:Ellipsis/);
 assert.match(shell,/header-context-menu/);
 for(const label of ['Edit Widgets','Go to Date','Clear Day'])assert.ok(logs.includes("label:'"+label+"'"));
 assert.match(logs,/logs-clear-day-confirmation/);
 assert.match(logs,/deleteEntries\(entries.map\(entry=>entry.id\)\)/);
 assert.match(insights,/label:'Edit Widgets'/);
 assert.doesNotMatch(src('app/(main)/library.tsx'),/menuActions=/);
});
test('date indicator reuses neutral interactive glass without changing week gestures',()=>{
 const day=src('src/ui/DayCarousel.tsx');
 assert.match(day,/date-selection-fill" variant="tabHighlight"/);
 assert.match(day,/PanResponder.create/);
 assert.match(day,/Animated.spring\(highlight/);
});
test('the historical UIKit duplicate stays unmounted; detached SwiftUI Plus mounts',()=>{
 assert.ok(existsSync('modules/fitmacros-bottom-chrome/expo-module.config.json'));
 assert.match(src('src/ui/Shell.tsx'),/<NativeDetachedLogAction\//);
 assert.doesNotMatch(src('app/(main)/_layout.ios.tsx'),/hasNativeCompactBottomChrome/);
});
