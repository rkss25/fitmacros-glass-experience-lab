import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');
test('quick search uses native glass controls in an absolutely floating transparent dock',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(dock,/pointerEvents="box-none" testID="bottom-task-dock-transition"/);
 assert.match(dock,/position:'absolute',left:0,right:0,/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(dock,/taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.match(dock,/minHeight:controlSizes\.confirmation/);
 assert.match(dock,/zIndex:1/);
 assert.match(log,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets.bottom\}>/);
 assert.match(log,/paddingHorizontal:spacing\.screen,paddingTop:0,gap:spacing\.md/);
 assert.match(log,/View pointerEvents="box-none" style=\{\{/);
 const dockRegion=log.slice(log.indexOf('<BottomTaskDockTransition keyboardFocused={inputFocused}>'),log.indexOf('</BottomTaskDockTransition>'));
 assert.doesNotMatch(dockRegion,/position:'absolute'|bottom:0|height:0/,
  'One absolute dock owner only; the child must size in normal flow');
 assert.match(dockRegion,/testID="quick-add-dock" style=\{\{flexDirection:'row',alignItems:'center',\s*minHeight:controlSizes\.confirmation,gap:spacing\.sm\}\}/);
 assert.match(dockRegion,/height:controlSizes\.confirmation/);
 assert.match(log,/testID="quick-add-dock"/);
 assert.match(log,/<GlassSurface variant="floating"/);
 assert.match(log,/<SystemGlassAction size=\{controlSizes\.confirmation\}/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|borderWidth|blurRadius|GlassSurface/);
 assert.doesNotMatch(dockRegion,/backgroundColor|borderWidth|borderColor|shadowOpacity/);
});
test('both logging pages scroll underneath the floating dock with adequate bottom clearance',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 const geometry=read('src/ui/taskDockGeometry.ts');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.equal((log.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,2);
 assert.match(geometry,/export const taskDockScrollClearance=48\+taskDockKeyboardGap\+spacing\.xxl/);
 assert.doesNotMatch(log,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(dock,/taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.doesNotMatch(log,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.match(log,/<KeyboardAvoidingView testID="logging-full-page"/);
 assert.match(log,/behavior=\{Platform\.OS==='ios'\?'padding':undefined\}/);
});
