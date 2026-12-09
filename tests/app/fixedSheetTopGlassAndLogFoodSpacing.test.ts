import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sectionHeading,sectionStackGap} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('Native FixedModal shares Logs top glass only after scrolling; never renders a bottom overlay',()=>{
 const file=read('src/ui/ModalPresentation.tsx');
 const native=file.slice(file.indexOf('function NativeFixedModal('),file.indexOf('/** One semantic FixedModal API'));
 const header=native.slice(native.indexOf('const nativeHeader='),native.indexOf('return <Host style='));
 assert.doesNotMatch(header,/<EdgeBlur/, 'Native X/Check row contains no inset glass panel');
 assert.match(native,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
 assert.match(native,/glassHeight=\{headerHeight\}/);
 assert.match(native,/strength=\{scrollBlurStrength\(nativeHeaderScroll,0,SCROLL_HEADER_FADE_TAIL\)\} fixedSheet/);
 assert.match(native,/scrollHeaderGeometry\(headerHeight,spacing\.base\)/);
 assert.match(native,/key=\{scrollSession\} ref=\{scrollRef\}/);
 assert.match(native,/if\(presentation\.visible!==visible\)\{\s*setPresentation\(\{visible,scrollSession:scrollSession\+\(visible\?1:0\)\}\)/);
 assert.match(native,/setCompactTitle\(false\)/);
 assert.match(native,/const \[nativeHeaderScroll,setNativeHeaderScroll\]=useState\(0\)/);
 assert.match(native,/setNativeHeaderScroll\(previous=>previous===opticalOffset\?previous:opticalOffset\)/);
 assert.match(native,/ignoreSafeArea\(\{edges:'bottom',regions:'container'\}\)/);
 assert.equal((native.match(/<EdgeBlur/g)||[]).length,1);
 assert.doesNotMatch(native,/ModalHeaderBlur|ModalFooterBlur|EdgeBlur edge="bottom"/);
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill|borderBottomWidth|borderTopWidth/);
 assert.match(native,/presentationDetents\(\[\{height:Math\.round\(sheetHeight\)\}\]\)/);
 assert.match(native,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.equal((native.match(/paddingTop:scrollChrome\.contentStart/g)||[]).length,2);
 assert.match(native,/scrollChrome\.contentStart\+Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(native,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(read('src/ui/HeaderChrome.tsx'),/export function EdgeBlur/);
 assert.match(read('src/ui/HeaderChrome.tsx'),/height:fixedSheet\?\(glassHeight\?\?height-16\):'78%'/);
 assert.match(read('src/ui/Shell.tsx'),/const scrollChrome=scrollHeaderGeometry\(headerBottom,spacing\.base\)/);
 assert.match(read('src/ui/Shell.tsx'),/const fadeBottom=scrollChrome\.fadeBottom/);
});

test('Log Food page-one and page-two section headers use identical Logs rhythm',()=>{
 const tokens=read('src/ui/tokens.ts');
 const meal=read('src/ui/MealSection.tsx');
 const log=read('src/ui/LoggingModal.tsx');
 assert.equal(sectionHeading.minHeight,44);
 assert.equal(sectionHeading.fontSize,18);
 assert.equal(sectionHeading.fontWeight,'500');
 assert.equal(sectionStackGap,14);
 assert.match(tokens,/export const sectionHeading=\{minHeight:44,fontSize:18,fontWeight:'500' as const\}/);
 assert.match(meal,/minHeight:sectionHeading\.minHeight/);
 assert.match(meal,/fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight/);
 assert.equal((log.match(/minHeight:sectionHeading\.minHeight,justifyContent:'center'/g)||[]).length,3);
 assert.equal((log.match(/fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight/g)||[]).length,3);
 assert.match(log,/contentContainerStyle=\{\{gap:sectionStackGap,paddingTop:geometry.topInset,\s*paddingBottom:taskDockScrollClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)\}\}/);
 assert.match(log,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(log,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.equal((log.match(/<ListGroup>/g)||[]).length,3); 
 assert.match(log,/label="Manual Entry"/);
});

test('Glass dock and seamless Library viewport remain on last accepted source',()=>{
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const shell=read('src/ui/Shell.tsx');
 const lib=read('app/(main)/library.tsx');
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(read('src/ui/LoggingModal.tsx'),/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.match(lib,/<Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|nativeScrollUnderHeader/);
});
