import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spacing} from '../../src/ui/tokens';
import {taskDockKeyboardPadding} from '../../src/ui/taskDockGeometry';
import {MAIN_SCREEN_HEADER_HEIGHT} from '../../src/ui/headerMaterialMath';

const source=(path:string)=>readFileSync(path,'utf8');

test('Logs content stays the reference: 16pt below the 74pt shared header',()=>{
 const main=source('src/ui/Shell.tsx');
 const logs=source('app/(main)/today.tsx');
 assert.equal(MAIN_SCREEN_HEADER_HEIGHT,74);
 assert.equal(spacing.base,16);
 assert.match(logs,/<Shell active="\/today" stickyHeader=/);
 assert.match(main,/const contentTop=stickyHeader\?headerBottom\+\(scrollContent\?spacing\.base:0\)/);
 assert.match(main,/scrollContent\?<ScrollView testID="screen-scroll"/);
});

test('Library and Logs use ONE full-scene Shell ScrollView; other native lists keep their owner',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeGroupedList.ios.tsx');
 const lib=source('app/(main)/library.tsx');
 const logs=source('app/(main)/today.tsx');
 assert.match(logs,/<Shell active="\/today" stickyHeader=/);
 assert.match(lib,/<Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|nativeScrollUnderHeader|scrollContent=\{!native\}/);
 assert.match(lib,/<ListGroup>/);
 assert.match(lib,/<ListRow key=\{kind\}/);
 assert.match(shell,/scrollContent\?<ScrollView testID="screen-scroll"/);
 assert.match(shell,/paddingTop:contentTop/);
 assert.match(shell,/<EdgeBlur edge="top" height=\{fadeBottom\} strength=\{blurStrength\}/);
 assert.match(native,/listStyle\('insetGrouped'\)/);
 for(const file of ['app/settings-hub.tsx','app/notifications.tsx']){
  assert.match(source(file),/nativeScrollUnderHeader=\{native\}/,file);
 }
});

test('both Log Food scrollers feed the same shared FixedModal header',()=>{
 const log=source('src/ui/LoggingModal.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(log,/nativeScrollBody=\{geometry=>/);
 assert.equal((log.match(/<ScrollView[^>]*testID="log-food-page-(one|two)"/g)||[]).length,2);
 assert.equal((log.match(/paddingTop:geometry.topInset/g)||[]).length,2);
 assert.equal((log.match(/geometry.onScroll\(event.nativeEvent.contentOffset.y\)/g)||[]).length,2);
 assert.doesNotMatch(log,/ShellContentScrollView|paddingTop:headerBottom|marginTop:headerBottom/);
 assert.match(modal,/onScroll:handleNativeBodyScroll/);
});
test('keyboard gap and physical bottom clearance are owned by one floating dock',()=>{
 const log=source('src/ui/LoggingModal.tsx');
 const geometry=source('src/ui/taskDockGeometry.ts');
 const dock=source('src/ui/BottomTaskDockTransition.tsx');
 assert.equal(taskDockKeyboardPadding(),16);
 assert.match(geometry,/export const taskDockKeyboardGap=spacing\.base/);
 assert.match(log,/<KeyboardAvoidingView testID="logging-modal-body"/);
 assert.match(log,/behavior=\{Platform\.OS==='ios'\?'padding':undefined\}/);
 assert.match(log,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{geometry.safeAreaBottom\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):\s*taskDockSafeAreaCompensation\(rootBottomInset\)/);
 const viewportStart=log.indexOf('testID="logging-avoiding-viewport"');
 const dockStart=log.indexOf('<BottomTaskDockTransition ');
 const viewportEnd=log.indexOf('</View>\n   </KeyboardAvoidingView>');
 assert.ok(viewportStart>0&&dockStart>viewportStart&&viewportEnd>dockStart);
 assert.doesNotMatch(log,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.doesNotMatch(log,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.match(log,/paddingHorizontal:taskDockExtraSideInset\(inputFocused\|\|browseScreen==='search'\)/);
});
test('No unrelated visual geometry, data logic or navigation was altered',()=>{
 const log=source('src/ui/LoggingModal.tsx');
 const native=source('src/ui/NativeGroupedList.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(log,/createSubmissionGate\(\)/);
 assert.match(log,/onBarcodeLookup=/);
 assert.match(native,/listRowInsets\(\{top:12,bottom:12,leading:16,trailing:16\}\)/);
 assert.match(native,/listStyle\('insetGrouped'\)/);
 assert.match(shell,/height:MAIN_SCREEN_HEADER_HEIGHT,flexDirection:'row'/);
 assert.match(log,/contentContainerStyle=\{\{gap:sectionStackGap,paddingTop:geometry.topInset,\s*paddingBottom:taskDockScrollClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)\}\}/);
});
