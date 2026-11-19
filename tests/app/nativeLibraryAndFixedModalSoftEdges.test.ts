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

test('Native FixedModal does not paint a hard opaque header or a separate footer',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 const fixed=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 const header=fixed.slice(fixed.indexOf('const nativeHeader='),fixed.indexOf('return <Host style='));
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill|borderBottomWidth|borderTopWidth|borderColor/);
 assert.match(fixed,/<BottomSheet isPresented=\{visible\}/);
 assert.match(fixed,/presentationDetents\(\[\{height:Math\.round\(sheetHeight\)\}\]\)/);
 assert.match(fixed,/presentationBackground\(fixedModalFill\)/);
 assert.match(fixed,/interactiveDismissDisabled\(hasChanges\)/);
 assert.match(fixed,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.match(fixed,/paddingTop:headerHeight\+16/);
 assert.match(fixed,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(fixed,/<ModalHeaderBlur height=\{headerHeight\+16\}/);
 assert.match(fixed,/<ModalFooterBlur height=\{Math\.max\(insets\.bottom,8\)\+spacing\.lg\+24\}/);
 assert.match(fixed,/\{scrollContent&&contentScrollEnabled&&<View pointerEvents="none"/);
 assert.doesNotMatch(fixed,/fixedModalTop\([^)]*\)\s*[+\-]/);
});

test('Same native glass effect and feathered gradient controls both scrolling boundaries',()=>{
 const chrome=read('src/ui/HeaderChrome.tsx');
 const modal=read('src/ui/ModalPresentation.tsx');
 assert.match(chrome,/type Edge='top'\|'bottom'/);
 assert.match(chrome,/const bottomEdge=edge==='bottom'/);
 assert.match(chrome,/if\(amount<=\.001\)return null/);
 assert.match(chrome,/<GlassView glassEffectStyle=/);
 assert.match(chrome,/<LinearGradient id=\{gradientId\}/);
 assert.match(chrome,/export function ModalHeaderBlur/);
 assert.match(chrome,/export function ModalFooterBlur/);
 assert.match(chrome,/<EdgeBlur edge="bottom" height=\{height\} strength=\{strength\} fixedSheet\/>/);
 assert.match(modal,/setHeaderBlurOffset\(previous=>previous===headerOffset\?previous:headerOffset\)/);
 assert.match(modal,/const remaining=Math\.max\(0,contentSize\.height-layoutMeasurement\.height-y\)/);
 assert.match(modal,/const footer=Math\.round\(scrollBlurStrength\(remaining,0,24\)\*8\)\/8/);
 assert.match(modal,/setFooterBlurStrength\(previous=>previous===footer\?previous:footer\)/);
 assert.match(modal,/strength=\{footerBlurStrength\}/);
});

test('The now-working Quick Search dock is not modified by Library/FixedModal recovery',()=>{
 const quick=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(quick,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(quick,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
 assert.match(dock,/zIndex:1/);
});
