/**
 * Source-only iOS Lab gates; this does not build, install or render an app.
 * Never use this check in place of pod install, xcodebuild or physical iPhone QA.
 */
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import ts from 'typescript';
import {duplicateImportBindings} from './sourceImportBindings.mjs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
// Perform a REAL TypeScript/TSX syntax parse before source-string invariants.
// A malformed unterminated comment in ModalPresentation previously swallowed
// the native FixedModal function while all string-only checks still passed.
let syntaxFileCount=0;
function verifySyntaxDirectory(directory){
 for(const entry of readdirSync(directory,{withFileTypes:true})){
  const path=join(directory,entry.name);
  if(entry.isDirectory()){verifySyntaxDirectory(path);continue;}
  if(!entry.isFile()||!(/\.tsx?$/.test(entry.name)))continue;
  const syntax=ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true,
   entry.name.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
  for(const issue of syntax.parseDiagnostics){
   const location=syntax.getLineAndCharacterOfPosition(issue.start??0);
   const details=ts.flattenDiagnosticMessageText(issue.messageText,' ');
   throw new Error('TypeScript syntax invalid at '+path+':' +(location.line+1)+':'+(location.character+1)+' '+details);
  }
  for(const duplicate of duplicateImportBindings(syntax)){
   const location=syntax.getLineAndCharacterOfPosition(duplicate.getStart(syntax));
   throw new Error('Duplicate import binding at '+path+':'+(location.line+1)+':'+
    (location.character+1)+' '+duplicate.text);
  }
  syntaxFileCount+=1;
 }
}
for(const dir of ['app','src','modules'])if(existsSync(dir))verifySyntaxDirectory(dir);
console.log('PASS TypeScript/TSX syntax and unique import bindings checked '+syntaxFileCount+' app/src/modules files');

const app=JSON.parse(read('app.json')).expo;
const pkg=JSON.parse(read('package.json'));
assert.deepEqual(app.platforms,['ios']);
assert.equal('web' in app,false);
assert.equal('android' in app,false);
assert.equal('build:web' in pkg.scripts,false);
for(const name of ['expo','expo-router','react-native','@expo/ui','expo-glass-effect'])
 assert.ok(pkg.dependencies[name],'Required native dependency '+name);
const modules=JSON.parse(read('modules/fitmacros-calendar/expo-module.config.json'));
assert.deepEqual(modules.platforms,['ios']);
assert.ok(modules.apple.modules.includes('FitmacrosCalendarModule'));
assert.ok(existsSync('modules/fitmacros-calendar/package.json'));
assert.ok(read('modules/fitmacros-calendar/ios/FitmacrosCalendar.podspec').includes("s.dependency 'ExpoModulesCore'"));
// Camera tab's movement is a real UIKit ExpoView in its OWN local pod.
const cameraModuleConfig=JSON.parse(read('modules/fitmacros-camera-selector/expo-module.config.json'));
const cameraSwift=read('modules/fitmacros-camera-selector/ios/FitmacrosCameraSelectorModule.swift');
assert.deepEqual(cameraModuleConfig.platforms,['ios']);
assert.ok(cameraModuleConfig.apple.modules.includes('FitmacrosCameraSelectorModule'));
assert.ok(existsSync('modules/fitmacros-camera-selector/package.json'));
assert.ok(read('modules/fitmacros-camera-selector/ios/FitmacrosCameraSelector.podspec').includes("s.dependency 'ExpoModulesCore'"));
assert.ok(cameraSwift.includes('Name("FitmacrosCameraSelector")')&&
 cameraSwift.includes('View(FitmacrosCameraSelectionFillView.self)')&&
 cameraSwift.includes('UIViewPropertyAnimator(')&&
 cameraSwift.includes('UISpringTimingParameters(')&&
 cameraSwift.includes('UIAccessibility.isReduceMotionEnabled')&&
 cameraSwift.includes('fill.layer.presentation()?.frame')&&
 cameraSwift.includes('isUserInteractionEnabled = false'),
 'Camera selected-pill motion must be native UIKit and stay non-interactive beneath the original buttons');
const calendar=read('src/ui/DateCalendar.ios.tsx');
assert.ok(calendar.includes("requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar')"));
assert.ok(!calendar.includes('DateCalendarFallback'),'No iOS fallback');
assert.ok(read('src/ui/DateCalendar.tsx').includes('./DateCalendar.ios'));
assert.ok(read('src/ui/DateOfBirthPicker.ios.tsx').includes("datePickerStyle('wheel')"));
const floating=read('src/ui/ModalPresentation.tsx');
const bottomGeometry=read('src/ui/safeAreaGeometry.ts');
assert.ok(bottomGeometry.includes('export function bottomFloatingModalInsets')&&
 bottomGeometry.includes('calendarFloatingEdgeInset=spacing.sm')&&
 floating.includes('const calendarWidth=calendarFloatingWidth(width)')&&
 floating.includes('bottomFloatingModalInsets(insets.bottom,calendarSideInset)')&&
 floating.includes('paddingBottom:calendarInsets.outer')&&floating.includes('paddingBottom:calendarInsets.inner,gap:10'),
 'Floating calendar and task dock use shared inset-aware bottom clearance');
