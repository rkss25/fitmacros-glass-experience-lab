import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('Library uses the same full-scene ScrollView and section rhythm as Logs',()=>{
 const lib=read('app/(main)/library.tsx');
 const logs=read('app/(main)/today.tsx');
 const shell=read('src/ui/Shell.tsx');
 assert.match(logs,/<Shell active="\/today" stickyHeader=/);
 assert.match(lib,/<Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|nativeScrollUnderHeader|scrollContent=\{!native\}/);
 assert.match(lib,/<ListGroup>/);
 assert.match(lib,/gap:sectionStackGap/);
 assert.match(shell,/<ScrollView testID="screen-scroll"/);
 assert.match(shell,/paddingTop:contentTop/);
 assert.match(shell,/<EdgeBlur edge="top" height=\{fadeBottom\} strength=\{blurStrength\}/);
});

test('Native fixed sheet uses system BottomSheet without a custom rectangular header/footer overlay',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 const fixed=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 const header=fixed.slice(fixed.indexOf('const nativeHeader='),fixed.indexOf('return <Host style='));
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill/);
 assert.doesNotMatch(fixed,/ModalHeaderBlur|ModalFooterBlur|footerBlurStrength|headerBlurOffset/);
 assert.match(fixed,/<BottomSheet isPresented=\{visible\}/);
 assert.match(fixed,/presentationDetents\(\[\{height:Math\.round\(sheetHeight\)\}\]\)/);
 assert.match(fixed,/presentationBackground\(fixedModalFill\)/);
 assert.match(fixed,/interactiveDismissDisabled\(hasChanges\)/);
 assert.match(fixed,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.match(fixed,/paddingTop:scrollChrome\.contentStart/);
 assert.match(fixed,/scrollHeaderGeometry\(headerHeight,spacing\.base\)/);
 assert.match(fixed,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(fixed,/ignoreSafeArea\(\{edges:'bottom',regions:'container'\}\)/);
 assert.match(fixed,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
 assert.match(fixed,/glassHeight=\{headerHeight\}/);
 assert.match(fixed,/strength=\{scrollBlurStrength\(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL\)\} fixedSheet/);
 assert.doesNotMatch(fixed,/ModalFooterBlur|EdgeBlur edge="bottom"|shadowOpacity|borderBottomWidth/);
});

test('The working Quick Search dock was not modified by native sheet recovery',()=>{
 const quick=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(quick,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(quick,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/taskDockSafeAreaCompensation\(insets\.bottom\)/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
});
