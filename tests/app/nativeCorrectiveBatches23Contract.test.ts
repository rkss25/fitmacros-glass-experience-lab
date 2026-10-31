import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(file:string)=>readFileSync(file,'utf8');

test('native iOS owns both approved optical transitions, not a custom spring lens',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/from 'expo-router\/unstable-native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors.accent\} minimizeBehavior="never">/);
 assert.match(layout,/<NativeTabs.BottomAccessory>/);
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.match(period,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(period,/<ExpoSegmentedControl testID=\{testID\}/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(layout,/Gesture\.Pan|NativeGlassTabs|withSpring|SlidingSelectionFill/);
 assert.doesNotMatch(period,/NativeGlassTabs|Gesture\.Pan|withSpring/);
});
test('all original Lucide identities are mounted as native template icons',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const icons=['notebook-pen','bar-chart-3','book-open','file-sliders'];
 for(const name of icons){
  assert.match(layout,new RegExp('assets\\/nav\\/'+name+'\\.png'));
  assert.match(layout,/renderingMode="template"/);
 }
 assert.doesNotMatch(layout,/<NativeTabs.Trigger.Icon sf=/);
});
test('native glass buttons own fluid deformation; no hand-spring on native path',()=>{
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const action=src('src/ui/NativeLiquidButton.ios.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.match(plus,/suppressLongPress onPress=\{onPress\}/);
 assert.match(action,/import \{Button,Host,RNHostView\} from '@expo\/ui\/swift-ui'/);
 assert.match(action,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(action,/onLongPressGesture\(\(\)=>\{/);
 assert.match(action,/accessibilityLabel\(label\)/);
 assert.doesNotMatch(action,/Animated|withSpring|scaleEffect|setTimeout/);
 assert.match(glass,/<NativeLiquidButton testID=\{testID\} label=\{label\}/);
 assert.match(glass,/transform:canNativeGlass&&!reducedTransparency\?undefined:/);
 assert.match(shell,/transform:showNativeActionGlass\?undefined:/);
});
test('web and Android preserve previous primitive and all four application routes',()=>{
 const fallback=src('app/(main)/_layout.tsx');
 const shell=src('src/ui/Shell.tsx');
 const plus=src('src/ui/LiquidPlusAction.tsx');
 const metric=src('app/metric.tsx');
 assert.match(fallback,/return <Slot\/>/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(plus,/LiquidAccentAction as LiquidPlusAction/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(metric,/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/);
});

test('native SwiftUI modifier owns hold gestures without JS timers or React refs',()=>{
 const native=src('src/ui/NativeLiquidButton.ios.tsx');
 assert.match(native,/const nativeHoldOnly=\(\)=>\{\};/);
 assert.match(native,/onLongPressGesture\(nativeHoldOnly,0\.32\)/);
 assert.doesNotMatch(native,/useRef|useCallback|Date\.now|setTimeout|Animated\.spring/);
});