const nativeFixed=floating.split('function NativeFixedModal(')[1]?.split('function LegacyFixedModal(')[0]??'';
assert.ok(floating.includes("Platform.OS==='ios'?<NativeFixedModal {...props}/>:<LegacyFixedModal {...props}/>"),'Exactly one active iOS fixed-modal presenter');
assert.ok(nativeFixed.includes('<BottomSheet isPresented={visible}')&&nativeFixed.includes('<RNHostView>'),'Native fixed task sheets must use SwiftUI BottomSheet and keep RN draft content');
assert.ok(nativeFixed.includes('interactiveDismissDisabled(hasChanges)'),'Dirty sheets block native interactive dismissal');
assert.ok(nativeFixed.includes('presentationDetents([{height:Math.round(sheetHeight)}])'),'Use SwiftUI native presentation detents for fixed-height sheets');
assert.ok(nativeFixed.includes('onIsPresentedChange=')&&nativeFixed.includes('onDismiss={onNativeDismiss}'),'Preserve separate source state and post-animation native dismissal completion');
assert.ok(floating.includes("from '@expo/ui/swift-ui'"),'Native sheet must use lower-level SwiftUI API, not the incompatible universal/community variant');
assert.ok(!nativeFixed.includes('enableDynamicSizing=')&&!nativeFixed.includes('enablePanDownToClose='),'No unsupported community BottomSheet props on universal sheet');
assert.ok(nativeFixed.includes('<FloatingModal embedded'),'Discard confirmation remains inside its fixed sheet');
assert.ok(!nativeFixed.includes('PanResponder.create'),'No competing JS drag owner in native fixed sheet');
const nativeFixedHeader=nativeFixed.slice(nativeFixed.indexOf('const nativeHeader='),nativeFixed.indexOf('return <Host style='));
assert.ok(!nativeFixedHeader.includes('backgroundColor:fixedModalFill')&&
 !nativeFixed.includes('ModalHeaderBlur')&&!nativeFixed.includes('ModalFooterBlur')&&
 !nativeFixed.includes('footerBlurStrength')&&
 nativeFixed.includes('<EdgeBlur edge="top" height={scrollChrome.fadeBottom}')&&
 nativeFixed.includes('glassHeight={headerHeight}')&&
 nativeFixed.includes('strength={scrollBlurStrength(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL)} fixedSheet')&&
 nativeFixed.includes('scrollHeaderGeometry(headerHeight,spacing.base)')&&
 nativeFixed.includes('key={scrollSession} ref={scrollRef}')&&
 nativeFixed.includes('setPresentation({visible,scrollSession:scrollSession+(visible?1:0)})')&&
 nativeFixed.includes('if(lastDismissedSession.current>=scrollSession)return;')&&
 nativeFixed.includes('setCompactTitle(false)')&&
 nativeFixed.includes("ignoreSafeArea({edges:'bottom',regions:'container'})")&&
 !nativeFixed.includes('EdgeBlur edge="bottom"'),
 'Native sheet: shared header content inset and 28pt fade, session scroll reset, one top glass, no bottom optical overlay');
assert.ok(nativeFixed.includes('fixedModalCheckDisabled(confirmDisabled,dirty)'),'Shared Check eligibility for all fixed sheets');
assert.ok(read('src/ui/fixedModalCheck.ts').includes('dirty===false'),'Unchanged edits must disable Check');
assert.ok(nativeFixed.includes('const sideInset=spacing.screen;'),'Fixed header controls align to screen inset');
assert.ok(floating.includes("!open&&Platform.OS!=='ios'?pan.panHandlers"),'Do not attach competing JS pan handlers to native floating popup');
const action=read('src/ui/SystemGlassAction.tsx');
assert.ok(action.includes('<GlassControl')&&!action.includes('NativeLiquidButton'),'Isolated camera/voice and Today/Check must share one native glass-control family');
assert.ok(read('src/ui/GlassSurface.tsx').includes('GlassView'),'Shared iOS action owner must use native GlassView');
const goToDate=read('src/ui/GoToDateSheet.tsx');
assert.ok(goToDate.includes('<GlassControl variant="solidAccent" label="Today"'));
assert.ok(!goToDate.includes('onConfirm='),'Go to Date must navigate immediately without a Check');
assert.ok(goToDate.includes('onSelect(day)')&&goToDate.includes('onChange={dates=>'),'Immediate day selection is shared');
assert.ok(goToDate.includes('focusRequest={todayFocus.revision?')&&
 calendar.includes('focusRequest={focusRequest}')&&
 read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift').includes('Prop("focusRequest")'),
 'Today explicitly focuses native calendar even if its selected day was already today');
const swiftCalendar=read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
assert.ok(swiftCalendar.includes('private struct CombinedMonthYearWheel')&&
 swiftCalendar.includes('func numberOfComponents(in pickerView: UIPickerView) -> Int { 2 }')&&
 swiftCalendar.includes('.frame(width: 270, height: 224)')&&
 swiftCalendar.includes('.frame(width: 292, height: 292)'),
 'One compact native two-column wheel inside unchanged 292pt slot; device visual verification pending');
