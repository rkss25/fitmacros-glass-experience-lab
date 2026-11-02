import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');

test('five native tab positions including the neutral center Log action',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.match(tabs,/minimizeBehavior="never"/);
 assert.match(tabs,/colors\.accent/);
 assert.doesNotMatch(tabs,/nativeChrome|FitmacrosBottomChrome|BottomAccessory|prominent/);
 assert.doesNotMatch(shell,/NativeDetachedLogAction/);
 assert.match(src('app/(main)/log.tsx'),/logging.openAfterTabReturn\(\)/);
 assert.match(src('app/(main)/log.tsx'),/router.replace\(lastRoute\)/);
 assert.match(src('app/settings-hub.tsx'),/MoreSheetContent onNavigate/);
 assert.match(src('app/simulator.tsx'),/onBack/);
});
test('contextual header actions map to the existing real behavior',()=>{
 const shell=src('src/ui/Shell.tsx');
 const logs=src('app/(main)/today.tsx');
 const insights=src('app/(main)/insights.tsx');
 assert.match(shell,/Icon:Ellipsis/);
 assert.match(shell,/header-context-menu/);
 assert.match(shell,/<NativeHeaderMenu key=\{action\} items=\{menuItems\} trigger=\{action==='create'\?'create':'more'\}\/>/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/from '@expo\/ui\/community\/menu'/);
 for(const label of ['Go to Date','Clear Day'])assert.ok(logs.includes("label:'"+label+"'"));
 assert.match(logs,/logs-clear-day-confirmation/);
 assert.match(logs,/deleteEntries\(entries.map\(entry=>entry.id\)\)/);
 assert.match(insights,/actions=\{\['edit'\]\}/);
 assert.match(src('app/(main)/library.tsx'),/menuActions=/);
});
test('date indicator uses accent-blue Liquid Glass without changing week gestures',()=>{
 const day=src('src/ui/DayCarousel.tsx');
 assert.match(day,/date-selection-fill" variant="solidAccent"/);
 assert.match(day,/PanResponder.create/);
 assert.match(day,/Animated.spring\(highlight/);
});
test('the historical UIKit duplicate stays unmounted; Plus remains a native tab action',()=>{
 assert.ok(!existsSync('modules/fitmacros-bottom-chrome/expo-module.config.json'));
 assert.doesNotMatch(src('src/ui/Shell.tsx'),/NativeDetachedLogAction/);
 assert.doesNotMatch(src('app/(main)/_layout.ios.tsx'),/hasNativeCompactBottomChrome/);
});
