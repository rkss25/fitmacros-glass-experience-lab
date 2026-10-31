import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');

test('native Plus stays beside main capsule, preserving genuine glass hold semantics',()=>{
 const shell=src('src/ui/Shell.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const fallback=src('src/ui/LiquidPlusAction.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(shell,/gap:9/);
 assert.match(plus,/<GlassView glassEffectStyle="regular" isInteractive=\{!disabled\}/);
 assert.match(plus,/outputRange:\[1,1\.04\]/);
 assert.match(plus,/onLongPress=\{\(\)=>\{consumedHold.current=true;\}\}/);
 assert.match(plus,/if\(!consumedHold.current\)runAction\(onPress\)/);
 assert.doesNotMatch(plus,/Gesture\.Pan|react-native-reanimated/);
 assert.match(fallback,/LiquidAccentAction as LiquidPlusAction/);
 assert.match(modal,/<LiquidAccentAction/);
});
test('native bottom and period selections reuse one unstretched real glass owner',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 const shell=src('src/ui/Shell.tsx');
 const material=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(tabs,/return <Slot\/>/);
 assert.match(shell,/<NativeGlassTabs mode="bottom"/);
 assert.match(period,/<NativeGlassTabs testID=\{testID\} mode="period" height=\{44\}/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(shell,/const visible=nav.some/);
 assert.match(material,/SlidingSelectionFill moving=\{moving\|\|pressing\}/);
 assert.doesNotMatch(material,/lensScaleX|lensScaleY/);
 assert.match(metric,/transform:\[\{translateX:slide\.interpolate/);
});
