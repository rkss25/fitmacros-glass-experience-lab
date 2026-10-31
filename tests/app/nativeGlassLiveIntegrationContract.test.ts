import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');
test('native bottom route ownership is exclusively Expo Router NativeTabs',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.doesNotMatch(tabs,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(tabs,/log-food-action|prominent disabled|plus-accent/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,4); // Four destinations + one non-selectable action.
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(tabs,/Gesture\.Pan|withSpring|<GlassView/);
});
test('iOS segmented period selection does not hand-animate a glass overlay',()=>{
 const metric=src('app/metric.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(period,/onChange=\{event=>\{/);
 assert.doesNotMatch(period,/withSpring|Gesture\.Pan|SlidingSelectionFill/);
});
test('Plus and header glass remain independent actions with native fallback',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(readFileSync('src/ui/NativeDetachedLogAction.ios.tsx','utf8'),/onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(plus,/onLongPress=\{\(\)=>\{consumedHold.current=true;\}\}/);
 assert.match(plus,/interactive=\{!disabled\}/);
 assert.match(shell,/consumedHeaderHold.current===action/);
 assert.match(src('src/ui/GlassSurface.tsx'),/useReduceTransparency/);
});
