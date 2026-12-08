import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {IOS_FIXED_MODAL_HEADER_HEIGHT,HEADER_ACTION_SIZE,SCROLL_HEADER_FADE_TAIL,
 scrollHeaderGeometry,centeredHeaderOffset} from '../../src/ui/headerMaterialMath';
import {spacing} from '../../src/ui/tokens';
const read=(p:string)=>readFileSync(p,'utf8');

test('A single header geometry calculates correct content clearance and feather',()=>{
 assert.equal(IOS_FIXED_MODAL_HEADER_HEIGHT,78);
 assert.equal(spacing.base,16);
 assert.equal(SCROLL_HEADER_FADE_TAIL,28);
 assert.deepEqual(scrollHeaderGeometry(IOS_FIXED_MODAL_HEADER_HEIGHT,spacing.base),{
  contentStart:94,fadeBottom:106
 });
 for(const extent of [44,78,100,152,196]){
  const result=scrollHeaderGeometry(extent,spacing.base);
  assert.equal(result.contentStart,extent+16);
  assert.equal(result.fadeBottom,extent+28);
  assert.equal(result.fadeBottom-result.contentStart,12);
 }
 const invalid=scrollHeaderGeometry(Number.NaN,-50);
 assert.deepEqual(invalid,{contentStart:0,fadeBottom:28});
});

test('Native fixed glass bar vertically centers 44pt actions with symmetric top and bottom padding',()=>{
 const headerHeight=IOS_FIXED_MODAL_HEADER_HEIGHT;
 const actionHeight=HEADER_ACTION_SIZE;
 const inset=centeredHeaderOffset(headerHeight,actionHeight);
 assert.equal(headerHeight,78);
 assert.equal(actionHeight,44);
 assert.equal(inset,17);
 assert.equal(headerHeight-actionHeight-inset,inset);
 const modal=read('src/ui/ModalPresentation.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 assert.match(native,/glassHeight=\{headerHeight\}/);
 assert.doesNotMatch(native,/glassHeight=\{headerHeight-16\}/);
 // The optical fade stays outside the glass bar and remains unchanged.
 assert.match(native,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
});

test('Logs and the native fixed sheet use the SAME geometry owner',()=>{
 const shell=read('src/ui/Shell.tsx');
 const modal=read('src/ui/ModalPresentation.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 assert.match(shell,/const scrollChrome=scrollHeaderGeometry\(headerBottom,spacing\.base\)/);
 assert.match(shell,/const fadeBottom=scrollChrome\.fadeBottom/);
 assert.match(shell,/scrollContent\?scrollChrome\.contentStart:headerBottom/);
 assert.match(shell,/nativeContentInset=scrollingUnderHeader\?scrollChrome\.contentStart:0/);
 assert.match(native,/const scrollChrome=scrollHeaderGeometry\(headerHeight,spacing\.base\)/);
 assert.equal((native.match(/paddingTop:scrollChrome\.contentStart/g)||[]).length,2,
  'Scrollable and non-scrollable fixed sheets must both use the shared top clearance');
 assert.match(native,/scrollChrome\.contentStart\+Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(native,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
 assert.match(native,/strength=\{scrollBlurStrength\(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL\)\} fixedSheet/);
});

test('Scroll-responsive native glass is single, top-only, with no rectangular footer',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 const header=native.slice(native.indexOf('const nativeHeader='),native.indexOf('return <Host style='));
 const chrome=read('src/ui/HeaderChrome.tsx');
 assert.equal((native.match(/<EdgeBlur/g)||[]).length,1);
 assert.doesNotMatch(header,/<EdgeBlur|backgroundColor:fixedModalFill/,
  'The title/control row must not embed a second glass layer');
 assert.match(native,/<View pointerEvents="box-none" style=\{\{position:'absolute',top:0,left:0,right:0,\s*height:scrollChrome\.fadeBottom,zIndex:10\}\}>/);
 assert.match(native,/glassHeight=\{headerHeight\}/);
 assert.match(chrome,/height:fixedSheet\?\(glassHeight\?\?height-16\):'78%'/);
 assert.doesNotMatch(native,/ModalFooterBlur|ModalHeaderBlur|EdgeBlur edge="bottom"|shadowOpacity|borderBottomWidth/);
 assert.match(native,/presentationBackground\(fixedModalFill\)/);
 assert.match(native,/ignoreSafeArea\(\{edges:'bottom',regions:'container'\}\)/);
});

test('Each new fixed-sheet presentation resets stale scroll position and header state',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 assert.match(native,/const \[presentation,setPresentation\]=useState\(\{visible,scrollSession:0\}\)/);
 assert.match(native,/if\(lastDismissedSession\.current>=scrollSession\)return;\s*lastDismissedSession\.current=scrollSession;/);
 assert.match(native,/\{nativeScrollBody\?<React\.Fragment key=\{scrollSession\}>/);
 assert.match(native,/if\(presentation\.visible!==visible\)\{\s*setPresentation\(\{visible,scrollSession:scrollSession\+\(visible\?1:0\)\}\)/);
 assert.match(native,/key=\{scrollSession\} ref=\{scrollRef\}/);
 assert.match(native,/setCompactTitle\(false\)/);
 assert.match(native,/setNativeHeaderScroll\(0\)/);
 assert.match(native,/onScroll=\{e=>\{/);
 assert.match(native,/const opticalOffset=Math\.max\(0,Math\.min\(28,Math\.round\(y\/4\)\*4\)\)/);
 assert.match(native,/interactiveDismissDisabled\(hasChanges\)/);
});

test('Previously accepted Library and Quick Search structural owners are unchanged',()=>{
 const lib=read('app/(main)/library.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(lib,/<Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|nativeScrollUnderHeader/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(read('src/ui/LoggingModal.tsx'),/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
});
