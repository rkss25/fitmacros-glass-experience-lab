import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const src=(p:string)=>readFileSync(p,'utf8');

test('period tabs use system segmented control and retain neutral semantic selections',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const detail=src('app/metric.tsx');
 assert.match(native,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(native,/selectedIndex=\{selectedIndex\}/);
 assert.match(native,/onChange=\{event=>\{/);
 assert.match(detail,/<SegmentedTabs testID="metric-period-tabs"/);
 assert.match(detail,/setPeriod\(name\);setViewAnchor\(anchor\);setSelectedIndex\(null\)/);
 assert.match(src('src/ui/SegmentedTabs.tsx'),/fontWeight:index===selectedIndex\?'600':'500'/);
});
test('three native tabs keep Insights and Simulator together with legacy routes',()=>{
 for(const key of ['today','insights','library'])
  assert.match(src('app/(main)/'+key+'.tsx'),/from '..\/..\/src\//);
 assert.match(src('app/(main)/insights.tsx'),/<SegmentedTabs testID="insights-section-tabs"/);
 assert.match(src('app/metric.tsx'),/<SegmentedTabs testID="metric-period-tabs"/);
 assert.ok(!existsSync('src/ui/InsightsSectionTabs.tsx'));
 assert.match(src('src/ui/SegmentedTabs.tsx'),/from '.\/NativePeriodTabs'/);
 assert.match(src('src/ui/SegmentedTabs.tsx'),/SlidingSelectionFill/);
 assert.match(src('app/(main)/insights.tsx'),/SimulatorPanel ref/);
 assert.match(src('app/outlook.tsx'),/view:'simulator'/);
 assert.ok(!existsSync('app/(main)/outlook.tsx'));
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" selectedColor=\{nativeAccent\} renderingMode="template"\/>/);
 assert.doesNotMatch(tabs,/disableAutomaticSearchActivation|<Stack.SearchBar/);
 assert.match(src('app/(main)/log/index.tsx'),/from '..\/..\/..\/src\/ui\/LogFoodScreen'/);
 assert.match(src('app/log-entry.tsx'),/from '..\/src\/ui\/LogFoodScreen'/);
 assert.match(src('app/(main)/log/_layout.tsx'),/<Slot\/>/);
 assert.doesNotMatch(src('app/(main)/_layout.ios.tsx'),/name="outlook"/);
 assert.match(src('app/simulator.tsx'),/from '..\/src\//);
 assert.match(src('app/(main)/_layout.tsx'),/export \{default\} from '.\/_layout.ios'/);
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
test('native glass controls preserve icons and use one interactive material',()=>{
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(glass,/if\(canNativeGlass&&!reduced\)/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(glass,/\{native\?surface:/);
 assert.doesNotMatch(glass,/held\?null:children|grow\(true\)|consumedHold/);
 assert.match(src('src/ui/SystemGlassAction.tsx'),/<GlassControl/);
 assert.equal(existsSync('src/ui/NativeLiquidButton.ios.tsx'),false);
 assert.equal(existsSync('src/ui/NativeLiquidButton.tsx'),false);
 assert.equal(existsSync('src/ui/LiquidPlusAction.ios.tsx'),false);
});
