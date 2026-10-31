import {existsSync,readFileSync} from 'node:fs';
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
 must('src/ui/NativePeriodTabs.ios.tsx',/from '@expo\/ui\/community\/segmented-control'/,
  'iOS period navigation must use the system segmented control');
 must('app/metric.tsx',/<NativePeriodTabs items=\{horizons\}/,
  'metric iOS selector must be system-owned');
 must('app/metric.tsx',/fontWeight:selected\?'600':'500',color:colors\.ink/,
  'non-iOS period selected label must remain neutral');
 must('app/metric.tsx',/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/,
  'non-iOS compact period hit geometry must remain intact');
 must('app\/(main)\/_layout.ios.tsx',/from 'expo-router\/native-tabs'/,
  'iOS bottom navigation must retain SDK58 genuine Expo Router NativeTabs');
 mustNot('app\/(main)\/_layout.ios.tsx',/<NativeTabs.BottomAccessory|LogFoodAccessory|usePlacement\(/,
  'the extra UIKit bottom accessory glass row must be removed');
 const nativeTabSource=src('app/(main)/_layout.ios.tsx');
 if((nativeTabSource.match(/<NativeTabs.Trigger name=/g)||[]).length!==4)
  errors.push('iOS native tabs must own exactly four selectable routes');
 mustNot('app\/(main)\/_layout.ios.tsx',/prominent disabled|log-food-action|plus-accent|BottomAccessory|LogFoodAccessory|usePlacement\(/,
  'the old fifth tab, green raster artwork and second accessory row must not return');
 if(existsSync('app/(main)/log-food-action.tsx'))errors.push('obsolete fifth-tab route must be removed');
 for(const suffix of ['', '@2x','@3x']){
  if(existsSync('assets/nav/plus-accent'+suffix+'.png'))errors.push('obsolete green Plus raster still in repo: '+suffix);
 }
 must('app/(main)/_layout.ios.tsx',/hidden=\{nativeChrome\}/,
  'compact iPhone native tab bar should be hidden only when full UIKit chrome is linked');
 must('src/ui/NativeDetachedLogAction.ios.tsx',/requireOptionalNativeModule\('FitmacrosBottomChrome'\)/,
  'native module availability must gate hiding system NativeTabs');
 must('src/ui/NativeDetachedLogAction.ios.tsx',/<NativeBottomChrome style=\{\{width:'100%',height:112\}\}/,
  'compact iOS navigation must use native UIKit tab-and-button view');
 must('modules/fitmacros-bottom-chrome/ios/FitmacrosBottomChromeModule.swift',/UIButton.Configuration.prominentGlass\(\)/,
  'Plus must use Apple UIKit accent glass, not a tab bitmap');
 must('modules/fitmacros-bottom-chrome/ios/FitmacrosBottomChromeModule.swift',/private let tabBar = UITabBar\(\)/,
  'four items must render through genuine public UIKit tab bar');
 mustNot('modules/fitmacros-bottom-chrome/ios/FitmacrosBottomChromeModule.swift',/object_setClass|method_exchangeImplementations|swizzle/,
  'no private UIKit mutation or runtime swizzling');
  must('src/ui/Shell.tsx',/<PersistentBottomNav\/><NativeDetachedLogAction\/>/,
  'the independent native Plus must mount in the existing persistent chrome layer');
 must('src/ui/NativeDetachedLogAction.ios.tsx',/<LiquidPlusAction label="Log food" testID="today-log-food"/,
  'native Plus must be a standalone labeled action, not a tab');
 must('src/ui/NativeDetachedLogAction.ios.tsx',/onPress=\{\(\)=>logging.open\(\)\}/,
  'detached Plus must invoke the existing logging action once');
 must('src/ui/NativeDetachedLogAction.ios.tsx',/BUTTON_SIZE=64/,
  'detached Plus must use the approved 64pt native control');
 must('src/ui/NativeDetachedLogAction.tsx',/return null/,
  'web/PWA/Android must not render duplicate detached Plus');
 must('app\/(main)\/_layout.ios.tsx',/<NativeTabs.Trigger name="today">/,
  'Logs must remain a real native-tab destination');
 must('app\/(main)\/_layout.ios.tsx',/<NativeTabs.Trigger name="simulator">/,
  'Simulator must remain a real native-tab destination');
 must('app\/(main)\/_layout.ios.tsx',/src=\{require\("\.\.\/\.\.\/assets\/nav\/notebook-pen\.png"\)\}/,
  'native tab must preserve original notebook-pen Lucide image');
 must('app\/(main)\/_layout.ios.tsx',/src=\{require\("\.\.\/\.\.\/assets\/nav\/bar-chart-3\.png"\)\}/,
  'native tab must preserve original bar-chart-3 Lucide image');
 must('app\/(main)\/_layout.ios.tsx',/src=\{require\("\.\.\/\.\.\/assets\/nav\/book-open\.png"\)\}/,
  'native tab must preserve original book-open Lucide image');
 must('app\/(main)\/_layout.ios.tsx',/src=\{require\("\.\.\/\.\.\/assets\/nav\/file-sliders\.png"\)\}/,
  'native tab must preserve original file-sliders Lucide image');
 for(const icon of ['notebook-pen','bar-chart-3','book-open','file-sliders']){
  for(const [suffix,expected] of [['',24],['@2x',48],['@3x',72]]){
   const path='assets/nav/'+icon+suffix+'.png';
   try{
    const image=readFileSync(path);
    if(image.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||
     image.readUInt32BE(16)!==expected||image.readUInt32BE(20)!==expected)
     errors.push(path+': native tab icon must use '+expected+'px '+(suffix||'1x')+' source');
   }catch{errors.push(path+': native tab icon resolution asset missing');}
  }
 }
 mustNot('app\/(main)\/_layout.ios.tsx',/SlidingSelectionFill|Gesture\.Pan|withSpring|withTiming|<GlassView/,
  'native tab optics must not be implemented by another moving overlay');
 must('src/ui/Shell.tsx',/const visible=Platform.OS!=='ios'&&nav.some/,
  'legacy bottom navigation must not render over native iOS tabs');
 must('src/ui/GlassSurface.tsx',/nativeGrowth:!canNativeGlass\|\|reducedTransparency/,
  'native glass press effects must be owned by the real GlassView material');
 must('src/ui/GlassSurface.tsx',/<Pressable testID=\{testID\} accessibilityRole="button"/,
  'shared glass actions must keep their React Native Pressable geometry');
 mustNot('src/ui/GlassSurface.tsx',/<NativeLiquidButton|<Host|RNHostView/,
  'SwiftUI Host must not replace shared React Native button geometry');
 must('src/ui/ModalPresentation.tsx',/height:headerHeight,flexDirection:'row',alignItems:'center'/,
  'FixedModal must preserve vertically centered symmetric action row');
 must('src/ui/ModalPresentation.tsx',/headerActionSize=Platform.OS==='ios'\?52:44/,
  'iOS modal actions must use 52pt while web/PWA/Android stay at 44pt');
 must('src/ui/ModalPresentation.tsx',/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/,
  'FixedModal Check must retain centered symmetric platform-sized glass geometry');
 must('src/ui/ModalPresentation.tsx',/<GlassControl variant="solidAccent"/,
  'green Check must use native-tinted interactive glass without the misaligned SwiftUI Host');

 must('src/ui/LiquidPlusAction.ios.tsx',/<NativeLiquidButton testID=\{testID\}/,
  'native Plus must mount a real SwiftUI glass button');
 must('src/ui/NativeLiquidButton.ios.tsx',/buttonStyle\(accent\?'glassProminent':'glass'\)/,
  'native SwiftUI button must own its system glass motion');
 mustNot('src/ui/NativeLiquidButton.ios.tsx',/Animated\.spring|smallNativeGrowth|withSpring/,
  'native SwiftUI button must not synthesize bounce');
 must('src/ui/Shell.tsx',/transform:showNativeActionGlass\?undefined:/,
  'native shared header glass must not be manually scaled');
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