assert.ok(!swiftCalendar.includes('FlatWheelColumn')&&!swiftCalendar.includes('.pickerStyle(.wheel)'),'Do not restore separate native wheel selectors or custom scrolling lists');
assert.ok(swiftCalendar.includes('Text(outside ? " " :'),'No surplus adjacent-month numbers');
assert.ok(swiftCalendar.includes('onMonthYearChooserChange')&&swiftCalendar.includes('onDatesChange'),'Calendar month/year wheel and date selection preserve their native events');
assert.ok(calendar.includes('const calendarHeight=350;')&&!calendar.includes('monthYearExpanded'),'Calendar modal height must never follow month/year state');
assert.ok(swiftCalendar.includes('.frame(height: 292, alignment: .top)')&&!swiftCalendar.includes('choosingMonth ? 356'),'Native wheel must fit existing day-calendar slot');
assert.ok(swiftCalendar.includes('Prop("accentHex")')&&!swiftCalendar.includes('UIColor.systemBlue'),'Native selected dates must use shared accent bridge');
assert.ok(!goToDate.includes('LayoutAnimation')&&!goToDate.includes('resizePickerShell'),'Go to Date must not animate outer modal dimensions');
const shell=read('src/ui/Shell.tsx');
assert.ok(!shell.includes("'notifications'"),'Notification bell removed from persistent header');
assert.ok(read('src/ui/MoreSheetContent.tsx').includes("route:'/notifications'"),'Notifications moved to Settings');
assert.ok(read('app/settings-hub.tsx').includes('<NativeGroupedList sections={moreNavigationSections.map'),'Settings uses canonical native grouped navigation');
assert.ok(read('app/notifications.tsx').includes('<NativeGroupedList sections={['),'Notifications also uses the canonical native grouped list');
assert.ok(!read('app/notifications.tsx').includes('<NotificationSettingsSheet'),'Retired Notifications sheet must not return');
const nativeHeader=read('src/ui/NativeAdaptiveHeader.ios.tsx');
assert.ok(nativeHeader.includes("const grouped=items.filter(item=>['share','settings','sort','plus'].includes(item.id))"),'Share and Settings remain in the shared native header group');
assert.ok(nativeHeader.includes("const isolated=items.filter(item=>!['share','settings','sort','plus'].includes(item.id))"),'Unrelated header controls remain isolated');
assert.ok(nativeHeader.includes('isolated.map('),'More remains isolated');
assert.ok(read('app/(main)/_layout.ios.tsx').includes('DynamicColorIOS'),'App blue tint native dynamic on iOS');
const nativeTabsSource=read('app/(main)/_layout.ios.tsx');
assert.ok(nativeTabsSource.includes('accentColorForAppearance(false)')&&nativeTabsSource.includes('accentColorForAppearance(true)'),'Native tabs must derive both accent themes from shared tokens');

assert.ok(!read('src/ui/DateOfBirthPicker.ios.tsx').includes("datePickerStyle('graphical')"));
for(const p of ['src/ui/GoToDateSheet.tsx','src/ui/FormDropdowns.tsx'])
 assert.ok(read(p).includes("from './DateCalendar'"),'General calendar consumer '+p);
for(const p of ['src/ui/CopyDaySheet.tsx','src/ui/MealDestinationSheet.tsx'])
 assert.ok(read(p).includes('<DateSelectionField '),'Shared date selection field '+p);
for(const p of ['src/ui/DateCalendarFallback.tsx','src/ui/MonthYearWheelPicker.tsx','src/ui/NativeDetachedLogAction.ios.tsx','src/ui/LiquidPlusAction.ios.tsx','src/ui/NativeLiquidButton.ios.tsx','src/ui/NativeLiquidButton.tsx','vercel.json','playwright.config.ts'])
 assert.equal(existsSync(p),false,'Retired non-iOS or conflicting source '+p);
const tabs=read('app/(main)/_layout.ios.tsx');
assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','outlook','library','log']);
assert.ok(tabs.includes('name="log" role="search" accessibilityLabel="Log Food"')&&
 !tabs.includes('listeners={{tabPress:()=>logging.open()}}'),'Native Search trial uses one route recovery path');
