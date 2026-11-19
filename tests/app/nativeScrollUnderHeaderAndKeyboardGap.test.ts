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

test('Native Library starts below the main header; other native-list callers retain their scroll ownership',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeGroupedList.ios.tsx');
 assert.match(shell,/const scrollingUnderHeader=!scrollContent&&\(fullScreenTask\|\|nativeScrollUnderHeader\)/);
 assert.match(shell,/const nativeContentInset=scrollingUnderHeader\?headerBottom\+spacing\.base:0/);
 assert.match(shell,/paddingTop:scrollingUnderHeader\?0:contentTop/);
 assert.match(shell,/<ShellContentInsetContext\.Provider value=\{nativeContentInset\}>/);
 assert.match(native,/const topContentInset=useShellContentInset\(\)/);
 assert.match(native,/ignoreSafeArea=\{topContentInset>0\?'all':undefined\}/);
 assert.match(native,/listSectionMargins\(\{edges:'top',length:index===0\?topContentInset:0\}\)/);
 assert.match(native,/listSectionSpacing\(sectionStackGap\)/);
 assert.doesNotMatch(source('app/(main)/library.tsx'),/nativeScrollUnderHeader=\{native\}/);
 assert.match(source('app/(main)/library.tsx'),/scrollContent=\{!native\}/);
 assert.match(native,/scrollEdgeEffectStyle\('soft','top'\)/);
 for(const file of ['app/settings-hub.tsx','app/notifications.tsx']){
  assert.match(source(file),/nativeScrollUnderHeader=\{native\}/,file);
 }
 assert.doesNotMatch(source('app/library/[category].tsx'),/nativeScrollUnderHeader/,
  'Library detail search currently has a separate fixed content owner; do not silently shift it');
});

test('All three Plus vertical scroll views travel behind the fading shared header',()=>{
 const shell=source('src/ui/Shell.tsx');
 const log=source('src/ui/LoggingModal.tsx');
 const screen=source('src/ui/LogFoodScreen.tsx');
 assert.match(screen,/scrollContent=\{false\} fullScreenTask/);
 assert.match(shell,/const ShellContentInsetContext=createContext\(0\)/);
 assert.match(shell,/const inset=useShellContentInset\(\)/);
 assert.match(shell,/contentContainerStyle=\{\[inset\?\{paddingTop:inset\}:null,contentContainerStyle\]\}/);
 assert.equal((log.match(/<ShellContentScrollView/g)||[]).length,3);
 assert.equal((log.match(/<\/ShellContentScrollView>/g)||[]).length,3);
 assert.match(shell,/<EdgeBlur edge="top" height=\{fadeBottom\} strength=\{blurStrength\}/);
 assert.match(shell,/zIndex:12/);
 assert.doesNotMatch(log,/paddingTop:headerBottom|marginTop:headerBottom/,
  'No page-specific header heights');
});

test('Keyboard avoidance cannot overwrite the 16pt dock-to-keyboard gap',()=>{
 const log=source('src/ui/LoggingModal.tsx');
 const geometry=source('src/ui/taskDockGeometry.ts');
 assert.equal(taskDockKeyboardPadding(),16);
 assert.match(geometry,/export const taskDockKeyboardGap=spacing\.base/);
 assert.match(log,/<KeyboardAvoidingView testID="logging-full-page" style=\{\{flex:1,\s*paddingHorizontal:spacing\.screen,paddingTop:0,gap:spacing\.md\}\}/);
 assert.match(log,/behavior=\{Platform\.OS==='ios'\?'padding':undefined\}/);
 assert.match(log,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\}>/);
 assert.match(source('src/ui/BottomTaskDockTransition.tsx'),
  /bottom:keyboardFocused\?taskDockKeyboardPadding\(\):0/);
 const viewportStart=log.indexOf('testID="logging-avoiding-viewport"');
 const dockStart=log.indexOf('<BottomTaskDockTransition keyboardFocused={inputFocused}>');
 const viewportEnd=log.indexOf('</View>\n   </KeyboardAvoidingView>');
 assert.ok(viewportStart>0&&dockStart>viewportStart&&viewportEnd>dockStart,
  'Absolute dock must be INSIDE the flexible child that KAV resizes');
 assert.doesNotMatch(log,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.doesNotMatch(log,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.match(log,/paddingHorizontal:taskDockExtraSideInset\(inputFocused\|\|screen==='search'\)/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\}>/);
 assert.match(source('src/ui/Shell.tsx'),/paddingBottom:fullScreenTask\?taskDockSafeAreaCompensation\(insets\.bottom\)/);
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
 assert.match(log,/contentContainerStyle=\{\{gap:sectionStackGap,paddingBottom:taskDockScrollClearance\}\}/);
});
