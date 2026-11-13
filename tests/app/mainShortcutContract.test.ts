import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('main tab geometry, order, neutral Plus and Outlook Lucide icon are preserved across platforms',()=>{
 const native=src('app/(main)/_layout.ios.tsx'),shell=src('src/ui/Shell.tsx');
 const slots=[...native.matchAll(/<NativeTabs.Trigger name="([^"]+)"/g)].map(match=>match[1]);
 assert.deepEqual(slots,['today','insights','log','library','outlook']);
 assert.match(native,/assets\/nav\/sliders-horizontal\.png/);
 assert.match(native,/<NativeTabs.Trigger.Label>Outlook<\/NativeTabs.Trigger.Label>/);
 assert.match(native,/tintColor=\{colors\.accent\}/);
 assert.match(shell,/route:'\/outlook' as const,label:'Outlook',Icon:SlidersHorizontal/);
 assert.match(shell,/if\(item.route==='\/log'\)\{logging.open\(\);return;\}/);
 assert.doesNotMatch(shell,/NativeDetachedLogAction|route:'\/more' as const/);
 for(const [suffix,size] of [['',24],['@2x',48],['@3x',72]] as const){
  const p='assets/nav/sliders-horizontal'+suffix+'.png';
  assert.ok(existsSync(p));
  const data=readFileSync(p);
  assert.equal(data.readUInt32BE(16),size);
  assert.equal(data.readUInt32BE(20),size);
 }
});
test('Logs header keeps four shortcuts with three ordered native menu actions',()=>{
 const logs=src('app/(main)/today.tsx'),shell=src('src/ui/Shell.tsx');
 assert.match(logs,/actions=\{\['share','notifications','settings','more'\]\}/);
 assert.match(logs,/label:'Go to Date',Icon:CalendarDays,systemImage:'calendar'/);
 assert.match(logs,/label:'Copy Day',Icon:Copy,systemImage:'doc.on.doc'/);
 assert.ok(logs.indexOf("label:'Go to Date'")<logs.indexOf("label:'Copy Day'"));
 assert.ok(logs.indexOf("label:'Copy Day'")<logs.indexOf("label:'Clear Day'"));
 assert.match(logs,/label:'Clear Day',Icon:Trash2,systemImage:'trash'/);
 assert.match(logs,/<CopyDaySheet/);
 assert.doesNotMatch(logs,/label:'Edit Widgets'/);
 assert.match(logs,/<WidgetManager kind="goals"/);
 assert.match(logs,/logs-clear-day-confirmation/);
 assert.match(shell,/headerPillWidth\(actions\.length\)/);
 assert.match(shell,/router\.push\('\/settings-hub'\)/);
 assert.match(shell,/action==='more'\|\|action==='create'/);
});
test('Insights Pen, Outlook Settings-2 and Library Create all route to the existing editors',()=>{
 const insights=src('app/(main)/insights.tsx');
 const sim=src('app/simulator.tsx');
 const lib=src('app/(main)/library.tsx');
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(insights,/actions=\{\['edit'\]\}/);
 assert.match(insights,/subtitle="Analytics"/);
 assert.doesNotMatch(insights,/<InsightsEdit|>Widgets<\/Text>/);
 assert.match(insights,/<WidgetManager kind="insights"/);
 assert.match(sim,/actions=\{\['configure'\]\}/);
 assert.match(sim,/subtitle="Scenarios & Projections"/);
 assert.match(sim,/onPress:\(\)=>setEditing\(true\)/);
 assert.match(sim,/<ScenarioEditor/);
 assert.match(lib,/actions=\{\['create'\]\}/);
 for(const label of ['New Food','New Recipe','New Meal'])assert.ok(lib.includes("label:'"+label+"'"));
 assert.match(lib,/setEditing\(\{kind\}\)/);
 assert.doesNotMatch(lib,/library-create-choices|creating&&/);
 assert.match(native,/item.id==='more'\|\|item.id==='create'/);
 assert.match(native,/systemImage=\{action.systemImage\}/);
});
test('Settings is the former More destination while older route URLs still resolve',()=>{
 const settings=src('app/settings-hub.tsx');
 const alias=src('app/more.tsx');
 const moreContent=src('src/ui/MoreSheetContent.tsx');
 assert.match(settings,/title="Settings"/);
 assert.match(settings,/MoreSheetContent onNavigate/);
 assert.match(alias,/Redirect href="\/settings-hub"/);
 assert.ok(!existsSync('app/(main)/more.tsx'));
 assert.match(moreContent,/title:'Profile'/);
 assert.match(moreContent,/title:'Goals'/);
 assert.match(moreContent,/title:'Appearance'/);
 assert.doesNotMatch(moreContent,/title:'Simulator'/);
});
