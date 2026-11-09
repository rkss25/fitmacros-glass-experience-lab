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
 for(const phrase of ['Single current visual authority','Native iOS','Source Meals','Total','user visual acceptance']){
  if(!contract.includes(phrase))errors.push('UI contract missing: '+phrase);
 }
 const entry=src('AGENTS.md'),active=src('docs/ACTIVE_ENGINEERING_CONTRACT.md');
 if(!entry.includes('docs/SHARED_UI_EXPERIENCE_CONTRACT.md'))
  errors.push('AGENTS.md does not route agents to the current UI contract');
 if(!entry.includes('Normally discuss 1–3 UI issues'))
  errors.push('AGENTS.md does not require explicit approval before UI implementation');
 if(!src('docs/QUALITY_GATES.md').includes('Current Quality Gates'))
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
 if(!nativeTabSource.includes('tintColor={colors.accent}'))
  errors.push('native selected tabs must use shared blue accent');
 if((nativeTabSource.match(/<NativeTabs.Trigger name=/g)||[]).length!==5)
  errors.push('iOS must own exactly five system-native destinations');
 for(const name of ['today','insights','log','outlook','library'])
  if(!nativeTabSource.includes('<NativeTabs.Trigger name="'+name+'"'))
   errors.push('missing native tab '+name);
 if(/prominent|nativeChrome|BottomAccessory|FitmacrosBottomChrome/.test(nativeTabSource))
  errors.push('no custom tab bar, prominent action or separate accessory');
 mustNot('app/(main)/_layout.ios.tsx',/hidden=\{logging.isOpen\}/,
  'native tabs must not disappear when Log Food opens');
 must('app/(main)/log.tsx',/isFocused/,'Plus must wait for native tab focus');
 must('app/(main)/log.tsx',/router.replace\(lastRoute\)/,'Plus must restore previous destination');
 must('app/(main)/log.tsx',/logging.openAfterTabReturn\(\)/,
  'Plus must present Log Food after restoring the previous tab');
 must('app/settings-hub.tsx',/MoreSheetContent onNavigate/,'Settings must preserve the former More destinations');
 must('src/ui/Shell.tsx',/Icon:SlidersHorizontal/,'Outlook must use Lucide SlidersHorizontal');
 must('src/ui/Shell.tsx',/Icon:Ellipsis/,'header menu must use Lucide Ellipsis');
 must('src/ui/Shell.tsx',/const headerPillWidth=\(count:number\)=>count===1\?44/,
  'one-action header must be a 44pt glass circle');
 must('src/ui/Shell.tsx',/Animated.spring\(glassWidth,\{toValue:pillWidth/,
  'the same mounted header glass must morph fluidly');
 must('src/ui/Shell.tsx',/overshootClamping:false,useNativeDriver:false/,
  'header spring must retain an unclamped settling response');
 must('src/ui/Shell.tsx',/const buttons=allButtons.filter\(button=>actions.includes\(button.action\)\)/,
  'fallback header must use current-route action list during capsule transitions');
 mustNot('src/ui/Shell.tsx',/renderedActions|setRenderedActions|previousWidth/,
  'fallback header must not retain old route actions during capsule transitions');
 must('src/ui/Shell.tsx',/const PersistentHeaderActions=memo\(function PersistentHeaderActions/,
  'native header must not re-render on unrelated parent scroll state');
 must('src/ui/Shell.tsx',/publishHeaderPillBounds\(event.nativeEvent.layout.y,event.nativeEvent.layout.height\)/,
  'header capsule bounds must be measured at layout');
 must('src/ui/NativeMealActionMenu.ios.tsx',/longPress=\{shouldOpenOnLongPress\}/,
  'native meal actions must use the shared Menu and ContextMenu owner');
 must('src/ui/MealSection.tsx',/visible=\{Platform.OS!=='ios'&&\(menuOpen\|\|entryMenu!==null\)\}/,
  'iOS meal actions must not open a duplicate React Native popup');
 if((src('src/ui/NativeAdaptiveHeader.ios.tsx').match(/glassEffect\(/g)||[]).length!==1)
  errors.push('native header must expose exactly ONE glassEffect surface');
 must('src/ui/NativeAdaptiveHeader.ios.tsx',/glassEffect\(\{shape:'capsule',glass:\{variant:'regular',interactive:true\}\}\)/,
  'iOS header must use one interactive Liquid Glass parent capsule');
 must('src/ui/NativeAdaptiveHeader.ios.tsx',/frame\(\{width:capsuleWidth,height:SIZE\}\)/,
  'iOS header must resize a single capsule rather than merge glass buttons');
 must('src/ui/NativeAdaptiveHeader.ios.tsx',/buttonStyle\('plain'\)/,
  'iOS header actions must be plain targets inside the shared glass');
 mustNot('src/ui/NativeAdaptiveHeader.ios.tsx',/GlassEffectContainer|glassEffectId|buttonStyle\('glass'\)|buttonBorderShape/,
  'individual glass buttons and merging workarounds are rejected');
 must('src/ui/NativeValueMenu.ios.tsx',/menuStyle\('button'\),buttonStyle\('plain'\),menuIndicator\('hidden'\)/,
  'native destination picker must use shared field trigger with system menu');
 must('src/ui/Shell.tsx',/width:showNativeActionGlass\?209:glassWidth/,
  'native SwiftUI header host must not be animated by React Native');
 must('src/ui/Shell.tsx',/action==='more'\|\|action==='create'/,
  'iOS ellipsis must use native system Menu presentation');
 must('src/ui/NativeActionMenu.tsx',/from '@expo\/ui\/community\/menu'/,
  'all native action menus must share SDK58 SwiftUI presentation');
 must('src/ui/NativeActionMenu.tsx',/items.find\(item=>item.id===event.nativeEvent.event\)\?\.onPress\(\)/,
  'native menu actions must call the original callbacks exactly once');
 must('src/ui/Shell.tsx',/const menuOpen=!showNativeActionGlass&&/,
  'the RN popup must be used by all fallback platforms, including reduced-transparency iOS');
 mustNot('src/ui/Shell.tsx',/NativeDetachedLogAction/,'no detached Plus may mount');
 must('app/(main)/today.tsx',/label:'Copy Day',Icon:Copy,systemImage:'doc.on.doc'/,
  'Logs ellipsis must expose Copy Day as second option');
 must('app/(main)/today.tsx',/<CopyDaySheet /,'Copy Day modal must be available');
 must('src/ui/CopyDaySheet.tsx',/testID="copy-day-food-preview"/,
  'Copy Day must preview all original foods');
 must('src/domain/mealBulk.ts',/copyDayEntriesForDates/,
  'Copy Day must duplicate original meal snapshots');
  must('src/ui/MealChoiceField.tsx',/<NativeValueMenu<Meal>/,'shared meal field');
  mustNot('src/ui/MealChoiceField.tsx',/__all|All Meals/,'synthetic All Meals command is prohibited');
  mustNot('src/ui/CopyDaySheet.tsx',/allowAll|__all/,'Copy Day only shows populated meal categories');
  must('src/ui/NativeValueMenu.ios.tsx',/onIsOnChange/,'native compact system checks');
  must('src/ui/NativeValueMenu.ios.tsx',/<Toggle key=\{option.value\}/,
   'native Source Meals and Destination must retain genuine compact system Toggle rows');
  must('src/ui/NativeValueMenu.ios.tsx',/onIsOnChange=\{nextSelected=>onSelect\(option.value,nextSelected\)\}/,
   'native Toggle must forward its desired checked state rather than reverse stored state');
  mustNot('src/ui/NativeValueMenu.ios.tsx',/systemImage=\{selected.includes/,'no oversized check icon');
  must('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift',/datePickerStyle\(\.graphical\)/,'system native single picker');
  must('src/ui/MealDestinationSheet.tsx',/<MealChoiceField label="Destination"/,'shared destination field');
  must('src/ui/DateCalendar.ios.tsx',/SystemDatePicker/,'native iOS must use linked Expo UI graphical DatePicker');
  must('src/ui/DateCalendar.ios.tsx',/datePickerStyle\('graphical'\)/,'native system graphical picker missing');
  mustNot('src/ui/DateCalendar.ios.tsx',/<DateCalendarFallback/,'iOS must not render custom month and year chooser');
  must('src/ui/NativeValueMenu.ios.tsx',/frame\(\{width:controlWidth-34/,'native menu trigger label must have stable width');
 must('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift',/MultiDatePicker\("Destination dates"/,
  'Copy Day/Copy Meal must use native multi-date calendar when linked');
  must('src/ui/NativeValueMenu.ios.tsx',/chevron.up.chevron.down/,
   'native selection target must include up/down disclosure');
  must('src/ui/ModalPresentation.tsx',/const modalTop=fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/,
   'FixedModal must derive its start from measured header bounds and safe area');
  must('src/ui/ModalPresentation.tsx',/const headerPill=useHeaderPillBounds\(\)/,
   'FixedModal must subscribe to the canonical measured header layout');
  must('src/ui/ModalPresentation.tsx',/holdPreview=\{false\}/,
   'modal header buttons must not consume taps through long-press previews');

  must('src/ui/ModalPresentation.tsx',/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} holdPreview=\{false\}/,
   'FixedModal dismiss must keep the approved 44pt GlassControl, with long-press preview disabled');
  mustNot('src/ui/ModalPresentation.tsx',/<SystemGlassAction label=\{dismissLabel\}/,
   'FixedModal must not revert to the superseded intrinsic-size native Host action');
  must('app/food-log.tsx',/if\(!selected\|\|savePending\.current\)return/,
   'food editor must retain its pending-save tap deduplication');
  must('app/food-log.tsx',/await updateEntry\(entry\)/,
   'food editor save must await the durable ID-preserving upsert');
  must('app/food-log.tsx',/editing\?\.id\?\?stamp\.id,editing\?\.createdAt\?\?stamp\.createdAt/,
   'food editor must keep original entry ID and timestamp on edit');
  mustNot('app/food-log.tsx',/if\(editing\)updateEntry\(entry\);else addEntry\(entry\)/,
   'food editor must not restore the superseded split write path');

  must('src/ui/headerMaterialMath.ts',/Math.max\(safeTop\+8,headerPillTop-1\)/,
   'fixed sheet starts one point above header capsule without reaching the camera');
  must('src/ui/ModalPresentation.tsx',/sheetHeight=Math.max\(0,usable-modalTop\)/,
   'FixedModal must cover the mounted header from the calculated top');
  mustNot('src/ui/ModalPresentation.tsx',/setFixedModalHeaderHidden|chromeToken/,
   'FixedModal must not hide or disable the underlying header');
  mustNot('src/ui/Shell.tsx',/fixedModalHeaderHidden|useFixedModalHeaderHidden/,
   'persistent header must stay mounted and unhidden');
  must('src/ui/ModalPresentation.tsx',/paddingHorizontal:headerSideInset,justifyContent:'space-between'/,
   'FixedModal header action circles need mirrored safe spacing');
  must('src/ui/ModalPresentation.tsx',/modalHeaderVerticalPadding\(Platform\.OS==='ios',headerHeight,headerActionSize\)/,
   'fixed header must align its action row without changing modal height');
  must('src/ui/ModalPresentation.tsx',/headerHeight-headerVertical\.top-headerVertical\.bottom/,
   'fixed modal side clearance must use its visible vertical alignment');
  must('src/ui/ModalPresentation.tsx',/modalHeaderVerticalPadding\(Platform\.OS==='ios',calendarHeaderHeight,44,calendarHeaderTopPadding\)/,
   'calendar header must match fixed modal optical spacing');
  must('src/ui/ModalPresentation.tsx',/calendarHeaderHeight-calendarHeaderVertical\.top-calendarHeaderVertical\.bottom/,
   'floating side clearance must follow its actual padded header row');
  must('src/ui/ModalPresentation.tsx',/paddingTop:headerVertical\.top,paddingBottom:headerVertical\.bottom/,
   'fixed buttons must use the shared derived internal vertical padding');
  must('src/ui/ModalPresentation.tsx',/paddingTop:calendarHeaderVertical\.top,paddingBottom:calendarHeaderVertical\.bottom/,
   'floating buttons must use the shared derived internal vertical padding');
 must('src/ui/ModalPresentation.tsx',/<View testID="fixed-modal-header" style=\{\{/,
  'FixedModal header must expose stable action geometry');
 must('src/ui/ModalPresentation.tsx',/<Animated.Text \{\.\.\.pan.panHandlers\} accessibilityRole="header"/,
  'FixedModal center title alone must own drag dismissal');
 mustNot('src/ui/ModalPresentation.tsx',/<View[^\n>]*pan\.panHandlers[^\n>]*style=/,
  'FixedModal X and Check must not share a header-row drag responder');

  must('src/ui/ModalPresentation.tsx',/const calendarHeaderHeight=60;/,
   'floating calendar height must remain unchanged');
  must('src/ui/headerMaterialMath.ts',/FIXED_MODAL_HEADER_HEIGHT=68/,
   'fixed modal header height must remain unchanged');
  must('src/ui/ModalPresentation.tsx',/paddingHorizontal:calendarHeaderInset/,
   'floating calendar X and Check need mirrored safe spacing');
  must('src/ui/ModalPresentation.tsx',/modalShell/,
   'floating modal must request the native Apple corner role');
  must('src/ui/GlassSurface.tsx',/borderCurve:modalShell\?'continuous' as const:'circular' as const/,
   'only native iOS modal shells may use continuous corners');
  mustNot('src/ui/tokens.ts',/borderCurve:'continuous'/,
   'ordinary cards and wrappers must use circular corners');
  must('src/ui/tokens.ts',/canvas:'#F2F2F6',paper:'#FFFFFF'/,
   'light appearance must have porcelain canvas and clean white cards');
  must('src/ui/tokens.ts',/canvas:'#000000',paper:'#1C1C1D'/,
   'dark appearance must have true-black canvas and clearly separated charcoal cards');
  must('src/ui/tokens.ts',/accent:'#007AFF'/,
   'original light blue accent must remain unchanged');
  must('src/ui/tokens.ts',/accent:'#0A84FF'/,
   'original dark blue accent must remain unchanged');
  must('src/ui/ModalPresentation.tsx',/\.{3}\(Platform.OS==='ios'\?\{borderCurve:'continuous' as const\}:\{\}\)/,
   'FixedModal native shell retains Apple continuous corners');
  must('src/ui/ModalPresentation.tsx',/maxHeight:calendarMaxHeight/,
   'Go to Date must remain content-sized and non-scrollable');
  must('src/ui/ModalPresentation.tsx',/variant\?:'default'\|'calendar'/,
   'FloatingModal must reserve a content-sized calendar variant for Go to Date');
  must('src/ui/GoToDateSheet.tsx',/<FloatingModal variant="calendar" scrollContent=\{false\}/,
   'Go to Date alone must keep the large non-scrollable floating calendar');
  must('src/ui/ModalPresentation.tsx',/<View testID="go-to-date-calendar-content">\{children\}<\/View>/,
   'Go to Date must not wrap its calendar in a ScrollView');
  must('src/ui/ModalPresentation.tsx',/maxHeight:calendarMaxHeight/,
   'Go to Date floating height must follow its contents, not a viewport percentage');
  for(const file of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx'])
   must(file,/<FixedModal scrollToEndSignal=\{scrollRequest\} visible=\{visible\}/,
    'all Copy and Move operations must use the canonical FixedModal');
  must('src/ui/ModalPresentation.tsx',/onContentSizeChange=\{onFixedContentSizeChange\}/,
   'FixedModal must scroll expanded food details into view');
  must('src/ui/FormDropdowns.tsx',/<DateCalendar multiple=\{false\}/,
   'other form date pickers must use canonical calendar');
  must('src/ui/FormDropdowns.tsx',/<SelectionField label=\{label\}/,
   'ordinary selects must share the one card component');
 must('app/(main)/today.tsx',/label:'Clear Day'/,'Logs must expose Clear Day');
 must('app/(main)/today.tsx',/actions=\{\['share','notifications','settings','more'\]\}/,
  'Logs must retain four header shortcuts');
 mustNot('app/(main)/today.tsx',/label:'Edit Widgets'/,'Logs ellipsis must not contain Edit Widgets');
 must('app/(main)/library.tsx',/actions=\{\['create'\]\}/,
  'Library must expose its dedicated create-menu shortcut');
 must('app/(main)/library.tsx',/label:'New Food'/,
  'Library menu must create foods');
 must('app/(main)/library.tsx',/label:'New Recipe'/,
  'Library menu must create recipes');
 must('app/(main)/library.tsx',/label:'New Meal'/,
  'Library menu must create meals');
 must('app/simulator.tsx',/subtitle="Scenarios & Projections"/,
  'Outlook must restore its shared scrolling subtitle');
 must('app/simulator.tsx',/actions=\{\['configure'\]\}/,
  'Outlook must expose direct scenario configuration');
 must('app/(main)/insights.tsx',/subtitle="Analytics"/,
  'Insights must use Analytics on scroll');
 must('app/(main)/today.tsx',/logs-clear-day-confirmation/,'Clear Day needs confirmation');
 must('app/(main)/insights.tsx',/actions=\{\['edit'\]\}/,'Insights pen must open existing widget editing');
 must('src/ui/DayCarousel.tsx',/date-selection-fill" variant="solidAccent"/,
  'selected day must use blue-tinted native Liquid Glass');
 must('app/simulator.tsx',/exportSimulatorPdf/,'Simulator must remain accessible under More');
 for(const icon of ['notebook-pen','bar-chart-3','plus','sliders-horizontal','book-open']){
  if(!nativeTabSource.includes('assets/nav/'+icon+'.png'))
   errors.push('missing original navigation icon '+icon);
  for(const [suffix,expected] of [['',24],['@2x',48],['@3x',72]]){
   const path='assets/nav/'+icon+suffix+'.png';
   try{
    const image=readFileSync(path);
    if(image.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||
     image.readUInt32BE(16)!==expected||image.readUInt32BE(20)!==expected)
     errors.push(path+': native icon must use '+expected+'px source');
   }catch{errors.push(path+': native icon asset missing');}
  }
 }
 mustNot('app\/(main)\/_layout.ios.tsx',/SlidingSelectionFill|Gesture\.Pan|withSpring|withTiming|<GlassView/,
  'native tab optics must not be implemented by another moving overlay');
 must('src/ui/Shell.tsx',/const visible=Platform.OS!=='ios'&&nav.some/,
  'fallback bottom navigation must not render over native iOS tabs');
 must('src/ui/Shell.tsx',/color=\{!isAction&&active===item.route\?colors\.accent:colors\.ink\}/,
  'fallback selected tab icon must use blue accent while Plus stays neutral');
 must('src/ui/Shell.tsx',/color:active===item.route\?colors\.accent:colors\.ink/,
  'fallback selected tab label must use blue accent');
 must('src/ui/SharedList.tsx',/export function ListRow/,'Library and Settings must use shared row design');
 must('src/ui/SharedList.tsx',/return <MatteAction grouped label=\{label\}/,
  'grouped list rows must remain rectangular');
 must('src/ui/SharedList.tsx',/borderTopWidth:index===0\?0:1/,
  'grouped list rows need straight dividers');
 must('src/ui/SettingsPage.tsx',/return <ListRow/,
  'Settings must use the same row as Library');
 must('src/ui/MoreSheetContent.tsx',/<ListSection/,
  'More group must share the section wrapper');
 must('app/pages.tsx',/<ListSection/,
  'Settings Pages must use the grouped section wrapper');
 must('src/ui/MatteAction.tsx',/backgroundColor:pressed,opacity:tone/,
  'grouped row pressed feedback must be a stable-base opacity plane');
 must('src/ui/useMattePress.ts',/return \{color,tone,trigger,release,cancel,runAction\}/,
  'matte feedback must expose the same animation owner to grouped rows');
 for(const path of ['src/ui/FormDropdowns.tsx','src/ui/MealChoiceField.tsx',
  'src/ui/MealSection.tsx','src/ui/Shell.tsx']){
  must(path,/<GroupedMenu>/,'fallback menu options must use one clipped group');
 }
 must('src/ui/ModalPresentation.tsx',/paddingTop:contentInset,flexGrow:1/,
  'FixedModal content must extend through its full viewport');
 must('src/ui/GlassSurface.tsx',/nativeGrowth:!canNativeGlass\|\|reducedTransparency/,
  'native glass press effects must be owned by the real GlassView material');
  must('src/ui/GlassSurface.tsx',/minimumMs:glassActionFeedbackMs,nativeImmediate:canNativeGlass&&!reducedTransparency/,
   'standalone glass must retain observable press dwell');
 must('src/ui/GlassSurface.tsx',/<Pressable testID=\{testID\} accessibilityRole="button"/,
  'shared glass actions must keep their React Native Pressable geometry');
 mustNot('src/ui/GlassSurface.tsx',/<NativeLiquidButton|<Host|RNHostView/,
  'SwiftUI Host must not replace shared React Native button geometry');
 must('src/ui/ModalPresentation.tsx',/height:headerHeight,flexDirection:'row',alignItems:'center'/,
  'FixedModal must preserve vertically centered symmetric action row');
 must('src/ui/ModalPresentation.tsx',/headerActionSize=44;/,'all modal header actions must use compact 44pt geometry');
 must('src/ui/ModalPresentation.tsx',/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/,
  'FixedModal Check must retain centered symmetric platform-sized glass geometry');
 must('src/ui/ModalPresentation.tsx',/<GlassControl variant="solidAccent"/,
  'blue Check must use native-tinted interactive glass without the misaligned SwiftUI Host');

 must('app/(main)/_layout.ios.tsx',/<NativeTabs.Trigger name="log" accessibilityLabel="Log food"/,
  'native Plus must remain the fifth real NativeTabs action route');
 must('app/(main)/_layout.ios.tsx',/<NativeTabs.Trigger.Label hidden>Log Food<\/NativeTabs.Trigger.Label>/,
  'native Plus keeps its accessible label without a separate visible caption');
 mustNot('app/(main)/_layout.ios.tsx',/navBlue|prominent/,'native Plus must be neutral');
 must('src/ui/Shell.tsx',/if\(isAction\)\{logging.open\(\);return;\}/,'shared center Plus must open existing modal');
 must('src/ui/NativeLiquidButton.ios.tsx',/buttonStyle\(accent\?'glassProminent':'glass'\)/,
  'native SwiftUI button must own its system glass motion');
 mustNot('src/ui/NativeLiquidButton.ios.tsx',/Animated\.spring\(|smallNativeGrowth|withSpring\(/,
  'native SwiftUI button must not synthesize bounce');
 must('src/ui/Shell.tsx',/testID="header-fallback-material" pointerEvents="none"/,
  'fallback header must animate ONE complete glass capsule');
 must('src/ui/Shell.tsx',/height:HEADER_ACTION_PILL_HEIGHT,transform:\[\{scale\}\]/,
  'fallback 1-4 action capsule must grow as a whole');
 must('src/ui/Shell.tsx',/interactive halo shine=\{shine\} testID="header-capsule-surface"/,
  'the entire capsule must own the shared bloom and halo');
 must('src/ui/Shell.tsx',/overflow:'visible'\}\]\}>/,
  'the complete capsule must grow without being clipped');
 must('src/ui/Shell.tsx',/testID="header-fallback-hit-targets" pointerEvents="box-none"/,
  '44pt action hit targets must stay in a separate, stationary layer');
 must('src/ui/Shell.tsx',/buttons\.map\(renderHeaderGlyph\)/,
  'all action icons must animate together with the glass capsule');
 must('src/ui/Shell.tsx',/buttons\.map\(renderButton\)/,
  'each action must remain independently tappable inside the capsule');
 must('src/ui/Shell.tsx',/testID=\{'header-press-region-'\+action\}/,
  'header action glyphs must retain their observable test IDs');
 mustNot('src/ui/Shell.tsx',/activeHeaderAction|header-action-shine-|headerPressRegionSize|headerRegionScale/,
  'individual header action glows and bounded inner scaling must not return');
 must('src/ui/Shell.tsx',/runAction\(\(\)=>\{if\(latestHeaderPath\.current===pathname\)handle\(action\);\}\)/,
  'fallback header actions must wait for visible glass feedback');
  must('src/ui/Shell.tsx',/if\(action==='share'\)\{release\(\);handle\(action\);return;\}/,
   'share must preserve immediate browser user activation');
 must('src/ui/Shell.tsx',/minimumMs:glassActionFeedbackMs,nativeImmediate:showNativeActionGlass/,
  'header fallback must use shared glass dwell while supported iOS remains immediate');
 mustNot('src/ui/Shell.tsx',/<NativeHeaderMenu|import \{NativeHeaderMenu\}/,
  'fallback must not use the hybrid native menu');
 must('src/ui/Shell.tsx',/setMenuState\(current=>\(\{route:pathname,open:current\.route===pathname\?!current\.open:true\}\)\)/,
  'rapid fallback taps must toggle from the latest menu state');
 must('src/ui/Shell.tsx',/useEffect\(\(\)=>\{if\(!showNativeActionGlass\)cancelRef\.current\(\);\},\[pathname,showNativeActionGlass\]\)/,
  'route changes must restore pending header feedback');
 mustNot('src/ui/Shell.tsx',/consumedHeaderHold|onLongPress=\{Platform\.OS==='ios'/,
  'fallback must not consume a quick press through native-only long press');
 mustNot('src/ui/Shell.tsx',/headerGlyphScale/,
  'header glyph-only press animation must not return');
 mustNot('src/ui/Shell.tsx',/headerScaleX|headerScaleY|transform:showNativeActionGlass\?undefined:\[\{scaleX:/,
  'header glass must never be artificially stretched as press feedback');
 must('src/ui/Shell.tsx',/menuItems\.map\(\(action,index\)=><MatteAction grouped/,
  'fallback contextual menu rows must reuse one shared grouped matte press owner');
 must('src/ui/Shell.tsx',/if\(previousPillWidth.current===pillWidth\)return;/,
  'header must not flash the glyphs when width is unchanged');
 mustNot('src/ui/Shell.tsx',/if\(previousPillWidth.current===pillWidth\)\{actionOpacity.setValue\(\.65\)/,
  'header must not flash the glyphs when width is unchanged');
 must('src/ui/Shell.tsx',/if\(menuPressPending.current\)return;/,
  'rapid duplicate header menu commands must not toggle twice');
 must('src/ui/Shell.tsx',/GlassSurface radius=\{radii\.floating\} variant="popup"/,
  'fallback contextual menu must use the canonical popup radius');
 mustNot('app/pages.tsx',/native-glass-pilot|native-tabs-pilot/,
  'retired native experiments must not remain in Pages');
 must('src/ui/LoggingModal.tsx',/nativeSpeechDevice=Platform\.OS==='ios'\|\|Platform\.OS==='android'/,
  'Voice Log must route Android to native speech recognition');
 must('src/ui/NativeSpeech.android.ts',/ExpoSpeechRecognitionModule\.requestPermissionsAsync\(\)/,
  'Android speech must request microphone permission');
 must('src/ui/NativeSpeech.android.ts',/ExpoSpeechRecognitionModule\.getStateAsync\(\)/,
  'Android speech must verify the native recognizer is inactive before starting');
 must('src/ui/NativeSpeech.android.ts',/if\(wasStopping&&queued\.current\)/,
  'Android speech retry must wait for native session end');
 mustNot('src/ui/NativeSpeech.android.ts',/const unavailable=async|not implemented/i,
  'Android speech must not revert to an unavailable stub');
 must('app/pages.tsx',/route:'\/outlook'/,
  'Pages must include the Outlook tab destination');
 must('app/resources.tsx',/testID="help-open-library"/,
  'Help must link to existing Library');
 mustNot('app/resources.tsx',/More resources are coming to the Lab|clearly identified placeholder/,
  'Help must not revert to an empty placeholder');
 must('app/about.tsx',/not a production fitmacros account/i,
  'About must explain honest local demo boundaries');
 must('src/ui/WidgetManager.tsx',/style=\{\[style,\{overflow:'hidden',backgroundColor:fixedModalCardFill,/,
  'internal reorder row must remain rectangular; outer card owns rounding');
 must('src/ui/WidgetManager.tsx',/sharedListRowStyle\(index,'compact'\)/,
  'manager rows must reuse the canonical list density and straight dividers');
 mustNot('src/ui/WidgetManager.tsx',
  /style=\{\[style,\{borderRadius:\d+,overflow:'hidden',backgroundColor:fixedModalCardFill,/,
  'rounded per-row Widget Manager clips reintroduced');
 must('src/ui/WidgetManager.tsx',/borderRadius:12,backgroundColor:fill/,
  'moving-row feedback must retain rounded corners independently of dividers');
 must('src/ui/Shell.tsx',/testID="bottom-nav-grown-surface"/,
  'non-iOS capsule must retain its shared animation owner');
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
 mustNot('app/simulator.tsx',/Share Outlook|Share\.share\(/,
  'retired Simulator text sharing or divergent label reintroduced');
 return errors;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const issues=verifyUiParity();
 if(issues.length){console.error('FAIL UI parity contract:\n'+issues.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS bounded UI parity invariants. Browser/native/user visual acceptance: NOT TESTED by this script.');
}
