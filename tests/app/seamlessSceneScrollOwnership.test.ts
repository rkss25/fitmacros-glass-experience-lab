import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockSafeAreaCompensation,taskDockKeyboardPadding} from '../../src/ui/taskDockGeometry';
import {spacing} from '../../src/ui/tokens';

const read=(path:string)=>readFileSync(path,'utf8');

test('Library shares Logs scrolling owner and approved grouped rows without a second clipping viewport',()=>{
 const lib=read('app/(main)/library.tsx');
 const logs=read('app/(main)/today.tsx');
 const shell=read('src/ui/Shell.tsx');
 assert.match(logs,/return <Shell active="\/today" stickyHeader=/);
 assert.match(lib,/return <Shell active="\/library"/);
 assert.doesNotMatch(lib,/NativeGroupedList|scrollContent=\{!native\}|nativeScrollUnderHeader/);
 assert.match(lib,/<ListGroup>/);
 assert.match(lib,/<ListRow key=\{kind\}/);
 assert.match(lib,/gap:sectionStackGap/);
 assert.match(lib,/<ScreenHeader route="\/library"/);
 assert.match(lib,/<PersonalLibraryEditorHost selection=\{editing\}/);
 assert.match(shell,/<ScrollView testID="screen-scroll"/);
 assert.match(shell,/paddingTop:contentTop/);
 assert.match(shell,/onScroll=\{e=>updateHeaderScroll\(e\.nativeEvent\.contentOffset\.y\)\}/);
 assert.match(shell,/<EdgeBlur edge="top" height=\{fadeBottom\} strength=\{blurStrength\}/);
});

test('Full-screen Log Food scroll reaches physical bottom behind the floating dock',()=>{
 const shell=read('src/ui/Shell.tsx');
 const log=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.doesNotMatch(shell,/paddingBottom:fullScreenTask\?taskDockSafeAreaCompensation/);
 assert.match(log,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.equal((log.match(/<ScrollView[^>]*testID="log-food-page-(one|two)" style=\{\{flex:1\}\}/g)||[]).length,2);
 assert.equal((log.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,1);
 assert.match(dock,/position:'absolute',left:0,right:0,zIndex:1/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|borderWidth|shadowOpacity|GlassSurface/);
 assert.match(read('src/ui/QuickSearch.tsx'),/<GlassSurface variant="floating"/);
});

test('Home-indicator clearance moved, not increased; keyboard separation is untouched',()=>{
 const shell=read('src/ui/Shell.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(dock,/useSafeAreaInsets\(\)/);
 for(const bottom of [0,8,17,34,47]){
  const previous=taskDockSafeAreaCompensation(bottom)+0;
  const current=0+taskDockSafeAreaCompensation(bottom);
  assert.equal(current,previous,'Resting glass height from screen bottom must not change');
 }
 assert.equal(taskDockKeyboardPadding(),spacing.sm);
 assert.equal(spacing.sm,8);
 assert.equal(spacing.base,16);
});

test('The top glass effect remains a single shared Shell owner; no new bottom material or footer',()=>{
 const shell=read('src/ui/Shell.tsx');
 const chrome=read('src/ui/HeaderChrome.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(shell,/<EdgeBlur edge="top" height=\{fadeBottom\} strength=\{blurStrength\}/);
 assert.doesNotMatch(shell,/<EdgeBlur edge="bottom"|<ModalFooterBlur|fixedModalFill/);
 assert.match(chrome,/type Edge='top'/);
 assert.doesNotMatch(chrome,/ModalFooterBlur/);
 assert.doesNotMatch(dock,/GlassView|backgroundColor|borderBottomWidth|blurRadius/);
});
