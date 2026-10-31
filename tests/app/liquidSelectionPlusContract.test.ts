import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');

test('native center Log is one real destination, not a disabled prominent tab',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const log=src('app/(main)/log.tsx');
 assert.match(tabs,/<NativeTabs.Trigger name="log">/);
 assert.match(tabs,/hidden=\{logging.isOpen\}/);
 assert.doesNotMatch(tabs,/prominent|BottomAccessory|FitmacrosBottomChrome/);
 assert.match(log,/logging.open\(\)/);
 assert.match(log,/router.replace\(returnRoute\)/);
});
test('system bottom and metric period selections retain native ownership',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(tabs,/<NativeTabs.Trigger name="today">/);
 assert.match(tabs,/<NativeTabs.Trigger name="more">/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.doesNotMatch(tabs,/SlidingSelectionFill|withSpring|Gesture\.Pan/);
 assert.match(period,/community\/segmented-control/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
});
