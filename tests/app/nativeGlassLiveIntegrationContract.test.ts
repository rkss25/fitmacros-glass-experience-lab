import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('one native-only scrub selector drives the actual bottom and metric tab navigation',()=>{
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 const fallback=src('src/ui/NativeScrubTabs.tsx');
 const shell=src('src/ui/Shell.tsx'),metric=src('app/metric.tsx');
 assert.match(shell,/Platform.OS==='ios'\?\s*<View[^>]*>[\s\S]*?<NativeScrubTabs mode="bottom"/);
 assert.match(metric,/Platform.OS==='ios'\?\s*<View[^>]*>[\s\S]*?<NativeScrubTabs mode="period"/);
 assert.match(shell,/bottom-active-indicator/);
 assert.match(shell,/<SlidingSelectionFill radius=\{29\} moving=\{sliding\}/);
 assert.match(metric,/<SlidingSelectionFill radius=\{22\} moving=\{indicatorMoving\}/);
 assert.match(native,/function NativeScrubTabs\(/);
 assert.match(native,/Gesture\.Pan\(\)/);
 assert.match(native,/\.activeOffsetX\(\[-6,6\]\)/);
 assert.match(native,/\.failOffsetY\(\[-20,20\]\)/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
 assert.match(native,/overshootClamping:true/);
 assert.match(native,/useSharedValue/);
 assert.match(native,/\.set\(/);
 assert.match(native,/\.get\(\)/);
 assert.doesNotMatch(native,/\b(?:x|cell|lastCommitted)\.value\b/);
 assert.match(native,/panActive\.set\(true\)/);
 assert.match(native,/didPan\.set\(true\)/);
 assert.match(native,/if\(didPan\.get\(\)\|\|panActive\.get\(\)\)return/);
 assert.match(native,/if\(success\|\|!activated\)return/);
 assert.match(native,/onPressIn=\{\(\)=>\{if\(!panActive\.get\(\)\)didPan\.set\(false\);setPressing\(true\);\}\}/);
 assert.doesNotMatch(native,/Date\.now\(\)|dragAt\.current|useRef\(/);
 assert.doesNotMatch(fallback,/react-native-gesture-handler|react-native-reanimated|expo-glass-effect/);
});

test('the native indicator rests flat and becomes glass only during motion',()=>{
 const selector=src('src/ui/NativeScrubTabs.ios.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(selector,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\} nativeMaterial=\{material\}/);
 assert.doesNotMatch(selector,/<GlassView/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true/);
 assert.match(glass,/return <FlatSelectionFill/);
 assert.doesNotMatch(glass,/return <GlassSurface \{\.\.\.props\} variant="tabHighlight"/);
 assert.doesNotMatch(selector,/tintColor=/);
 assert.match(glass,/if\(canNativeGlass&&!reduced\)\{/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true/);
 assert.doesNotMatch(selector,/glassOpacity/);
 assert.doesNotMatch(selector,/stretch\.set\(|scaleX:stretch/);
 assert.doesNotMatch(glass,/tintColor=\{isDark\?'#55555B':'#D1D4D8'\}/);
});

test('iOS gesture handler root is opt-in and non-iOS root JSX remains unchanged',()=>{
 const layout=src('app/_layout.tsx');
 assert.match(layout,/Platform.OS==='ios'\?\s*<GestureHandlerRootView style=\{\{flex:1\}\}>/);
 assert.match(layout,/:\s*<AppearanceProvider><Routes\/><\/AppearanceProvider>/);
});

test('long hold previews but never dispatches glass icon commands on release',()=>{
 const glass=src('src/ui/GlassSurface.tsx'),shell=src('src/ui/Shell.tsx');
 assert.match(glass,/const consumedHold=useRef\(false\)/);
 assert.match(glass,/const nativeLabel=Platform.OS==='ios'\?/);
 assert.match(glass,/!wide&&\(typeof controlWidth!=='number'\|\|controlWidth<=64\)/);
 assert.match(glass,/onLongPress=\{nativeLabel\?/);
 assert.match(glass,/onPress=\{\(\)=>\{if\(Platform\.OS==='ios'&&consumedHold\.current\)return;runAction\(onPress\);\}\}/);
 assert.match(shell,/consumedHeaderHold\.current===action/);
 assert.doesNotMatch(shell,/headerHoldLabel|compactAction|renderCompact/);
 assert.match(shell,/LiquidPlusAction testID="today-log-food"/);
 assert.doesNotMatch(shell,/plusHold&&<View pointerEvents="none"/);
});

test('native iOS uses faster command dispatch but other platforms retain their exact dwell',()=>{
 const matte=src('src/ui/useMattePress.ts');
 const glass=src('src/ui/usePressPop.ts');
 assert.match(matte,/Platform.OS==='ios'\?60:minimumMs/);
 assert.match(matte,/useMattePress\(minimumMs=150/);
 assert.match(glass,/reduced.current\|\|Platform.OS==='ios'\?0:/);
 assert.match(glass,/minimumMs=155/);
 assert.match(src('src/ui/Shell.tsx'),/duration:285/);
});

test('the native integration is limited to iOS and not a parallel app architecture',()=>{
 const shell=src('src/ui/Shell.tsx'),metric=src('app/metric.tsx');
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.doesNotMatch(native,/useRouter|useDemo|useLogging|Date\.now\(\)\s*\+\s*60000/);
 assert.match(shell,/router\.replace\(destination\.route\)/);
 assert.match(metric,/setPeriod\(name\);setViewAnchor\(anchor\);setSelectedIndex\(null\)/);
 assert.match(src('src/ui/NativeScrubTabs.tsx'),/return null/);
});
