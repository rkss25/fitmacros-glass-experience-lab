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
 must('src/ui/NativePeriodTabs.ios.tsx',/mode="period" height=\{44\}/,
  'iOS period navigation must preserve the 44pt glass control');
 must('app/metric.tsx',/<NativePeriodTabs items=\{horizons\}/,
  'metric iOS selector must retain the approved period owner');
 must('app/metric.tsx',/fontWeight:selected\?'600':'500',color:colors\.ink/,
  'non-iOS period selected label must remain neutral');
 must('app/metric.tsx',/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/,
  'non-iOS compact period hit geometry must remain intact');
 must('app\/(main)\/_layout.ios.tsx',/return <Slot\/>/,
  'iOS main routes must remain mounted through Slot');
 mustNot('app\/(main)\/_layout.ios.tsx',/<NativeTabs|BottomAccessory|NativeTabs.Trigger/,
  'rejected native tab/accessory structure must not reappear');
 must('src/ui/Shell.tsx',/const visible=nav.some/,
  'iOS persistent bottom navigation must be present for main routes');
 must('src/ui/Shell.tsx',/<NativeGlassTabs mode="bottom" height=\{62\}/,
  'iOS navigation must use the corrected shared glass selection owner');
 must('src/ui/Shell.tsx',/<LiquidPlusAction testID="today-log-food"/,
  'Plus must remain separate and adjacent to the capsule');
 must('src/ui/Shell.tsx',/height:65/,
  'approved bottom capsule must remain 65pt');
 must('src/ui/Shell.tsx',/gap:9/,
  'approved Plus gap must remain 9pt');
 must('src/ui/Shell.tsx',/left:12,right:12/,
  'approved horizontal nav gutters must remain 12pt');
 must('src/ui/NativeGlassTabs.ios.tsx',/nativeMaterial="clear"/,
  'iOS selector must use actual native GlassView material');
 mustNot('src/ui/NativeGlassTabs.ios.tsx',/lensScaleX|lensScaleY|scaleX|scaleY/,
  'iOS glass selector must not reintroduce synthetic lens stretching');
 must('src/ui/GlassSurface.tsx',/nativeGrowth:true/,
  'native glass action feedback must retain subtle growth');
 must('src/ui/LiquidPlusAction.ios.tsx',/outputRange:\[1,1\.04\]/,
  'native Plus growth must stay small while using system glass');
 mustNot('app/pages.tsx',/native-glass-pilot|native-tabs-pilot/,
  'retired native experiments must not remain in Pages');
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
  'non-iOS existing bottom assembly must remain its approved size');
 must('src/ui/WidgetManager.tsx',/borderRadius:12,backgroundColor:fill/,
  'moving-row feedback must stay independently rounded');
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
 mustNot('app/(main)/simulator.tsx',/Share Outlook|Share\.share\(/,
  'retired Simulator text sharing or divergent label reintroduced');
 return errors;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const issues=verifyUiParity();
 if(issues.length){console.error('FAIL UI parity contract:\n'+issues.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS bounded UI parity invariants. Browser/native/user visual acceptance: NOT TESTED by this script.');
}
