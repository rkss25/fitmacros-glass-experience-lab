import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');
test('iOS route content stays in Slot and persistent capsule owns navigation',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.match(shell,/const visible=nav.some/);
 assert.match(shell,/<NativeGlassTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.doesNotMatch(layout,/<NativeTabs/);
});
test('iOS periods keep neutral 44pt design with native material',()=>{
 const metric=src('app/metric.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const native=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(period,/mode="period" height=\{44\}/);
 assert.match(native,/SlidingSelectionFill/);
 assert.doesNotMatch(native,/scaleX|scaleY|lensScale/);
});
test('Plus and header glass remain independent with native fallback',()=>{
 const shell=src('src/ui/Shell.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(plus,/onLongPress=\{\(\)=>\{consumedHold.current=true;\}\}/);
 assert.match(plus,/isInteractive=\{!disabled\}/);
 assert.match(shell,/consumedHeaderHold.current===action/);
 assert.match(src('src/ui/GlassSurface.tsx'),/useReduceTransparency/);
});