assert.ok(tabs.includes('<NativeTabs.Trigger.Icon sf="plus"/>'));
assert.doesNotMatch(tabs,/role="prominent"|prominent disabled|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
const logModal=read('src/ui/LoggingModal.tsx');
assert.ok(logModal.includes('router.replace(restoreMainRoute(lastMainRoute,diary.getSnapshot()))')&&logModal.includes('if(legacyPending.current){legacyPending.current=false;start();}'),'Search route recovers before opening');
const dockTransitionSource=read('src/ui/BottomTaskDockTransition.tsx');
const canonicalQuickSearch=read('src/ui/QuickSearch.tsx');
assert.ok(logModal.includes('testID="log-food-fixed-modal"')&&logModal.includes('nativeScrollBody={geometry=>')&&
 logModal.includes('paddingTop:geometry.topInset')&&logModal.includes('geometry.onScroll(event.nativeEvent.contentOffset.y)')&&
 !logModal.includes('ShellContentScrollView')&&!logModal.includes("router.push('/log-entry')"),
 'One shared Log Food FixedModal; no page presenter or page scroll ownership');
assert.ok(read('app/(main)/today.tsx').includes('logging.open({day:selected,meal})'),'Add Food preserves selected date/category');
assert.ok(logModal.includes('testID="logging-avoiding-viewport" style={{flex:1}}')&&
 logModal.includes('mode="search-and-ask" placement="overlay"')&&logModal.includes('rootBottomInset={geometry.safeAreaBottom}')&&
 canonicalQuickSearch.includes('keyboardPresented={enabled&&keyboardPresented}')&&
 dockTransitionSource.includes('taskDockBottomClearance(rootBottomInset,keyboardPresented,active)')&&
 dockTransitionSource.includes('paddingHorizontal:taskDockExtraSideInset(active)'),
 'One keyboard-aware viewport receives physical safe-area geometry from the fixed sheet');
assert.ok(dockTransitionSource.includes('return <View pointerEvents="box-none" testID="bottom-task-dock-transition"')&&
 !dockTransitionSource.includes('requestIdleCallback')&&!dockTransitionSource.includes('Animated.timing')&&
 !dockTransitionSource.includes('useSafeAreaInsets'),'No competing dock or transition');
assert.ok(!dockTransitionSource.includes('InteractionManager.runAfterInteractions'));
assert.ok(read('app/(main)/log/index.tsx').includes('return null')&&read('app/log-entry.tsx').includes('return null')&&
 !existsSync('src/ui/LogFoodScreen.tsx'),'Retire both legacy page renderers');
assert.ok(read('app/(main)/log/_layout.tsx').includes('<Slot/>'));
assert.ok(!read('src/ui/Shell.tsx').includes('function PersistentBottomNav()'));
assert.ok(read('src/ui/ModalPresentation.tsx').includes('<FixedModalSurfaceContext.Provider value={true}>')&&
 read('src/ui/SharedList.tsx').includes('modal?fixedModalCardFillForAppearance(isDark):cardFillForAppearance(isDark)'),
 'Shared grouped lists inherit fixed-sheet surfaces');
// One grouped-page menu row geometry across RN and native SwiftUI; rich food
// content may grow, while system contextual menus keep their native density.
const rowSource=read('src/ui/SharedList.tsx');
const nativeRowsSource=read('src/ui/NativeGroupedList.ios.tsx');
const rowTokens=read('src/ui/tokens.ts');
assert.ok(rowTokens.includes('export const groupedMenuRow={minHeight:64,verticalInset:10,horizontalInset:16,')&&
 rowSource.includes('export function sharedListRowStyle(index:number)')&&
 rowSource.includes('minHeight:groupedMenuRow.minHeight')&&
 rowSource.includes('paddingVertical:groupedMenuRow.verticalInset')&&
 nativeRowsSource.includes('frame({minHeight:groupedMenuRow.minHeight-2*groupedMenuRow.verticalInset})')&&
 nativeRowsSource.includes('top:groupedMenuRow.verticalInset,bottom:groupedMenuRow.verticalInset'),
 'RN and native grouped navigation/menu rows share one standard min height and insets');
assert.ok(!rowSource.includes("density==='compact'")&&
 !read('app/(main)/library.tsx').includes('density="compact"')&&
 !read('app/library/[category].tsx').includes('density="compact"')&&
 !read('src/ui/SettingsPage.tsx').includes('density="compact"'),
 'No compact/regular grouped page-menu row height overrides survive');

// One inline voice owner; no separate native voice presentation or competing input.
const modalShell=read('src/ui/ModalPresentation.tsx');
const logging=read('src/ui/LoggingModal.tsx');
assert.equal(existsSync('src/ui/VoiceRecorderModal.tsx'),false,'Retire standalone voice recorder modal');
assert.ok(canonicalQuickSearch.includes('useInlineSpeechSearch({enabled:enabled&&voiceEnabled,onTranscript:changeText})')&&
 canonicalQuickSearch.includes('testID="quick-search-voice-cancel"')&&
 canonicalQuickSearch.includes('testID="quick-search-voice-stop"')&&
 canonicalQuickSearch.includes('testID="quick-search-close"')&&
 logging.includes('const browseScreen=screen===\'review\'?reviewOrigin:screen;')&&
 !logging.includes('voiceDidDismiss')&&!logging.includes('VoiceRecorderModal'),
 'Inline speech retains the canonical dock and explicit close; no voice modal');
 
// One growing Quick Search TextInput, and one unboxed global no-results
// state only if every source fails to match; no extra modal/input owner.
const logFoodSource=read('src/ui/LoggingModal.tsx');
const dockGeometrySource=read('src/ui/taskDockGeometry.ts');
const sharedSearchInputSource=read('src/ui/GlassSearchInput.tsx');
const librarySearchSource=read('src/ui/SearchField.tsx');
const libraryCategorySource=read('app/library/[category].tsx');
const listEmptySource=read('src/ui/SharedList.tsx');
const logDiscoverySource=read('src/domain/searchResults.mjs');
assert.equal((canonicalQuickSearch.match(/<GlassSearchInput /g)||[]).length,1,'One persistent native input in shared owner');
assert.ok(logFoodSource.includes('mode="search-and-ask" placement="overlay"')&&
 libraryCategorySource.includes('mode="search" placement="inline"')&&
 !librarySearchSource.includes('GlassSearchInput')&&!logFoodSource.includes('<GlassSearchInput')&&
 sharedSearchInputSource.includes('ref={ref} multiline submitBehavior="blurAndSubmit"')&&
 canonicalQuickSearch.includes('scrollEnabled={stacked&&geometry.scrollEnabled}')&&
 canonicalQuickSearch.includes('height:inputHeight')&&
 canonicalQuickSearch.includes("justifyContent:stacked?'flex-start':'center'")&&
 sharedSearchInputSource.includes('textAlignVertical="top"')&&
 canonicalQuickSearch.includes('quickSearchInputGeometry(measurement.expanded!)')&&
 canonicalQuickSearch.includes('quickSearchExpandedTextWidth(composerWidth)')&&
 canonicalQuickSearch.includes('currentMeasurement.current!==measurement')&&
 canonicalQuickSearch.includes('testID="quick-search-action-row"')&&
 canonicalQuickSearch.includes("stacked?{}:{position:'absolute'")&&
 logFoodSource.includes('paddingBottom:taskDockEmptySearchClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)')&&
 logFoodSource.includes('paddingBottom:searchDockClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)')&&
 logFoodSource.includes('onContentClearanceChange={setSearchDockClearance}')&&
 canonicalQuickSearch.includes('taskDockContentClearance(inputHeight,stacked,actionRowHeight)')&&
 !canonicalQuickSearch.includes('onContentSizeChange=')&&
 dockGeometrySource.includes('export function quickSearchInputGeometry(lines:')&&
 dockGeometrySource.includes('export function quickSearchCompactTextWidth(')&&
 dockGeometrySource.includes('export function taskDockContentClearance(inputHeight:number,stacked=false,actionRowHeight=')&&
 dockGeometrySource.includes('export const quickSearchInputMinHeight=30')&&
 dockGeometrySource.includes('export const quickSearchVisibleLineLimit=4')&&
 dockGeometrySource.includes('export const taskDockEmptySearchClearance=taskDockScrollClearance;')&&
 dockGeometrySource.includes('export const taskDockScrollClearance=48+spacing.base+spacing.xxl;')&&
 logFoodSource.includes('contentContainerStyle={{flexGrow:1,paddingBottom:taskDockEmptySearchClearance'),
 'Shared UIKit search grows to four lines, rejects stale measurement and reserves actual height; empty state stays fixed');
assert.ok(dockGeometrySource.includes('export const quickSearchEditorMetrics={')&&
 dockGeometrySource.includes('fontSize:18,')&&dockGeometrySource.includes('lineHeight:26,')&&
 canonicalQuickSearch.includes('style={{width:compactWidth,fontSize:quickSearchEditorMetrics.fontSize,')&&
 sharedSearchInputSource.includes('color:colors.ink,fontSize:quickSearchEditorMetrics.fontSize,')&&
 sharedSearchInputSource.includes('lineHeight:quickSearchEditorMetrics.lineHeight,paddingVertical:0')&&
 canonicalQuickSearch.includes('paddingTop:stacked?quickSearchEditorMetrics.expandedTopInset:quickSearchEditorMetrics.compactVerticalInset')&&
 canonicalQuickSearch.includes('paddingBottom:stacked?quickSearchEditorMetrics.expandedBottomInset:quickSearchEditorMetrics.compactVerticalInset')&&
 canonicalQuickSearch.includes('marginBottom:stacked?quickSearchEditorMetrics.expandedActionGap:0')&&
 dockGeometrySource.includes('const expandedHeight=Math.max(quickSearchInputMinHeight,inputHeight)+Math.max(quickSearchLeadingActionWidth,actionRowHeight)+'),
 'Shared QuickSearch preserves typography, actual action-row height, glass insets and scroll clearance');
assert.ok(logFoodSource.includes('const selectedSearchEmpty=selectedSearchRows.length===0')&&
 logFoodSource.includes('<ListSearchEmptyState title={searchEmptyCopy[searchTab].title}')&&
 listEmptySource.includes('export function ListSearchEmptyState')&&
 logDiscoverySource.includes("SEARCH_TABS=['All','Recents','Favorites']")&&
 logDiscoverySource.includes('SEARCH_TABS.map(tab=>results[tab].length)')&&
 logFoodSource.includes('<SegmentedTabs items={SEARCH_TABS} counts={resultCounts}')&&
 logFoodSource.includes('<FlatList ref={searchList} data={visibleSearchRows}')&&
 !logFoodSource.includes('sections.map(section=>')&&!logFoodSource.includes('searchCatalogPages')&&
 logFoodSource.includes('const showLogFoodFeedback=shouldShowLogFoodFeedback(message,screen,selectedSearchEmpty)')&&
 logFoodSource.includes('{screen!==\'review\'&&showLogFoodFeedback?<Text accessibilityRole="alert"')&&
 !logFoodSource.includes('{message?<Text accessibilityRole="alert"')&&
 read('src/ui/logFoodFeedback.ts').includes("screen==='search'&&allSearchSectionsEmpty&&routineNoMatchMessages.has(message)"),
 'Every selected empty tab keeps the canonical selector and exactly one centered shared empty state');

// Library home must adopt the SAME heading rhythm as Logs and Log Food,
// while keeping its first grouped menu first beneath the existing Shell.
const libraryHome=read('app/(main)/library.tsx');
const sharedSectionTokens=read('src/ui/tokens.ts');
assert.ok(sharedSectionTokens.includes('export const sectionStackGap=14')&&
 sharedSectionTokens.includes("export const sectionHeading={minHeight:44,fontSize:18,fontWeight:'500' as const}")&&
 libraryHome.includes("import {colors,spacing,sectionHeading,sectionStackGap} from '../../src/ui/tokens'")&&
 libraryHome.includes('<View style={{gap:sectionStackGap}}>\n   <ListGroup>')&&
 libraryHome.includes("<View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>")&&
 libraryHome.includes("<Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Recently Added</Text>")&&
 libraryHome.includes('<View style={{gap:spacing.xs}}>'),
 'Library Recently Added must share the Logs 44pt centered heading with 14pt outer and 4pt inner spacing');

// Only the Quick Search pill + Scan/X action share a native iOS glass
// grouping. This changes native optical coordination, NEVER their layout.
const glassOwnerSource=read('src/ui/GlassSurface.tsx');
const quickSearchGlassSource=canonicalQuickSearch;
assert.ok(glassOwnerSource.includes('GlassContainer,GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable')&&
 glassOwnerSource.includes('export function GlassInteractionGroup(')&&
 glassOwnerSource.includes('canNativeGlass&&!reduced?')&&
 glassOwnerSource.includes('<GlassContainer {...props} spacing={mergeDistance}>')&&
 glassOwnerSource.includes('<View {...props}>{children}</View>'),
 'Native GlassInteractionGroup must use Apple glass availability and reduced-transparency fallback');
assert.ok(quickSearchGlassSource.includes('<GlassInteractionGroup spacing={searchGlassMergeDistance} testID="quick-search-glass-group"')&&
 quickSearchGlassSource.includes("style={{width:'100%',flexDirection:'row',alignItems:'flex-end',")&&
 quickSearchGlassSource.includes('minHeight:controlSizes.confirmation,gap:spacing.sm}}>')&&
 quickSearchGlassSource.includes('</GlassInteractionGroup>')&&
 quickSearchGlassSource.includes('<GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive')&&
 quickSearchGlassSource.includes('<SystemGlassAction size={controlSizes.confirmation}'),
 'Quick Search groups both existing native glass surfaces without altering their geometry or actions');

// Quick Search camera is one immersive content variant of the canonical
// native FixedModal. Preserve real Expo camera/barcode/capture behavior.
const cameraSheetOwner=read('src/ui/ModalPresentation.tsx');
const cameraEntryOwner=read('src/ui/FullscreenCamera.tsx');
const cameraCaptureOwner=read('src/ui/CameraCapture.tsx');
const cameraChromeOwner=read('src/ui/CameraChrome.tsx');
const cameraGlassOwner=read('src/ui/GlassSurface.tsx');
assert.ok(cameraSheetOwner.includes('immersive?:boolean;')&&
 cameraSheetOwner.includes("{immersive?<View testID={testID??'fixed-modal-immersive'}")&&
 cameraSheetOwner.includes('presentationDetents([{height:Math.round(sheetHeight)}])')&&
 cameraSheetOwner.includes('presentationBackground(fixedModalFill)')&&
 cameraEntryOwner.includes("if(Platform.OS==='ios')return <FixedModal visible={visible} title=\"Camera\"")&&
 cameraEntryOwner.includes('immersive scrollContent={false} testID="camera-fixed-modal"')&&
 cameraEntryOwner.includes("useFixedModalRetention(visible?'camera':null)")&&
 cameraEntryOwner.includes('cameraRetention.onDismissComplete();onDismiss?.()'),
 'Quick Search iOS camera must use the existing rounded FixedModal and retain until native dismissal');
assert.ok(cameraCaptureOwner.includes('const cameraPreview=<>')&&
 cameraCaptureOwner.includes('if(immersive)return <View testID="camera-immersive-capture"')&&
 cameraCaptureOwner.includes("onBarcodeScanned={mode==='barcode'&&!scanned?")&&
 cameraCaptureOwner.includes('takePictureAsync({quality:.82})')&&
 cameraCaptureOwner.includes('testID="camera-scan-again"')&&
 cameraChromeOwner.includes("photo?'Snap Your Meal':'Searching for Barcode...'")&&
 cameraChromeOwner.includes('testID="camera-mode-selector"')&&
 cameraChromeOwner.includes('testID="camera-barcode-guide"')&&
 cameraChromeOwner.includes('barcodeOutsideDimPath(viewport.width,viewport.height)')&&
 cameraChromeOwner.includes('fillRule="evenodd"')&&
 !cameraChromeOwner.includes("backgroundColor:'rgba(255,255,255,.26)'")&&
 cameraSwift.includes('fill.layer.cornerCurve = .continuous')&&
 cameraSwift.includes('self.fill.layer.cornerRadius = self.fill.bounds.height / 2')&&
 cameraSwift.includes('visibleFrame.minX / (previousSize.width / 2)')&&
 cameraChromeOwner.includes('testID="camera-meal-shutter"')&&
 !cameraChromeOwner.includes('7 FREE USAGES REMAINING')&&
 cameraGlassOwner.includes("colorScheme={colorSchemeOverride??(isDark?'dark':'light')}"),
 'Shared immersive camera chrome must preserve photo capture, scanning and native glass without fake credits');

// Preserve the original camera tab design. The native ExpoView alone owns
// the highlight's position/timing; labels/icons and hit targets remain RN.
const cameraNativeModes=read('src/ui/CameraModeSelector.ios.tsx');
const cameraFallbackModes=read('src/ui/CameraModeSelector.tsx');
assert.ok(cameraChromeOwner.includes('<GlassControl label="Close camera" onPress={onClose} colorSchemeOverride="light"')&&
 cameraChromeOwner.includes('<GlassControl testID="camera-meal-shutter" colorSchemeOverride="light"')&&
 cameraChromeOwner.includes('onPress={onCapture} onLongPress={onSystemCamera}')&&
 cameraChromeOwner.includes('style={{width:80,height:80,borderRadius:40}}')&&
 cameraGlassOwner.includes('onLongPress={onLongPress}')&&
 cameraChromeOwner.includes('<CameraModeSelector mode={mode} onModeChange={onModeChange}')&&
 cameraChromeOwner.includes("width:'70%',minWidth:250,maxWidth:360,height:50"),
 'Camera shutter and original glass track geometry must remain unchanged');
assert.ok(cameraNativeModes.includes("import {Camera,ScanBarcode} from 'lucide-react-native'")&&
 cameraNativeModes.includes("requireOptionalNativeModule('FitmacrosCameraSelector')")&&
 cameraNativeModes.includes("requireNativeViewManager<NativeSelectionFillProps>('FitmacrosCameraSelector')")&&
 cameraNativeModes.includes('testID="camera-mode-original-selector"')&&
 cameraNativeModes.includes('testID="camera-mode-native-fill-holder" pointerEvents="none"')&&
 cameraNativeModes.includes("selectedIndex={mode==='photo'?1:0}")&&
 cameraNativeModes.includes("gap:7,backgroundColor:!NativeSelectionFill&&active?'#FFFFFF':'transparent'")&&
 cameraNativeModes.includes("value==='photo'?'Meal Scan':'Barcode'")&&
 cameraNativeModes.includes("onLongPress={value==='barcode'?onManualBarcode:undefined}")&&
 cameraFallbackModes.includes("backgroundColor:active?'#FFFFFF':'transparent'")&&
 !cameraNativeModes.includes('Animated.')&&
 !cameraNativeModes.includes('@expo/ui')&&
 !cameraNativeModes.includes('withSpring'),
 'Camera tab must preserve approved original graphics while UIKit animates only the native white fill');

// WidgetManager has one native editable list and one shared draft. Native
// drag feedback must not compete with JS arrow/FLIP motion. FixedModal still
// owns all presentation chrome and receives a single native scroll offset.
const widgetManagerSource=read('src/ui/WidgetManager.tsx');
const widgetNative=widgetManagerSource.slice(widgetManagerSource.indexOf('function NativeWidgetList('),
 widgetManagerSource.indexOf('export function WidgetManager('));
assert.ok(widgetNative.includes('environment(\'editMode\',\'active\')')&&
 widgetNative.includes('<List.ForEach data={movable}')&&
 widgetNative.includes('keyExtractor={metric=>metric} recycling={false}')&&
 widgetNative.includes('onMove={(indices,destination)=>onMove(movable,indices,destination)}')&&
 widgetNative.includes('active.filter(metric=>!locked.includes(metric))')&&
 widgetNative.includes('locked.map(metric=>active.includes(metric)?activeRow(metric,true,-1):null)')&&
 !/Animated\.|PanResponder|<MoveUp\b|<MoveDown\b|withSpring/.test(widgetNative),
 'Native widget drag must use SwiftUI edit-mode List with locked rows outside the movable range');
assert.ok(widgetManagerSource.includes('nativeScrollBody={supportsNativeWidgetList?geometry=>')&&
 widgetManagerSource.includes('setActive(old=>reorderMovableWidgets(old,snapshot,indices,destination,kind))')&&
 widgetManagerSource.includes('setGoalsWidgets(normalizeGoalMetrics(active))')&&
 widgetManagerSource.includes('setInsightsWidgets(normalizeInsightMetrics(active))')&&
 widgetManagerSource.includes('<GroupedPressHighlight opacity={press.tone} color={pressed}/>')&&
 widgetManagerSource.includes('<MatteAction grouped immediate'),
 'One existing draft, save path and shared menu press feedback for both widget editors');
assert.ok(nativeFixed.includes('{nativeScrollBody?<React.Fragment key={scrollSession}>')&&
 nativeFixed.includes('horizontalInset:spacing.screen,onScroll:handleNativeBodyScroll')&&
 widgetNative.includes('clearanceSection(geometry.topInset+spacing.xs)')&&
 widgetNative.includes('clearanceSection(geometry.bottomInset)')&&
 widgetNative.includes('useScrollGeometryChange(event=>geometry.onScroll(event.contentOffsetY))'),
 'Native widget list owns its scroll viewport and preserves shared fixed-header/edge clearance');

const lock=read('ios/Podfile.lock');
if(!lock.includes('  - FitmacrosCalendar ('))
 console.log('NATIVE LINK NOT VERIFIED: Podfile.lock predates the local calendar. On Mac run npm run ios:prepare and inspect the regenerated lockfile.');
if(!lock.includes('  - FitmacrosCameraSelector ('))
 console.log('NATIVE LINK NOT VERIFIED: camera selection UIKit pod is absent in this source Podfile.lock. On Mac run npm run ios:prepare before building.');
console.log('PASS static iOS-only shared-modal/button ownership, grouped-list consumers, Search-role Plus and canonical Log Food routes; native build, install, gestures and device QA NOT TESTED');

const libraryKeyboardPage=read('app/library/[category].tsx');
assert.ok(libraryKeyboardPage.includes('ignoreSafeArea="container" testID="library-native-keyboard-viewport"')&&libraryKeyboardPage.includes('<RNHostView>{content}</RNHostView>')&&libraryKeyboardPage.includes('<RNHostView matchContents={{vertical:true}}>{search}</RNHostView>')&&libraryKeyboardPage.includes('nativeDockOwnsBottomInset={native}')&&libraryKeyboardPage.includes('<VStack spacing={spacing.sm}>')&&libraryKeyboardPage.includes('mode="search" placement="inline"')&&canonicalQuickSearch.includes('<BottomTaskDockTransition placement={placement} keyboardPresented={enabled&&keyboardPresented}')&&dockGeometrySource.includes('export const taskDockKeyboardGap=spacing.sm;')&&!libraryKeyboardPage.includes('KeyboardAvoidingView'),'Library viewport uses SwiftUI keyboard safe-area resizing');

// Global transient feedback must use the native glass owner without a new modal.
const toastMaster=read('src/ui/ToastMaster.tsx');
assert.ok(toastMaster.includes('<GlassSurface variant="popup"')&&toastMaster.includes('pointerEvents="none"')&&toastMaster.includes('numberOfLines={1}')&&!toastMaster.includes('<Modal '),'Shared status toast remains nonblocking native glass');
assert.ok(read('app/_layout.tsx').includes('<ToastMaster/>')&&read('src/ui/ModalPresentation.tsx').includes('<ToastHost enabled={toastPresentation.enabled}')&&!read('app/(main)/today.tsx').includes('setCopyFeedback'),'Root and modal layers use one transient status owner');

// Both search modes share the same leased microphone and persistent dock.
const inlineVoiceSource=read('src/ui/useInlineSpeechSearch.ts');
const keyboardPresentationSource=read('src/ui/quickSearchKeyboard.ts');
assert.ok(!nativeTabsSource.includes('disableAutomaticSearchActivation')&&!nativeTabsSource.includes('role="search" disabled'),'Preserve detached native Search-role Plus and automatic activation');
assert.ok(canonicalQuickSearch.includes('quick-search-waveform')&&canonicalQuickSearch.includes('quick-search-clear-text')&&canonicalQuickSearch.includes('Transcribing')&&inlineVoiceSource.includes('useNativeSpeech()'),'Shared inline voice and typed query');
assert.ok(canonicalQuickSearch.includes('onTranscript:changeText')&&canonicalQuickSearch.includes('if(enabled&&!sessionOpen)onActivate()')&&canonicalQuickSearch.includes('{hasClose?<SystemGlassAction')&&canonicalQuickSearch.includes('const active=enabled&&(keyboardPresented||(!voice.busy&&focused&&keyboardPhase!==\'hiding\'))')&&canonicalQuickSearch.includes('const hasClose=sessionOpen||hasText||active||voice.busy')&&canonicalQuickSearch.includes('onFocus={focus} onBlur={blur}')&&canonicalQuickSearch.includes('importantForAccessibility="no-hide-descendants"')&&canonicalQuickSearch.includes('testID="quick-search-pill"'),'Voice activation retains actual outer Close and the same native input');
assert.equal((canonicalQuickSearch.match(/<InnerAction /g)||[]).length,3,'Cancel, clear and stop use one wrapped action');
assert.ok(keyboardPresentationSource.includes('keyboardWillHide')&&keyboardPresentationSource.includes('keyboardDidHide')&&keyboardPresentationSource.includes('useSyncExternalStore')&&canonicalQuickSearch.includes('useQuickSearchKeyboardPhase()')&&keyboardPresentationSource.includes("if(next==='hiding'&&event)Keyboard.scheduleLayoutAnimation(event)")&&keyboardPresentationSource.includes("publish('showing');")&&!keyboardPresentationSource.includes("publish('showing',event)"),'Native keyboard lifecycle, not input focus, owns clearance');

