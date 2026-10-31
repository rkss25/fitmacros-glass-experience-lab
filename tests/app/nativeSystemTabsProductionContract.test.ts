import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const src=(p:string)=>readFileSync(p,'utf8');

test('real iOS native tab bar contains four system-managed destinations',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 assert.match(layout,/import \{NativeTabs\} from 'expo-router\/native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{navBlue\} minimizeBehavior="never" hidden=\{logging.isOpen\}>/);
 for(const key of ['today','insights','library','more'])
  assert.match(layout,new RegExp('<NativeTabs\\.Trigger name="'+key+'">'));
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.doesNotMatch(layout,/SlidingSelectionFill|NativeScrubTabs|withSpring|Gesture\.Pan|<GlassView/);
 assert.match(src('src/ui/Shell.tsx'),/const visible=Platform.OS!=='ios'&&nav.some/);
});
test('Log Food and More are routed without a second native tab bar',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const log=src('src/ui/NativeDetachedLogAction.ios.tsx');
 const more=src('app/(main)/more.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.match(log,/onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(more,/MoreSheetContent onNavigate/);
 assert.match(shell,/<NativeDetachedLogAction\//);
 assert.ok(!existsSync('app/(main)/log-food-action.tsx'));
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
test('routes keep application content; Simulator lives under More as a detail route',()=>{
 for(const key of ['today','insights','library','more'])
  assert.match(src('app/(main)/'+key+'.tsx'),/from '..\/..\/src\//);
 assert.match(src('app/simulator.tsx'),/from '..\/src\//);
 assert.match(src('app/(main)/_layout.tsx'),/return <Slot\/>/);
 assert.match(src('app/_layout.tsx'),/<Stack.Screen name="simulator"/);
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
