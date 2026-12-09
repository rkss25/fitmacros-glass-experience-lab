import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Food} from '../../src/domain/types';
import {buildSearchResults,createFoodSearchIndex,searchTabCounts} from '../../src/domain/searchResults.mjs';
import {logFoodNoMatchFeedback,shouldShowLogFoodFeedback} from '../../src/ui/logFoodFeedback';
import {quickSearchCompactTextWidth,quickSearchEditorMetrics,quickSearchExpandedTextWidth,
 quickSearchInputGeometry,quickSearchInputMaxHeight,quickSearchInputMinHeight,
 quickSearchVisibleLineLimit,quickSearchNeedsExpandedComposer,
 taskDockContentClearance,taskDockEmptySearchClearance,taskDockScrollClearance,taskDockKeyboardPadding} from '../../src/ui/taskDockGeometry';

const read=(file:string)=>readFileSync(file,'utf8');
const food:Food={
 id:'own-apple',name:'Apple',subtitle:'',source:'Personal food',
 sourceUrl:'',barcode:null,per100:{calories:52,protein:0.3,carbohydrates:14,total_fat:0.2}
};

test('native multiline editor grows one row at a time through four lines then scrolls',()=>{
 assert.equal(quickSearchEditorMetrics.fontSize,18);
 assert.equal(quickSearchEditorMetrics.lineHeight,26);
 assert.equal(quickSearchInputMinHeight,30,'compact native text frame is not 44pt tall');
 assert.equal(quickSearchInputMaxHeight,108);
 assert.equal(quickSearchVisibleLineLimit,4);
 const lines=(n:number,h=26)=>Array.from({length:n},()=>({height:h}));
 assert.deepEqual(quickSearchInputGeometry([]),{height:30,scrollEnabled:false});
 assert.deepEqual(quickSearchInputGeometry(lines(1)),{height:30,scrollEnabled:false});
 assert.deepEqual(quickSearchInputGeometry(lines(2)),{height:56,scrollEnabled:false});
 assert.deepEqual(quickSearchInputGeometry(lines(3)),{height:82,scrollEnabled:false});
 assert.deepEqual(quickSearchInputGeometry(lines(4)),{height:108,scrollEnabled:false});
 assert.deepEqual(quickSearchInputGeometry(lines(5)),{height:108,scrollEnabled:true},
  'Fifth line scrolls inside the four-line editor instead of growing its glass');
 assert.deepEqual(quickSearchInputGeometry(lines(6)),{height:108,scrollEnabled:true});
 assert.deepEqual(quickSearchInputGeometry(lines(3)),{height:82,scrollEnabled:false},
  'Backspace returns to three visible lines');
 assert.deepEqual(quickSearchInputGeometry(lines(1)),{height:30,scrollEnabled:false},
  'Backspace returns to one visible line');
 assert.deepEqual(quickSearchInputGeometry(lines(2,39)),{height:82,scrollEnabled:false},
  'Larger native text size also grows by actual line height');
});

test('the actual expanded text width, not the narrow compact width, owns line wrapping',()=>{
 assert.equal(quickSearchCompactTextWidth(300,44),196);
 assert.equal(quickSearchCompactTextWidth(300,80),160);
 assert.equal(quickSearchExpandedTextWidth(300),268);
 assert.ok(quickSearchExpandedTextWidth(300)>quickSearchCompactTextWidth(300,80));
 assert.equal(quickSearchExpandedTextWidth(0),0);
 const narrow=quickSearchCompactTextWidth(300,80);
 assert.equal(quickSearchNeedsExpandedComposer('',[],narrow),false);
 assert.equal(quickSearchNeedsExpandedComposer('Apple',[{width:42}],narrow),false);
 assert.equal(quickSearchNeedsExpandedComposer('Long phrase',[{width:90},{width:120}],narrow),true);
 assert.equal(quickSearchNeedsExpandedComposer('Unbroken',[{width:180}],narrow),true);
 assert.equal(quickSearchNeedsExpandedComposer('apple\npie',[{width:42}],narrow),true);
 assert.equal(quickSearchNeedsExpandedComposer('Apple',[{width:42}],narrow),false,
  'After deletion the entire composer returns to the one-line pill');
});

