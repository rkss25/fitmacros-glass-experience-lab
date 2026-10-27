import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(file:string)=>readFileSync(file,'utf8');
const native=()=>src('src/ui/native/NativeGlassPilot.ios.tsx');

test('gesture pilot is isolated and only linked inside the native iOS Pages section',()=>{
 const pages=src('app/pages.tsx');
 const route=src('app/native-glass-pilot.tsx');
 const layout=src('app/_layout.tsx');
 assert.match(pages,/Platform.OS==='ios'&&<SettingsCard title="Native iOS interaction pilot"/);
 assert.match(pages,/pages-native-glass-pilot/);
 assert.match(route,/Platform.OS==='ios'\?<NativeGlassPilot\/>:null/);
 assert.match(layout,/<Stack.Screen name="native-glass-pilot"/);
 const fallback=src('src/ui/native/NativeGlassPilot.tsx');
 assert.doesNotMatch(fallback,/react-native-gesture-handler|react-native-reanimated|expo-glass-effect/);
});

test('native-thread pilot selector has one drag engine for bottom navigation and period tabs',()=>{
 const s=native();
 assert.match(s,/function ScrubSelector\(/);
 assert.match(s,/<ScrubSelector items=\{navigation\}/);
 assert.match(s,/<ScrubSelector items=\{periods\}/);
 assert.match(s,/Gesture\.Pan\(\)/);
 assert.match(s,/\.activeOffsetX\(\[-7,7\]\)/);
 assert.match(s,/\.failOffsetY\(\[-22,22\]\)/);
 assert.match(s,/useSharedValue/);
 assert.match(s,/x\.set\(/);
 assert.match(s,/x\.get\(\)/);
 assert.doesNotMatch(s,/\b(?:x|cell|selectedValue|expansion)\.value\b/);
 assert.match(s,/const measure=\(measured:number\)=>/);
 assert.doesNotMatch(s,/useEffect\(\(\)=>\{\s*cell\.value=/);
 assert.match(s,/useAnimatedStyle/);
 assert.match(s,/scheduleOnRN\(finish,index\)/);
 assert.match(s,/\.onFinalize\(/);
 assert.match(s,/overshootClamping:true/);
 assert.match(s,/GestureHandlerRootView/);
 assert.doesNotMatch(s,/PanResponder/);
 assert.doesNotMatch(s,/useCallback\(/);
});

test('the native selector shows system glass only in motion, flat on rest',()=>{
 const s=native();
 assert.match(s,/inMotion&&nativeGlass&&!reducedTransparency&&!reducedMotion/);
 assert.match(s,/<GlassView glassEffectStyle=\{material\}/);
 assert.match(s,/<FlatSelectionFill radius=/);
 assert.match(s,/isInteractive=\{false\}/);
 assert.doesNotMatch(s,/opacity:\s*0/);
 assert.match(s,/material=P/); // material prop is required, never silently inferred from global UI.
});

test('native long hold reveals an action without dispatching on release',()=>{
 const s=native();
 assert.match(s,/delayLongPress=\{380\}/);
 assert.match(s,/ignoreTap\.current=true;expand\(true\)/);
 assert.match(s,/if\(!ignoreTap\.current\)onAction\(title\)/);
 assert.match(s,/onPressOut=\{\(\)=>expand\(false\)\}/);
 assert.match(s,/accessibilityHint=/);
});

test('the reference pilot remains available alongside the migrated iOS native selectors',()=>{
 const shell=src('src/ui/Shell.tsx');
 const metric=src('app/metric.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 const press=src('src/ui/usePressPop.ts');
 assert.match(shell,/duration:285/);
 assert.match(shell,/bottom-active-indicator/);
 assert.match(shell,/NativeScrubTabs mode="bottom"/);
 assert.match(metric,/NativeScrubTabs mode="period"/);
 assert.match(metric,/metric-period-tabs/);
 assert.match(metric,/SlidingSelectionFill/);
 assert.match(glass,/export function SlidingSelectionFill/);
 assert.match(glass,/export function GlassControl/);
 assert.match(press,/minimumMs=155/);
 assert.doesNotMatch(shell,/NativeGlassPilot|GestureDetector|GestureHandlerRootView/);
 assert.doesNotMatch(metric,/NativeGlassPilot|GestureDetector/);
});

test('Gesture Handler is pinned to Expo SDK 57 recommended native version',()=>{
 const pkg=JSON.parse(src('package.json')) as {dependencies:Record<string,string>};
 assert.equal(pkg.dependencies['react-native-gesture-handler'],'~2.32.0');
 assert.equal(pkg.dependencies['react-native-reanimated'],'4.5.1');
 assert.equal(pkg.dependencies['react-native-worklets'],'0.10.1');
});
