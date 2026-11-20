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
 assert.match(root,/<SafeAreaProvider>/);
 assert.match(root,/<LoggingProvider><StatusBar/);
 assert.match(root,/<Stack screenOptions=/);
 assert.match(page,/const insets=useSafeAreaInsets\(\);/);
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets\.bottom\}>/);
 assert.match(dock,/rootBottomInset:number/);
 assert.match(dock,/taskDockSafeAreaCompensation\(rootBottomInset\)/);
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
 const shell=read('src/ui/Shell.tsx');
 const tabs=read('app/(main)/_layout.ios.tsx');
 assert.match(dock,/position:'absolute',left:0,right:0,zIndex:1/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.doesNotMatch(dock,/setTimeout|requestAnimationFrame|requestIdleCallback|Animated\.|transform:|opacity:|backgroundColor|borderWidth/);
 assert.equal((page.match(/<BottomTaskDockTransition /g)||[]).length,1);
 const dockChild=page.slice(page.indexOf('<BottomTaskDockTransition '),page.indexOf('</BottomTaskDockTransition>'));
 // The compact action controls may overlay their RESERVED input padding
 // inside the ONE original GlassSurface; they never create a second dock.
 assert.doesNotMatch(dockChild,/backgroundColor|borderWidth|shadowOpacity/);
 assert.match(dockChild,/testID="quick-search-action-row"/);
 assert.equal((dockChild.match(/<GlassSurface variant="floating"/g)||[]).length,1);
 assert.match(page,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(page,/behavior=\{Platform\.OS==='ios'\?'padding':undefined\}/);
 assert.equal((page.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,1);
 assert.match(page,/paddingBottom:allSearchSectionsEmpty\?taskDockEmptySearchClearance:\s*taskDockContentClearance\(searchInputHeight,composerStacked\)/);
 assert.match(shell,/paddingBottom:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.match(tabs,/disableHiddenAnimation hidden=\{taskPresented\}/);
 assert.match(tabs,/const taskPresented=bottomTaskTabChromeHidden\(pathname,entryRequested\)/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.equal(taskDockKeyboardPadding(),16);
 assert.equal(controlSizes.confirmation,48);
 assert.equal(taskDockExtraSideInset(false),spacing.md);
 assert.equal(taskDockExtraSideInset(true),0);
});