test('result scroll clearance reflects one full new action row and each native text line',()=>{
 assert.equal(taskDockContentClearance(30),taskDockScrollClearance);
 assert.equal(taskDockContentClearance(30,true),taskDockScrollClearance+44);
 assert.equal(taskDockContentClearance(56,true),taskDockScrollClearance+70);
 assert.equal(taskDockContentClearance(82,true),taskDockScrollClearance+96);
 assert.equal(taskDockContentClearance(108,true),taskDockScrollClearance+122);
 assert.equal(taskDockContentClearance(30,false),taskDockScrollClearance);
 assert.equal(taskDockEmptySearchClearance,taskDockScrollClearance,
  'Keyboard-open empty state uses standard dock clearance instead of maximum four-line padding');
 assert.equal(taskDockContentClearance(quickSearchInputMaxHeight,true)-
  taskDockEmptySearchClearance,122,
  'The retired maximum-height reserve had shifted the centered empty state upward by 61pt');
 for(const actualHeight of [30,56,82,108]){
  assert.equal(taskDockEmptySearchClearance,taskDockScrollClearance,
   'Typing/deleting never changes the empty-state position: '+actualHeight);
  assert.ok(taskDockContentClearance(actualHeight,true)>=taskDockEmptySearchClearance,
   'Populated results alone use extra clearance for the growing composer');
 }
 assert.equal(taskDockKeyboardPadding(),8);
});

