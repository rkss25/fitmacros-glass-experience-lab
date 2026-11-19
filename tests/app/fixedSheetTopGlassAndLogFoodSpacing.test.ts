import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sectionHeading,sectionStackGap} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('Native FixedModal shares Logs top glass only after scrolling; never renders a bottom overlay',()=>{
 const file=read('src/ui/ModalPresentation.tsx');
 const native=file.slice(file.indexOf('function NativeFixedModal('),file.indexOf('/** One semantic FixedModal API'));
 const header=native.slice(native.indexOf('const nativeHeader='),native.indexOf('return <Host style='));
 assert.match(header,/<EdgeBlur edge="top" height=\{headerHeight\}/);
 assert.match(header,/strength=\{scrollBlurStrength\(nativeHeaderScroll,0,28\)\} fixedSheet/);
 assert.match(native,/const \[nativeHeaderScroll,setNativeHeaderScroll\]=useState\(0\)/);
 assert.match(native,/setNativeHeaderScroll\(previous=>previous===opticalOffset\?previous:opticalOffset\)/);
 assert.match(native,/ignoreSafeArea\(\{edges:'bottom',regions:'container'\}\)/);
 assert.equal((native.match(/<EdgeBlur/g)||[]).length,1);
 assert.doesNotMatch(native,/ModalHeaderBlur|ModalFooterBlur|EdgeBlur edge="bottom"/);
 assert.doesNotMatch(header,/backgroundColor:fixedModalFill|borderBottomWidth|borderTopWidth/);
 assert.match(native,/presentationDetents\(\[\{height:Math\.round\(sheetHeight\)\}\]\)/);
 assert.match(native,/height:headerHeight,paddingHorizontal:sideInset/);
 assert.match(native,/paddingTop:headerHeight\+16/);
 assert.match(native,/paddingBottom:Math\.max\(insets\.bottom,8\)\+spacing\.lg/);
 assert.match(read('src/ui/HeaderChrome.tsx'),/export function EdgeBlur/);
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
 assert.equal((log.match(/minHeight:sectionHeading\.minHeight,justifyContent:'center'/g)||[]).length,4);
 assert.equal((log.match(/fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight/g)||[]).length,4);
 assert.equal((log.match(/contentContainerStyle=\{\{gap:sectionStackGap,paddingBottom:taskDockScrollClearance\}\}/g)||[]).length,2);
 assert.equal((log.match(/<ListGroup>/g)||[]).length,4); 
 assert.match(log,/label="Manual Entry"/);
});

test('Glass dock and seamless Library viewport remain on last accepted source',()=>{
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const shell=read('src/ui/Shell.tsx');
 const lib=read('app/(main)/library.tsx');
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(dock,/taskDockSafeAreaCompensation\(insets\.bottom\)/);
 assert.match(shell,/paddingBottom:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.match(lib,/<Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|nativeScrollUnderHeader/);
});
