import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const src=(p:string)=>readFileSync(p,'utf8');

test('iOS preserves approved four-destination capsule and native GlassView material',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 const glass=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.doesNotMatch(layout,/<NativeTabs|NativeTabs\.BottomAccessory/);
 for(const icon of ['NotebookPen','BarChart3','BookOpen','FileSliders'])assert.ok(shell.includes(icon));
 assert.match(shell,/<NativeGlassTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/height:65/);assert.match(shell,/gap:9/);
 assert.match(glass,/<SlidingSelectionFill moving=\{moving\|\|pressing\} nativeMaterial="clear"/);
 assert.doesNotMatch(glass,/lensScaleX|lensScaleY|scaleX|scaleY/);
});
test('Plus remains independently placed beside navigation, not a fifth destination',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(shell,/onPress=\{\(\)=>logging.open\(\)\} size=\{62\}/);
 assert.match(shell,/gap:9/);assert.match(shell,/left:12,right:12/);
 assert.match(src('src/ui/LiquidPlusAction.ios.tsx'),/consumedHold.current=true/);
 assert.match(src('src/ui/LiquidPlusAction.ios.tsx'),/outputRange:\[1,1\.04\]/);
});
test('period tabs retain compact neutral presentation and controlled semantics',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const detail=src('app/metric.tsx');
 assert.match(native,/mode="period" height=\{44\}/);
 assert.match(native,/selectedIndex=\{selectedIndex\}/);
 assert.match(native,/onSelect=\{onSelect\}/);
 assert.match(detail,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(detail,/setPeriod\(name\);setViewAnchor\(anchor\);setSelectedIndex\(null\)/);
 assert.match(detail,/fontWeight:selected\?'600':'500',color:colors.ink/);
});
test('routes keep real application content on every platform',()=>{
 for(const key of ['today','insights','library','simulator']){
  assert.ok(existsSync('app/(main)/'+key+'.tsx'),key+' route absent');
  assert.ok(!existsSync('app/'+key+'.tsx'),key+' duplicate root route');
  assert.match(src('app/(main)/'+key+'.tsx'),/from '..\/..\/src\//);
 }
 assert.match(src('app/(main)/_layout.tsx'),/return <Slot\/>/);
 assert.match(src('app/_layout.tsx'),/<Stack.Screen name="\(main\)"/);
 assert.equal(JSON.parse(src('package.json')).dependencies['@expo/ui'],'~57.0.21');
});
test('obsolete pilot pages and links are completely gone',()=>{
 const pages=['app/native-glass-pilot.tsx','app/native-tabs-pilot/_layout.tsx',
 'app/native-tabs-pilot/index.tsx','app/native-tabs-pilot/insights.tsx',
 'app/native-tabs-pilot/library.tsx','app/native-tabs-pilot/simulator.tsx',
 'src/ui/native/NativeGlassPilot.ios.tsx','src/ui/native/NativeGlassPilot.tsx',
 'src/ui/native/NativeSystemTabsPilotScreen.tsx'];
 for(const p of pages)assert.ok(!existsSync(p),'obsolete page left: '+p);
 assert.doesNotMatch(src('app/pages.tsx'),/native-glass-pilot|native-tabs-pilot/);
 assert.doesNotMatch(src('app/_layout.tsx'),/native-glass-pilot/);
});
test('native glass uses small press growth, without changing web fallback material',()=>{
 const glass=src('src/ui/GlassSurface.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(glass,/nativeGrowth:true/);
 assert.match(glass,/outputRange:\[1,1\.03\]/);
 assert.match(plus,/transform:\[\{scale:smallNativeGrowth\}\]/);
 assert.match(plus,/<GlassView glassEffectStyle="regular" isInteractive=\{!disabled\}/);
 assert.match(src('src/ui/LiquidPlusAction.tsx'),/LiquidAccentAction as LiquidPlusAction/);
});
