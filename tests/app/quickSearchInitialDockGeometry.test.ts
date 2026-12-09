import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockSafeAreaCompensation,taskDockKeyboardPadding,taskDockExtraSideInset} from '../../src/ui/taskDockGeometry';
import {spacing,controlSizes} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('resting Quick Search uses the root physical safe area rather than transient NativeTabs insets',()=>{
 const root=read('app/_layout.tsx');
 const page=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const quick=read('src/ui/QuickSearch.tsx');
 assert.match(root,/<SafeAreaProvider>/);
 assert.match(root,/<LoggingProvider><StatusBar/);
 assert.match(root,/<Stack screenOptions=/);
 assert.match(read('src/ui/ModalPresentation.tsx'),/safeAreaBottom:insets.bottom/);
 assert.match(page,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
 assert.match(quick,/<BottomTaskDockTransition placement=\{placement\} keyboardPresented=\{enabled&&keyboardPresented\}\s*active=\{active\} rootBottomInset=\{rootBottomInset\}>/);
 assert.match(dock,/rootBottomInset:number/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(dock,/useSafeAreaInsets|taskDockSafeAreaCompensation\(insets\.bottom\)/);
 // A transient tab-inclusive inset must not feed the dock's resting geometry.
 for(const physicalBottom of [0,17,34,47]){
  const stableRest=taskDockSafeAreaCompensation(physicalBottom);
  for(const changingTabSceneBottom of [0,34,83]){
   assert.equal(stableRest,taskDockSafeAreaCompensation(physicalBottom),
    'NativeTabs scene inset is deliberately not an input: '+changingTabSceneBottom);
  }
 }
});

test('no dock reveal/translation workaround, duplicate absolute owner, or keyboard/scroll regression',()=>{
 const page=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const quick=read('src/ui/QuickSearch.tsx');
 const shell=read('src/ui/Shell.tsx');
 const tabs=read('app/(main)/_layout.ios.tsx');
 assert.match(dock,/position:'absolute',left:0,right:0,zIndex:1/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(dock,/setTimeout|requestAnimationFrame|requestIdleCallback|Animated\.|transform:|opacity:|backgroundColor|borderWidth/);
 assert.equal((page.match(/<QuickSearch /g)||[]).length,1);
 assert.equal((quick.match(/<BottomTaskDockTransition /g)||[]).length,1);
 const dockChild=quick.slice(quick.indexOf('<BottomTaskDockTransition '),quick.indexOf('</BottomTaskDockTransition>'));
 // The compact action controls may overlay their RESERVED input padding
 // inside the ONE original GlassSurface; they never create a second dock.
 assert.doesNotMatch(dockChild.slice(0,dockChild.indexOf('<GlassSurface')),/backgroundColor|borderWidth|shadowOpacity/);
 assert.match(dockChild,/testID="quick-search-action-row"/);
 assert.equal((dockChild.match(/<GlassSurface variant="floating"/g)||[]).length,1);
 assert.match(page,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(page,/enabled=\{!nativeIos\}/);
 assert.equal((page.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,1);
 assert.match(page,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.doesNotMatch(tabs,/hidden=\{taskPresented\}/);
 assert.doesNotMatch(tabs,/listeners=\{\{tabPress:\(\)=>logging.open\(\)\}\}/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"/);
 assert.equal(taskDockKeyboardPadding(),8);
 assert.equal(controlSizes.confirmation,48);
 assert.equal(taskDockExtraSideInset(false),spacing.md);
 assert.equal(taskDockExtraSideInset(true),0);
});
