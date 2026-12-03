import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';
const src=(file:string)=>readFileSync(file,'utf8');
test('native FixedModal delegates system geometry to SwiftUI; legacy viewport math is isolated',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const shell=src('src/ui/Shell.tsx');
 const geometry=src('src/ui/headerMaterialMath.ts');
 assert.match(modal,/const modalTop=fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/);
 assert.match(modal,/Platform.OS==='ios'\?<NativeFixedModal/);
 assert.match(modal,/<BottomSheet isPresented=\{visible\}/);
 assert.match(modal,/<RNHostView>/);
 assert.match(modal,/interactiveDismissDisabled\(hasChanges\)/);
 assert.match(modal,/maximumSheetHeight=Math.max\(0,usable-modalTop\)/);
 assert.match(geometry,/headerPillTop-1/);
 assert.match(geometry,/useSyncExternalStore\(subscribeHeaderPill,currentHeaderPill/);
 assert.match(shell,/onLayout=\{event=>publishHeaderPillBounds\(event.nativeEvent.layout.y,event.nativeEvent.layout.height\)\}/);
 assert.match(geometry,/Math.max\(safeTop\+8,headerPillTop-1\)/);
 assert.match(modal,/const sideInset=spacing.screen/);
 assert.doesNotMatch(modal,/setFixedModalHeaderHidden|chromeToken/);
 assert.doesNotMatch(shell,/useFixedModalHeaderHidden|fixedModalHeaderHidden/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(modal,/borderCurve:'continuous'/);
});
test('Go to Date and date selection use the shared floating calendar; all Copy and Move tasks use FixedModal',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const nativeTabs=src('app/(main)/_layout.ios.tsx');
 const chrome=src('src/ui/modalChromeVisibility.ts');
 const go=src('src/ui/GoToDateSheet.tsx');
 assert.match(modal,/variant\?:'default'\|'calendar'/);
 assert.match(modal,/const calendarMaxHeight=Math\.max/);
 assert.match(modal,/width:calendarWidth,maxHeight:calendarMaxHeight/);
 assert.match(modal,/<View testID="go-to-date-calendar-content">\{children\}<\/View>/);
 assert.doesNotMatch(modal,/bottom-task-scroll-content|height:taskHeight/);
 assert.match(go,/<FloatingModal variant="calendar" scrollContent=\{false\}/);
 assert.match(modal,/onContentSizeChange=\{onFixedContentSizeChange\}/);
 assert.match(modal,/contentScrollRef\.current\?\.scrollToEnd/);
 assert.match(nativeTabs,/hidden=\{taskPresented\}/);
 assert.match(nativeTabs,/const taskPresented=bottomTaskTabChromeHidden\(pathname,entryRequested\)/);
 assert.match(chrome,/return pathname==='\/log'\|\|entryRequested/);
 assert.match(chrome,/useBottomTaskTabHidden/);
 for(const file of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx']){
  assert.match(src(file),/<FixedModal visible=\{visible\}/);
  assert.match(src(file),/<DateSelectionField /);
  assert.doesNotMatch(src(file),/<FloatingModal/);
 }
 for(const month of ['2021-02','2026-10','2026-11','2026-12'])
  assert.equal(monthCells(month).length,42);
});
test('Total is inline and uses the same Logs nutrient strip',()=>{
 const sum=src('src/ui/LogTaskSummary.tsx');
 assert.match(sum,/<NutrientStrip nutrients=\{logTaskNutrients\(entries\)\}/);
 assert.match(sum,/<LogTaskSourceDetails entries=\{entries\}/);
 assert.match(sum,/const \[expanded,setExpanded\]=useState\(false\)/);
 assert.match(sum,/<ListGroup style=\{\{backgroundColor:fixedModalCardFill\}\}>/);
 assert.match(sum,/<FoodNutrientSections /);
 assert.match(sum,/onExpand\?:\(\)=>void/);
});

test('native fixed sheet has no fabricated full-width scroll-edge blur or painted header strip',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const chrome=src('src/ui/HeaderChrome.tsx');
 const fixed=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 const header=fixed.slice(fixed.indexOf('const nativeHeader='),fixed.indexOf('return <Host style='));
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill|borderTopWidth|borderBottomWidth/);
 assert.doesNotMatch(fixed,/ModalHeaderBlur|ModalFooterBlur|footerBlurStrength|headerBlurOffset/);
 assert.doesNotMatch(chrome,/ModalFooterBlur|type Edge='top'\|'bottom'/);
 assert.match(fixed,/<BottomSheet isPresented=\{visible\}/);
 assert.match(fixed,/presentationBackground\(fixedModalFill\)/);
 assert.match(fixed,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.match(fixed,/paddingTop:scrollChrome\.contentStart/);
 assert.match(fixed,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 // Top glass is one existing EdgeBlur, confined to the fixed 78pt native
 // header. SwiftUI bottom-safe-area expansion prevents a clipped footer.
 assert.match(fixed,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
 assert.match(fixed,/glassHeight=\{headerHeight\}/);
 assert.match(fixed,/strength=\{scrollBlurStrength\(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL\)\} fixedSheet/);
 assert.match(fixed,/key=\{scrollSession\} ref=\{scrollRef\}/);
 assert.match(fixed,/ignoreSafeArea\(\{edges:'bottom',regions:'container'\}\)/);
 assert.match(fixed,/setNativeHeaderScroll\(previous=>previous===opticalOffset\?previous:opticalOffset\)/);
 assert.doesNotMatch(fixed,/ModalFooterBlur|EdgeBlur edge="bottom"|footerBlurStrength/);
});
