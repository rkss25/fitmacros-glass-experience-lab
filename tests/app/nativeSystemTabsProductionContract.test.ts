import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const src=(p:string)=>readFileSync(p,'utf8');

test('real iOS home destinations use system-native tabs, not a custom lens',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 assert.match(layout,/import \{NativeTabs\} from 'expo-router\/native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors.accent\} minimizeBehavior="never">/);
 for(const key of ['today','insights','library','simulator'])
  assert.match(layout,new RegExp('<NativeTabs\\.Trigger name="'+key+'">'));
 assert.equal((layout.match(/<NativeTabs\.Trigger name=/g)||[]).length,5); // Four routes + nonselectable Plus.
 assert.doesNotMatch(layout,/SlidingSelectionFill|NativeScrubTabs|withSpring|Gesture\.Pan|<GlassView/);
 assert.match(src('src/ui/Shell.tsx'),/const visible=Platform.OS!=='ios'&&nav.some/);
});
test('native prominent Plus is a non-navigating action without the old accessory bar',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 assert.doesNotMatch(layout,/<NativeTabs.BottomAccessory>/);
 assert.match(layout,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.match(layout,/if\(event.data.isPrevented\)logging.open\(\)/);
 assert.match(layout,/if\(event.data.isPrevented\)logging.open\(\)/);
 assert.match(layout,/if\(event.data.isPrevented\)logging.open\(\)/);
 assert.doesNotMatch(layout,/role="search"/);
 assert.match(src('app/(main)/log-food-action.tsx'),/return <Redirect href="\/today"\/>/);
 assert.match(layout,/prominent disabled/);
});
test('period tabs use system segmented control and retain neutral semantic selections',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const detail=src('app/metric.tsx');
 assert.match(native,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(native,/selectedIndex=\{selectedIndex\}/);
 assert.match(native,/onChange=\{event=>\{/);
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
 assert.equal(JSON.parse(src('package.json')).dependencies['@expo/ui'],'~58.0.25');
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
 assert.match(glass,/nativeGrowth:!canNativeGlass\|\|reducedTransparency/);
 assert.match(glass,/outputRange:\[1,1\.03\]/);
 assert.doesNotMatch(plus,/smallNativeGrowth/);
 assert.match(src('src/ui/NativeLiquidButton.ios.tsx'),/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(src('src/ui/LiquidPlusAction.tsx'),/LiquidAccentAction as LiquidPlusAction/);
});
