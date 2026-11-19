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
test('Go to Date alone uses a content-sized calendar floating sheet; all Copy and Move tasks use FixedModal',()=>{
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
 assert.match(nativeTabs,/hidden=\{taskPresented\|\|fullScreenFoodSearch\}/);
 assert.match(nativeTabs,/const fullScreenFoodSearch=pathname==='\/log'/);
 assert.match(chrome,/useBottomTaskTabHidden/);
 for(const file of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx']){
  assert.match(src(file),/<FixedModal scrollToEndSignal=\{scrollRequest\}/);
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
 assert.match(sum,/borderColor:colors.line,borderRadius:radii.field/);
 assert.match(sum,/onExpand\?:\(\)=>void/);
});

test('Native FixedModal uses shared native optical scroll edges, not opaque rectangular header or footer bars',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const chrome=src('src/ui/HeaderChrome.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 assert.match(modal,/import \{ModalHeaderBlur,ModalFooterBlur\} from '\.\/HeaderChrome'/);
 assert.match(native,/const \[headerBlurOffset,setHeaderBlurOffset\]=useState\(0\)/);
 assert.match(native,/const \[footerBlurStrength,setFooterBlurStrength\]=useState\(0\)/);
 assert.match(native,/<ModalHeaderBlur height=\{headerHeight\+16\}/);
 assert.match(native,/<ModalFooterBlur height=\{Math\.max\(insets\.bottom,8\)\+spacing\.lg\+24\}/);
 assert.match(native,/const remaining=Math\.max\(0,contentSize\.height-layoutMeasurement\.height-y\)/);
 assert.match(native,/scrollBlurStrength\(remaining,0,24\)/);
 assert.match(native,/onScroll=\{e=>\{/);
 const header=native.slice(native.indexOf('const nativeHeader='),native.indexOf('return <Host style='));
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill/);
 assert.match(chrome,/type Edge='top'\|'bottom'/);
 assert.match(chrome,/<EdgeBlur edge="top" height=\{height\} strength=\{strength\} fixedSheet\/>/);
 assert.match(chrome,/<EdgeBlur edge="bottom" height=\{height\} strength=\{strength\} fixedSheet\/>/);
 assert.match(native,/presentationBackground\(fixedModalFill\)/);
 assert.match(native,/<BottomSheet isPresented=\{visible\}/);
 assert.match(native,/paddingTop:headerHeight\+16/);
 assert.match(native,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(native,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.doesNotMatch(native,/shadowOpacity|borderTopWidth|borderBottomWidth/);
});
