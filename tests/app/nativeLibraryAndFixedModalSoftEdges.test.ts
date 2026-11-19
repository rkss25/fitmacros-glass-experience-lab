import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('Library first card is below Shell header rather than overlapping it',()=>{
 const lib=read('app/(main)/library.tsx');
 const shell=read('src/ui/Shell.tsx');
 const native=read('src/ui/NativeGroupedList.ios.tsx');
 assert.match(lib,/return <Shell active="\/library" scrollContent=\{!native\}/);
 assert.doesNotMatch(lib,/nativeScrollUnderHeader=\{native\}/);
 assert.match(shell,/const contentTop=stickyHeader\?headerBottom\+\(scrollContent\?spacing\.base:0\)/);
 assert.match(shell,/paddingTop:scrollingUnderHeader\?0:contentTop/);
 assert.match(native,/scrollEdgeEffectStyle\('soft','top'\)/);
 assert.match(native,/listSectionSpacing\(sectionStackGap\)/);
 assert.match(native,/listStyle\('insetGrouped'\)/);
 assert.match(native,/listRowInsets\(\{top:12,bottom:12,leading:16,trailing:16\}\)/);
 assert.match(native,/onShellScroll\?\.\(geometry\.contentOffsetY\)/);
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
 assert.match(fixed,/paddingTop:headerHeight\+16/);
 assert.match(fixed,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
});

test('The working Quick Search dock was not modified by native sheet recovery',()=>{
 const quick=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(quick,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(quick,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
});
