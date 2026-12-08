import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockBottomClearance,taskDockContentClearance,taskDockScrollClearance,taskDockEmptySearchClearance} from '../../src/ui/taskDockGeometry';

const read=(path:string)=>readFileSync(path,'utf8');

test('QuickSearch retains exactly one transparent dock, normal-flow glass controls and one persistent native editor',()=>{
 const log=read('src/ui/LoggingModal.tsx'),quick=read('src/ui/QuickSearch.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(dock,/pointerEvents="box-none" testID="bottom-task-dock-transition"/);
 assert.match(dock,/position:'absolute',left:0,right:0,zIndex:1,bottom:clearance/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/minHeight:controlSizes.confirmation/);
 assert.match(log,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(log,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(log,/paddingHorizontal:geometry.horizontalInset,gap:spacing.md/);
 assert.equal((quick.match(/<BottomTaskDockTransition /g)||[]).length,1);
 assert.equal((quick.match(/<GlassSurface variant="floating"/g)||[]).length,1);
 assert.equal((quick.match(/<GlassInteractionGroup /g)||[]).length,1);
 assert.equal((quick.match(/<GlassSearchInput /g)||[]).length,1);
 assert.match(quick,/testID="quick-search-action-row"/);
 assert.match(quick,/stacked\?\{\}:\{position:'absolute'/);
 assert.match(quick,/style=\{\{flex:1,minWidth:0,minHeight:pillMinHeight/);
 assert.match(quick,/quickSearchInputGeometry\(measurement.expanded!\)/);
 assert.match(quick,/justifyContent:stacked\?'flex-start':'center'/);
 assert.match(quick,/scrollEnabled=\{stacked&&geometry.scrollEnabled\}/);
 assert.match(quick,/onTextLayout=\{event=>/);
 assert.doesNotMatch(quick,/onContentSizeChange=|<View testID="quick-add-dock"/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|borderWidth|blurRadius|GlassSurface/);
 assert.doesNotMatch(quick.slice(quick.indexOf('<GlassInteractionGroup'),quick.indexOf('<GlassSurface variant="floating"')),/backgroundColor|borderWidth|borderColor|shadowOpacity|position:'absolute'/);
});
test('both logging pages keep transparent scroll-under and reserve the actual expanded composer height',()=>{
 const log=read('src/ui/LoggingModal.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx'),quick=read('src/ui/QuickSearch.tsx');
 assert.equal((log.match(/paddingBottom:taskDockScrollClearance/g)||[]).length,1);
 assert.match(log,/paddingBottom:\(allSearchSectionsEmpty\?taskDockEmptySearchClearance:\s*searchDockClearance\)\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(log,/onContentClearanceChange=\{setSearchDockClearance\}/);
 assert.match(quick,/taskDockContentClearance\(inputHeight,stacked,actionRowHeight\)/);
 assert.equal(taskDockContentClearance(108,true),taskDockScrollClearance+122);
 assert.equal(taskDockEmptySearchClearance,taskDockScrollClearance);
 assert.equal(taskDockBottomClearance(34,true,true),8);
 assert.equal(taskDockBottomClearance(34,false,true),17);
 assert.doesNotMatch(log,/marginBottom:inputFocused|paddingBottom:inputFocused/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(log,/<KeyboardAvoidingView testID="logging-modal-body"/);
 assert.match(log,/enabled=\{!nativeIos\}/);
});
