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
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{geometry.safeAreaBottom\}>/);
 assert.match(log,/paddingHorizontal:spacing\.screen,paddingTop:0,gap:spacing\.md/);
 assert.match(log,/View pointerEvents="box-none" style=\{\{/);
 const dockStart=log.indexOf('<BottomTaskDockTransition keyboardFocused={inputFocused} rootBottomInset={geometry.safeAreaBottom}>');
 assert.ok(dockStart>0,'Quick Search dock must be present');
 const dockRegion=log.slice(dockStart,log.indexOf('</BottomTaskDockTransition>',dockStart));
 // The only inner absolute element is the compact action row (and an
 // inert measuring Text). This is NOT another absolute dock or backdrop.
 assert.equal((dockRegion.match(/<GlassSurface variant="floating"/g)||[]).length,1);
 assert.equal((dockRegion.match(/<GlassInteractionGroup /g)||[]).length,1);
 assert.equal((dockRegion.match(/<\/GlassInteractionGroup>/g)||[]).length,1);
 assert.doesNotMatch(dockRegion,/<View testID="quick-add-dock"/);
 assert.match(dockRegion,/testID="quick-search-action-row"/);
 assert.match(dockRegion,/composerStacked\?\{\}:\{position:'absolute'/);
 assert.doesNotMatch(dockRegion,/backgroundColor|borderWidth|borderColor|shadowOpacity/);
 assert.match(dockRegion,/<GlassInteractionGroup spacing=\{spacing\.md\} testID="quick-add-dock" style=\{\{flexDirection:'row',alignItems:'flex-end',\s*minHeight:controlSizes\.confirmation,gap:spacing\.sm\}\}/);
 assert.match(dockRegion,/style=\{\{flex:1,minHeight:controlSizes\.confirmation,/);
 assert.doesNotMatch(dockRegion,/flex:1,height:controlSizes\.confirmation/);
 assert.match(dockRegion,/quickSearchInputGeometry\(event\.nativeEvent\.lines\)/);
 assert.match(dockRegion,/justifyContent:composerStacked\?'flex-start':'center'/);
 assert.match(dockRegion,/multiline scrollEnabled=\{composerStacked&&searchInputScrollEnabled\}/);
 assert.doesNotMatch(dockRegion,/onContentSizeChange=\{event=>setSearchInputHeight/);
 assert.match(dockRegion,/onTextLayout=\{event=>/);
 assert.match(dockRegion,/height:composerStacked\?searchInputHeight:quickSearchInputMinHeight/);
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
 assert.equal((log.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,1);
 assert.match(log,/paddingBottom:\(allSearchSectionsEmpty\?taskDockEmptySearchClearance:\s*taskDockContentClearance\(searchInputHeight,composerStacked\)\)\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(geometry,/export const taskDockScrollClearance=48\+taskDockKeyboardGap\+spacing\.xxl/);
 assert.doesNotMatch(log,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(dock,/taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.doesNotMatch(log,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.match(log,/<KeyboardAvoidingView testID="logging-modal-body"/);
 assert.match(log,/behavior=\{Platform\.OS==='ios'\?'padding':undefined\}/);
});
