import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyUiParity} from '../scripts/verify-ui-parity-contract.mjs';

const file=(p)=>readFileSync(p,'utf8');
const withChange=(path,mutate)=>(name)=>{
 const text=file(name);
 return name===path?mutate(text):text;
};
const expectRejected=(label,path,mutate,reason)=>test(label,()=>{
 const baseline=file(path),altered=mutate(baseline);
 assert.notEqual(altered,baseline,'mutation must really change source');
 const issues=verifyUiParity(withChange(path,mutate));
 assert.ok(issues.some(x=>x.includes(reason)),issues.join('\n'));
});

test('canonical shared UI parity source contracts pass',()=>{
 assert.deepEqual(verifyUiParity(),[]);
});
expectRejected('cannot silently lose agent UI contract entry','AGENTS.md',
 text=>text.replace('docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/OBSOLETE_UI.md'),
 'AGENTS.md does not route agents');
expectRejected('cannot bypass explicit approval-first UI startup','AGENTS.md',
 text=>text.replace('first discuss **1–3 issues**','implement all requested styles immediately'),
 'explicit approval before UI implementation');
expectRejected('cannot omit cross-platform QA gate','docs/QUALITY_GATES.md',
 text=>text.replace('Required cross-platform UI parity gate','General quality suggestions'),
 'missing explicit cross-platform parity review');
expectRejected('cannot reinstate accent selected period text on native','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("color:mode==='bottom'&&active?colors.accent:colors.ink",
  "color:active?colors.accent:colors.ink"),'period selected label');
expectRejected('cannot round Widget Manager internal rows again','src/ui/WidgetManager.tsx',
 text=>text.replace("style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,",
  "style={[style,{borderRadius:12,overflow:'hidden',backgroundColor:fixedModalCardFill,"),
 'internal reorder row');
expectRejected('cannot square the Widget Manager feedback fill','src/ui/WidgetManager.tsx',
 text=>text.replace('borderRadius:12,backgroundColor:fill','borderRadius:0,backgroundColor:fill'),
 'moving-row feedback must retain rounded corners');
expectRejected('cannot shrink the native bottom nav again','src/ui/Shell.tsx',
 text=>text.replace("style={{flex:1,height:65,transform:Platform.OS==='ios'?undefined",
  "style={{flex:1,height:58,transform:Platform.OS==='ios'?undefined"),
 'native nav must retain its approved full-size capsule');
expectRejected('cannot move native nav upward again','src/ui/Shell.tsx',
 text=>text.replace('const nativeBottom=Math.max(insets.bottom-10,10)',
  'const nativeBottom=Math.max(insets.bottom-6,12)'),
 'native nav lower placement must not change side width');
expectRejected('cannot reintroduce the oval-stretched native lens','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace('const actualWidth=restWidth*lensScaleX.get()',
  'const actualWidth=restWidth'),
 'iOS lens must animate physical width instead of squashing rounded ends');
expectRejected('cannot sneak platform-only widget typography back','src/ui/MetricTile.tsx',
 text=>text.replace('fontSize:widgetText.supporting', "fontSize:Platform.OS==='ios'?12:10"),
 'platform-specific widget typography');
expectRejected('cannot orphan chart text role','src/ui/TrendChart.tsx',
 text=>text.replace('fontSize:chartText.xAxis','fontSize:11'),
 'TrendChart must use shared chart label typography');
expectRejected('cannot downgrade native PDF parity to text share','app/simulator.tsx',
 text=>text.replace('exportSimulatorPdf','Share Outlook'),
 'retired Simulator text sharing');

expectRejected('cannot shrink resting native selector','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace('const pillHeight=height-4', "const pillHeight=mode==='bottom'?42:height-4"),
 'bottom selector must rest at full proportional tab height');
expectRejected('cannot make quick taps tall like holds','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("const tall=mode==='bottom'&&(holding||dragging)&&!reduceMotion",
  "const tall=mode==='bottom'&&(holding||dragging||pressing)&&!reduceMotion"),
 'native taller lens must be hold/scrub only');
expectRejected('cannot restore rushed quick-tap glide','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("const WATER_SLIDE={damping:19,stiffness:155,mass:1,overshootClamping:false}",
  "const WATER_SLIDE={damping:25,stiffness:260,mass:1,overshootClamping:true}"),
 'native quick-tap motion must use watery spring');

expectRejected('cannot put refractive glass back over the icons','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("   {selection}\n   <View style={{flexDirection:'row',height:'100%'}}>",
  "   <View style={{flexDirection:'row',height:'100%'}}>{selection}"),
 'native glass lens must sit behind crisp, readable tab glyphs');
expectRejected('cannot navigate ahead of the iOS lens','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("if(done)scheduleOnRN(finishBottomSelection,index)",
  "if(done)scheduleOnRN(endMotion)"),
 'bottom navigation must commit after spring settles');
expectRejected('cannot teleport scrub on start','src/ui/NativeScrubTabs.ios.tsx',
 text=>text.replace("dragStartX.get()+event.translationX","event.x-cell.get()/2"),
 'scrub must not teleport to touch coordinate on activation');