test('Each selected tab has one shared centered unboxed empty state',()=>{
 const index=createFoodSearchIndex([]);
 const noMatches=buildSearchResults('not-a-real-food-98375',[],[],[],index);
 assert.deepEqual(searchTabCounts(noMatches),[0,0,0]);
 const partial=buildSearchResults('apple',[food],[],[],index);
 assert.deepEqual(searchTabCounts(partial),[1,0,0]);
 const page=read('src/ui/LoggingModal.tsx');
 const shared=read('src/ui/SharedList.tsx');
 assert.match(page,/const selectedSearchEmpty=selectedSearchRows.length===0/);
 assert.match(page,/\{selectedSearchEmpty\?\s*<ScrollView[\s\S]*?<ListSearchEmptyState title=\{searchEmptyCopy\[searchTab\]\.title\}/);
 assert.match(page,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/contentContainerStyle=\{\{flexGrow:1,paddingBottom:taskDockEmptySearchClearance/);
 assert.match(read('src/ui/taskDockGeometry.ts'),/export const taskDockEmptySearchClearance=taskDockScrollClearance/);
 assert.match(page,/<SegmentedTabs items=\{SEARCH_TABS\} counts=\{resultCounts\}[\s\S]*?\{selectedSearchEmpty\?/);
 assert.doesNotMatch(page,/sections\.map\(section=>/);
 assert.match(shared,/export function ListSearchEmptyState/);
 assert.match(shared,/testID="shared-list-search-empty-state"/);
 assert.match(shared,/flex:1,alignItems:'center',justifyContent:'center'/);
 assert.doesNotMatch(shared.slice(shared.indexOf('export function ListSearchEmptyState'),shared.indexOf('/** Native-like centered empty content')),/<ListGroup|backgroundColor|onCreate/);
});


test('one persistent native iOS TextInput is shared, measured at both actual widths and reflows without replacing the editor',()=>{
 const page=read('src/ui/LoggingModal.tsx'),library=read('app/library/[category].tsx');
 const quick=read('src/ui/QuickSearch.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx');
 const input=read('src/ui/GlassSearchInput.tsx');
 assert.equal((quick.match(/<GlassSearchInput /g)||[]).length,1);
 assert.match(quick,/<GlassSearchInput ref=\{inputRef\}/);
 assert.match(input,/textAlignVertical="top"/);
 assert.match(input,/ref=\{ref\} multiline/);
 assert.match(quick,/scrollEnabled=\{stacked&&geometry.scrollEnabled\}/);
 assert.match(quick,/const compactWidth=quickSearchCompactTextWidth\(composerWidth,trailingWidth\)/);
 assert.match(quick,/const expandedWidth=quickSearchExpandedTextWidth\(composerWidth\)/);
 assert.match(quick,/quickSearchInputGeometry\(measurement.expanded!\)/);
 assert.match(quick,/quickSearchNeedsExpandedComposer\(value,measurement.compact,compactWidth\)/);
 assert.match(quick,/currentMeasurement.current!==measurement/);
 assert.match(quick,/<View key=\{measurement.key\} pointerEvents="none"/);
 assert.match(quick,/value\.endsWith\('\\n'\)\?value\+'\\u200b':value/);
 assert.match(quick,/paddingTop:stacked\?quickSearchEditorMetrics\.expandedTopInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(quick,/paddingBottom:stacked\?quickSearchEditorMetrics\.expandedBottomInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(quick,/paddingLeft:stacked\?quickSearchEditorMetrics\.expandedHorizontalInset:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(quick,/testID="quick-search-action-row"/);
 assert.match(quick,/stacked\?\{\}:\{position:'absolute'/);
 assert.match(input,/submitBehavior="blurAndSubmit"/);
 assert.match(page,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(library,/<QuickSearch ref=\{quickSearch\} mode="search" placement="inline"/);
 assert.doesNotMatch(page+library,/<GlassSearchInput|onTextLayout=|<BottomTaskDockTransition/);
 assert.match(page,/onContentClearanceChange=\{setSearchDockClearance\}/);
 assert.match(page,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(quick,/onContentSizeChange=|label="Expand"|label="Collapse"|expandComposer|composerExpanded/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|GlassSurface/);
});

test('centered no-results state suppresses only duplicate Ask no-match status',()=>{
 for(const message of Object.values(logFoodNoMatchFeedback)){
  assert.equal(shouldShowLogFoodFeedback(message,'search',true),false,
   'No second red no-match message beneath the dock when the center is empty');
  assert.equal(shouldShowLogFoodFeedback(message,'search',false),true,
   'A failed interpretation can still be explained when food results exist');
  assert.equal(shouldShowLogFoodFeedback(message,'suggestions',true),true,
   'Non-search screens retain their original status visibility');
 }
 for(const message of ['Microphone: Permission denied','Unable to save this food log. Please review the entries and retry.',
  'No verified barcode match in this demo.','This food needs verified density before volume logging.',
  'Several foods may match. Choose the most accurate entry from the library.',
  'Matched using your food libraries. Review portions before saving.']){
  assert.equal(shouldShowLogFoodFeedback(message,'search',true),true,
   'Actionable warning/confirmation must never be silenced: '+message);
 }
 assert.equal(shouldShowLogFoodFeedback('','search',true),false);
 const page=read('src/ui/LoggingModal.tsx');
 assert.match(page,/const showLogFoodFeedback=shouldShowLogFoodFeedback\(message,screen,selectedSearchEmpty\)/);
 assert.match(page,/screen!=='review'&&showLogFoodFeedback\?<Text accessibilityRole="alert"/);
 assert.match(page,/setMessage\(logFoodNoMatchFeedback\.ask\)/);
 assert.doesNotMatch(page,/logFoodNoMatchFeedback\.voice|onUse=|VoiceRecorderModal/);
 assert.match(page,/\{selectedSearchEmpty\?[\s\S]*?<ListSearchEmptyState title=\{searchEmptyCopy\[searchTab\]\.title\}/);
 assert.doesNotMatch(page,/\{message\?<Text accessibilityRole="alert"/);
});
