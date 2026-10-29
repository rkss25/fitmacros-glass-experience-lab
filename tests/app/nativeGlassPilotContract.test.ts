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

test('diagnostic pilot reuses the single canonical native selector for both geometries',()=>{
 const pilot=native();
 const canonical=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(pilot,/import \{NativeScrubTabs,type ScrubItem\} from '..\/NativeScrubTabs'/);
 assert.match(pilot,/<NativeScrubTabs items=\{navigation\}/);
 assert.match(pilot,/<NativeScrubTabs items=\{periods\}/);
 assert.doesNotMatch(pilot,/function ScrubSelector|Gesture\.Pan\(\)/);
 assert.match(canonical,/Gesture\.Pan\(\)/);
 assert.match(canonical,/useSharedValue/);
 assert.match(canonical,/scheduleOnRN\(choose,index\)/);
 assert.match(canonical,/material='regular'/);
 assert.match(canonical,/contrastBackdrop=false/);
});
test('the pilot compares Regular and Clear using the production material owner',()=>{
 const pilot=native(),selector=src('src/ui/NativeScrubTabs.ios.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(pilot,/const \[material,setMaterial\]=useState<PilotStyle>\('regular'\)/);
 assert.match(pilot,/material=\{material\} contrastBackdrop=\{contrast\}/);
 assert.match(selector,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\} nativeMaterial=\{material\}/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true/);
 assert.match(glass,/return <FlatSelectionFill/);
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
