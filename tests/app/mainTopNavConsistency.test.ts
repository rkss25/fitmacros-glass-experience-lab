import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('Logs Insights and Library use the single main-screen header owner',()=>{
 const main=read('src/ui/Shell.tsx');
 for(const route of ['today','insights','library']){
  const source=read('app/(main)/'+route+'.tsx');
  assert.match(source,/<ScreenHeader route="\/(today|insights|library)"/);
  assert.match(source,/<Shell active="\/(today|insights|library)"/);
 }
 assert.match(main,/MAIN_SCREEN_HEADER_HEIGHT/);
 assert.match(main,/const headerBottom=Math\.max\(insets\.top,8\)\+MAIN_SCREEN_HEADER_HEIGHT/);
 assert.match(main,/paddingTop:Math\.max\(insets\.top,8\)/);
});

test('Native Library list reports real scrolling into the same Shell header progress',()=>{
 const shell=read('src/ui/Shell.tsx');
 const native=read('src/ui/NativeGroupedList.ios.tsx');
 const library=read('app/(main)/library.tsx');
 assert.match(shell,/const ShellNativeScrollContext=createContext/);
 assert.match(shell,/export const useShellNativeScroll=/);
 assert.match(shell,/const updateHeaderScroll=useCallback/);
 assert.match(shell,/onScroll=\{e=>updateHeaderScroll\(e\.nativeEvent\.contentOffset\.y\)\}/);
 assert.match(shell,/<ShellNativeScrollContext\.Provider value=\{hasHeader\?updateHeaderScroll:null\}>/);
 assert.match(native,/useScrollGeometryChange\(geometry=>\{/);
 assert.match(native,/onShellScroll\?\.\(geometry\.contentOffsetY\)/);
 assert.match(native,/listStyle\('insetGrouped'\)/);
 assert.match(native,/scrollContentBackground\('hidden'\)/);
 assert.match(native,/scrollEdgeEffectStyle\('soft','top'\)/);
 assert.doesNotMatch(library,/nativeScrollUnderHeader=\{native\}/,
  'Library restores Shell-owned header clearance; SwiftUI first-section margin did not work on device');
 assert.match(library,/scrollContent=\{!native\}/);
 assert.match(library,/<NativeGroupedList sections=\{nativeSections\}/);
});

test('Plus shares main-header vertical geometry but retains its own Back and Save',()=>{
 const main=read('src/ui/Shell.tsx');
 const page=read('src/ui/PageHeader.tsx');
 const log=read('src/ui/LogFoodScreen.tsx');
 const header=read('src/ui/headerMaterialMath.ts');
 assert.match(header,/export const MAIN_SCREEN_HEADER_HEIGHT=74/);
 assert.match(main,/height:MAIN_SCREEN_HEADER_HEIGHT,flexDirection:'row'/);
 assert.match(page,/mainShellChrome\?MAIN_SCREEN_HEADER_HEIGHT:62/);
 assert.match(page,/mainShellChrome&&Platform\.OS==='ios'\?\[\{translateY:-6\}\]:undefined/);
 assert.match(log,/stickyHeader=\{progress=><PageHeader title=\{pageTitle\} progress=\{progress\}\s*mainShellChrome/);
 assert.match(log,/backPreviewLabel="Logs" onBack=\{requestClose\}/);
 assert.match(main,/export function ShellContentScrollView/);
 const modal=read('src/ui/LoggingModal.tsx');
 assert.match(modal,/import \{ShellContentScrollView,useLastMainRoute\} from '\.\/Shell'/);
 assert.equal((modal.match(/<ShellContentScrollView/g)||[]).length,3,
  'Review, Log Food and Search share the main top-nav scroll owner');
 assert.equal((modal.match(/<\/ShellContentScrollView>/g)||[]).length,3);
 assert.match(main,/updateHeader\?\.\(event\.nativeEvent\.contentOffset\.y\)/);
 assert.match(modal,/<ScrollView horizontal directionalLockEnabled/);
 assert.match(log,/action=\{savePage\?\{label:'Save',onPress:savePage\}:undefined\}/);
 assert.match(page,/<GlassControl label="Back to previous screen"/);
 assert.doesNotMatch(log,/<ScreenHeader|new .*Header/);
});

test('Header scroll is clamped and does not modify screen content insets',()=>{
 const shell=read('src/ui/Shell.tsx');
 const native=read('src/ui/NativeGroupedList.ios.tsx');
 assert.match(shell,/if\(!hasHeader\|\|!Number\.isFinite\(offsetY\)\)return/);
 assert.match(shell,/const y=Math\.max\(0,offsetY\)/);
 assert.match(shell,/const next=Math\.min\(240,Math\.round\(y\/step\)\*step\)/);
 assert.match(shell,/setScrollY\(previous=>previous===next\?previous:next\)/);
 assert.match(shell,/setNativeHeaderScroll\?\.\(active,next\/170\)/);
 assert.match(shell,/const contentTop=stickyHeader\?headerBottom\+\(scrollContent\?spacing\.base:0\)/);
 assert.match(shell,/const scrollingUnderHeader=!scrollContent&&\(fullScreenTask\|\|nativeScrollUnderHeader\)/);
 assert.match(shell,/paddingTop:scrollingUnderHeader\?0:contentTop/);
 assert.match(shell,/<ShellContentInsetContext\.Provider value=\{nativeContentInset\}>/);
 assert.match(native,/listSectionMargins\(\{edges:'top',length:index===0\?topContentInset:0\}\)/);
 assert.doesNotMatch(native,/paddingTop:-|marginTop:-|position:'absolute'/);
});
