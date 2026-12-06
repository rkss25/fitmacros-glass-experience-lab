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

test('Library uses the exact Logs Shell scrolling and grouped menu primitives',()=>{
 const shell=read('src/ui/Shell.tsx');
 const library=read('app/(main)/library.tsx');
 assert.match(shell,/<ScrollView testID="screen-scroll"/);
 assert.match(shell,/const updateHeaderScroll=useCallback/);
 assert.match(shell,/paddingTop:contentTop/);
 assert.match(library,/return <Shell active="\/library"/);
 assert.doesNotMatch(library,/NativeGroupedList|scrollContent=\{!native\}|nativeScrollUnderHeader/);
 assert.match(library,/<ListGroup>/);
 assert.match(library,/<ListRow/);
 assert.match(library,/gap:sectionStackGap/);
 assert.match(library,/<PersonalLibraryEditorHost selection=\{editing\}/);
});

test('Log Food uses shared FixedModal chrome rather than a parallel page header',()=>{
 const modal=read('src/ui/LoggingModal.tsx');
 const fixed=read('src/ui/ModalPresentation.tsx');
 assert.match(modal,/testID="log-food-fixed-modal"/);
 assert.match(modal,/nativeScrollBody=\{geometry=>/);
 assert.equal((modal.match(/geometry.onScroll\(event.nativeEvent.contentOffset.y\)/g)||[]).length,2);
 assert.match(fixed,/onScroll:handleNativeBodyScroll/);
 assert.match(modal,/<ScrollView horizontal directionalLockEnabled/);
 assert.doesNotMatch(modal,/ShellContentScrollView|<PageHeader|<ScreenHeader/);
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
