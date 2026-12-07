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
test('four native content tabs and prominent Plus keep Outlook dedicated and legacy Simulator links intact',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','library','outlook','log']);
 assert.match(tabs,/<NativeTabs.Trigger name="log" prominent disabled accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" renderingMode="template"\/>/);
 assert.doesNotMatch(tabs,/role="search"|role="prominent"|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
 assert.match(src('app/(main)/log/index.tsx'),/return null/);
 assert.match(src('src/ui/LoggingModal.tsx'),/testID="log-food-fixed-modal"/);
 assert.match(src('app/log-entry.tsx'),/return null/);
 assert.match(src('app/(main)/log/_layout.tsx'),/<Slot\/>/);
 assert.doesNotMatch(src('app/(main)/insights.tsx'),/<SimulatorPanel/);
 assert.match(src('app/(main)/outlook.tsx'),/<SimulatorPanel/);
 assert.match(src('app/simulator.tsx'),/\/outlook/);
 assert.ok(!existsSync('app/outlook.tsx'));
 assert.match(src('app/metric.tsx'),/<SegmentedTabs testID="metric-period-tabs"/);
 assert.match(src('src/ui/SegmentedTabs.tsx'),/NativePeriodTabs/);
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
