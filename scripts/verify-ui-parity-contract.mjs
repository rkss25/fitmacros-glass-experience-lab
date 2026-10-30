import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

/** Bounded governance/source invariant audit.
 * These checks protect the presently approved roles, not a frozen screenshot or
 * an arbitrary ban on future expressly approved design changes.
 * Browser/native rendering and user visual acceptance are separate gates.
 */
export function verifyUiParity(read=(file)=>readFileSync(file,'utf8')){
 const errors=[];
 const src=(p)=>{try{return read(p)}catch(e){errors.push(p+': missing/unreadable ('+e.message+')');return ''}};
 const must=(p,pattern,why)=>{
  if(!pattern.test(src(p)))errors.push(p+': '+why);
 };
 const mustNot=(p,pattern,why)=>{
  if(pattern.test(src(p)))errors.push(p+': '+why);
 };
 const contract=src('docs/SHARED_UI_EXPERIENCE_CONTRACT.md');
 for(const phrase of ['Approval-first change control','Cross-platform parity is the default',
  'Semantic visual roles','Chart improvement decisions','Required pre-commit parity record']){
  if(!contract.includes(phrase))errors.push('UI contract missing: '+phrase);
 }
 const entry=src('AGENTS.md'),active=src('docs/ACTIVE_ENGINEERING_CONTRACT.md');
 if(!entry.includes('docs/SHARED_UI_EXPERIENCE_CONTRACT.md'))
  errors.push('AGENTS.md does not route agents to the current UI contract');
 if(!entry.includes('first discuss **1–3 issues**'))
  errors.push('AGENTS.md does not require explicit approval before UI implementation');
 if(!src('docs/QUALITY_GATES.md').includes('Required cross-platform UI parity gate'))
  errors.push('Quality gates missing explicit cross-platform parity review');
 if(!active.includes('SHARED_UI_EXPERIENCE_CONTRACT.md'))
  errors.push('Constitution missing current shared UI authority');
 if(active.includes('with a UI-thread opacity transition rather than a synthetic stretch'))
  errors.push('Constitution still activates superseded opacity-only selector motion');
 if(active.includes('native text Share')||active.includes('only shares a plain-text'))
  errors.push('Constitution still treats superseded Simulator text export as current');
 must('src/ui/NativeScrubTabs.ios.tsx',
  /fontWeight:active\?'600':'500',color:mode==='bottom'&&active\?colors\.accent:colors\.ink/,
  'period selected label must remain neutral; bottom active destination retains accent');
 must('app/metric.tsx',/fontWeight:selected\?'600':'500',color:colors\.ink/,
  'non-native period selected label must remain neutral');
 must('app/metric.tsx',/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/,
  'shared compact period surface/hit geometry changed without contract update');
 must('src/ui/NativeScrubTabs.ios.tsx',/const pillHeight=height-4/,
  'bottom selector must rest at full proportional tab height');
 must('src/ui/NativeScrubTabs.ios.tsx',/const tall=mode==='bottom'&&\(holding\|\|dragging\)&&!reduceMotion/,
  'native taller lens must be hold/scrub only, not quick tap');
 must('src/ui/NativeScrubTabs.ios.tsx',/const WATER_SLIDE=\{damping:19,stiffness:155,mass:1,overshootClamping:false\}/,
  'native quick-tap motion must use watery spring, not rushed timing');
 must('src/ui/NativeScrubTabs.ios.tsx',/onLongPress=\{mode==='bottom'\?\(\)=>\{/,
  'native selector must distinguish hold from tap');
 must('src/ui/NativeScrubTabs.ios.tsx',/if\(mode==='bottom'&&heldWithoutDrag.current&&!fromHeldRelease\)return/,
  'native long press must not commit twice');
 must('src/ui/NativeScrubTabs.ios.tsx',/transitionDuration=\{mode==='bottom'\?0\.28:0\.12\}/,
  'native bottom glass material transition must be smooth without changing period tabs');
 must('src/ui/GlassSurface.tsx',/\{!moving&&<FlatSelectionFill/,
  'native selector must retain flat resting fill');
 must('src/ui/WidgetManager.tsx',/style=\{\[style,\{overflow:'hidden',backgroundColor:fixedModalCardFill,/,
  'internal reorder row must remain rectangular; outer card owns rounding');
 must('src/ui/WidgetManager.tsx',/borderTopWidth:index>0\?1:0,borderTopColor:colors\.line/,
  'inner item dividers must be straight');
 mustNot('src/ui/WidgetManager.tsx',
  /style=\{\[style,\{borderRadius:\d+,overflow:'hidden',backgroundColor:fixedModalCardFill,/,
  'rounded per-row Widget Manager clips reintroduced');
 must('src/ui/WidgetManager.tsx',/borderRadius:12,backgroundColor:fill/,
  'moving-row feedback must retain rounded corners independently of dividers');
 must('src/ui/Shell.tsx',/style=\{\{flex:1,height:65,transform:Platform.OS==='ios'\?undefined/,
  'native nav must retain its approved full-size capsule');
 must('src/ui/Shell.tsx',/const nativeBottom=Math.max\(insets.bottom-10,10\)/,
  'native nav lower placement must not change side width');
 must('src/ui/Shell.tsx',/<NativeScrubTabs mode="bottom" height=\{62\} material="clear"/,
  'native tab selector must retain full-size geometry and clear glass');
 must('src/ui/NativeScrubTabs.ios.tsx',/const actualWidth=restWidth\*lensScaleX\.get\(\)/,
  'iOS lens must animate physical width instead of squashing rounded ends');
 must('src/ui/GlassSurface.tsx',/animationDuration:transitionDuration/,
  'native bottom glass transition must accept role-specific duration');
 must('src/ui/NativeScrubTabs.ios.tsx',/borderRadius:actualHeight\/2/,
  'iOS lens must keep circular pill end caps');
 must('src/ui/NativeScrubTabs.ios.tsx',/\{selection\}\s*<View style=\{\{flexDirection:'row',height:'100%'\}\}>/,
  'native glass lens must sit behind crisp, readable tab glyphs');
 mustNot('src/ui/NativeScrubTabs.ios.tsx',/\{mode==='bottom'&&selection\}/,
  'do not return the refractive lens above icons and labels');
 must('src/ui/NativeScrubTabs.ios.tsx',/useAnimatedReaction\(/,
  'active accent must track lens location instead of changing early');
 must('src/ui/NativeScrubTabs.ios.tsx',/awaitingRoute\.current!==selectedIndex\)return/,
  'navigation must wait for the lens without snapping to old route');
 must('src/ui/NativeScrubTabs.ios.tsx',/if\(done\)scheduleOnRN\(finishBottomSelection,index\)/,
  'bottom navigation must commit after spring settles');
 must('src/ui/NativeScrubTabs.ios.tsx',/dragStartX\.get\(\)\+event\.translationX/,
  'scrub must not teleport to touch coordinate on activation');
 must('src/ui/GlassSurface.tsx',/toValue:moving\?0\.14:1/,
  'native clear glass must crossfade the silver resting underlay');
 must('src/ui/GlassSurface.tsx',/opacity:baseOpacity/,
  'native clear glass underlay must remain mounted through transition');
 for(const [part,name] of [['widgetText','widget roles'],['chartText','chart text roles'],['widgetHeight','compact widget height roles']]){
  if(!new RegExp('export const '+part+'=\\{').test(src('src/ui/tokens.ts')))
   errors.push('src/ui/tokens.ts: missing '+name);
 }
 must('src/ui/MetricTile.tsx',/fontSize:widgetText\.supporting/,
  'MetricTile must use semantic compact widget typography');
 must('src/ui/TrendChart.tsx',/fontSize:chartText\.xAxis/,
  'TrendChart must use shared chart label typography');
 mustNot('src/ui/MetricTile.tsx',/fontSize:Platform\.OS/,
  'platform-specific widget typography drift reintroduced');
 mustNot('src/ui/TrendChart.tsx',/fontSize:Platform\.OS/,
  'platform-specific chart label typography drift reintroduced');
 must('app/metric.tsx',/formatSelectedMetricDate\(chosen\.start,period==='Yearly'\)/,
  'selected metric date is not shared across platforms');
 must('src/ui/simulatorPdfExport.ts',/const html=simulatorPrintHtml\(report\)/,
  'Simulator web and native must use one A4 report source');
 mustNot('app/simulator.tsx',/Share Outlook|Share\.share\(/,
  'retired Simulator text sharing or divergent label reintroduced');
 return errors;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const issues=verifyUiParity();
 if(issues.length){console.error('FAIL UI parity contract:\n'+issues.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS bounded UI parity invariants. Browser/native/user visual acceptance: NOT TESTED by this script.');
}
