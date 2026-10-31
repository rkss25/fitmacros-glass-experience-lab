import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');

test('native Plus remains separate with a small native-glass interaction and no held dispatch',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const fallback=src('src/ui/LiquidPlusAction.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(tabs,/<NativeTabs.BottomAccessory>/);
 assert.match(tabs,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.match(src('src/ui/NativeLiquidButton.ios.tsx'),/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(plus,/onLongPress=\{\(\)=>\{consumedHold.current=true;\}\}/);
 assert.match(plus,/if\(!consumedHold.current\)runAction\(onPress\)/);
 assert.doesNotMatch(plus,/Gesture\.Pan|react-native-reanimated/);
 assert.match(fallback,/LiquidAccentAction as LiquidPlusAction/);
 assert.match(modal,/<LiquidAccentAction/);
});
test('native bottom and period selections use system owners without manual lenses',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(tabs,/<NativeTabs.Trigger name="today">/);
 assert.match(tabs,/<NativeTabs.Trigger name="simulator">/);
 assert.doesNotMatch(tabs,/SlidingSelectionFill|withSpring|Gesture\.Pan/);
 assert.match(period,/community\/segmented-control/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(metric,/transform:\[\{translateX:slide\.interpolate/);
});
