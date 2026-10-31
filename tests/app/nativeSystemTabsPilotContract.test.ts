import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('native system-tabs pilot uses Expo SDK 57 native tabs instead of hand-animated glass',()=>{
 const layout=read('app/native-tabs-pilot/_layout.tsx');
 assert.match(layout,/import \{NativeTabs\} from 'expo-router\/unstable-native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors.accent\} minimizeBehavior="never">/);
 assert.match(layout,/if\(Platform.OS!=='ios'\)return <Stack/);
 const routes=['index','insights','library','simulator'];
 for(const name of routes){
  assert.match(layout,new RegExp('<NativeTabs\\.Trigger name="'+name+'">'));
 }
 assert.equal((layout.match(/<NativeTabs\.Trigger name=/g)||[]).length,4);
 for(const label of ['Logs','Insights','Library','Simulator']){
  assert.ok(layout.includes('<NativeTabs.Trigger.Label>'+label+'</NativeTabs.Trigger.Label>'));
 }
 assert.doesNotMatch(layout,/GlassView|SlidingSelectionFill|useSharedValue|withSpring|withTiming|Gesture\.Pan|Animated\.View/);
 assert.doesNotMatch(layout,/role="search"|indicatorColor=|backgroundColor=/);
});
test('pilot is accessible but cannot alter the production bottom navigation or Plus',()=>{
 const pages=read('app/pages.tsx');
 const production=read('src/ui/Shell.tsx');
 assert.match(pages,/Platform.OS==='ios'&&<SettingsCard title="Native iOS interaction pilot">/);
 assert.match(pages,/testID="pages-native-tabs-pilot"/);
 assert.match(pages,/router.push\('\/native-tabs-pilot' as Href\)/);
 assert.match(production,/<NativeScrubTabs mode="bottom" height=\{62\} material="clear"/);
 assert.match(production,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(production,/const nativeBottom=Math.max\(insets.bottom-10,10\)/);
 assert.doesNotMatch(production,/NativeTabs|native-tabs-pilot/);
});
test('pilot routes render shared safe-area source and contain no domain writes',()=>{
 const view=read('src/ui/native/NativeSystemTabsPilotScreen.tsx');
 assert.match(view,/SafeAreaView edges=\{\['top'\]\}/);
 assert.match(view,/router.replace\('\/pages'\)/);
 assert.match(view,/native Liquid Glass refraction/);
 assert.match(view,/Matching\s*the current capsule-plus placement remains a separate integration gate/);
 assert.doesNotMatch(view,/useDemo|updateEntry|deleteEntry|addEntries|firebase|AsyncStorage/);
 for(const [name,label] of [['index','Logs'],['insights','Insights'],['library','Library'],['simulator','Simulator']]){
  const route=read('app/native-tabs-pilot/'+name+'.tsx');
  assert.match(route,new RegExp('<NativeSystemTabsPilotScreen tab="'+label+'"'));
  assert.doesNotMatch(route,/GlassView|withSpring|Gesture\.Pan/);
 }
});
