import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Food} from '../../src/domain/types';
import {hasLogFoodSearchResults,logFoodSearchSections} from '../../src/domain/logFoodDiscovery';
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

test('Only a complete no-match search uses one shared centered unboxed empty state',()=>{
 const noMatches=logFoodSearchSections('not-a-real-food-98375',[],[],[],[],[]);
 assert.equal(noMatches.length,5,'search categories and their data model stay intact');
 assert.equal(hasLogFoodSearchResults(noMatches),false);
 const partial=logFoodSearchSections('apple',[],[food],[],[],[]);
 assert.equal(hasLogFoodSearchResults(partial),true);
 assert.deepEqual(partial.map(s=>s.items.length),[0,0,1,0,0]);
 assert.equal(hasLogFoodSearchResults([]),false);
 const page=read('src/ui/LoggingModal.tsx');
 const shared=read('src/ui/SharedList.tsx');
 assert.match(page,/const allSearchSectionsEmpty=!!query\.trim\(\)&&!hasLogFoodSearchResults\(sections\)/);
 assert.match(page,/\{allSearchSectionsEmpty\?\s*<ListSearchEmptyState title="No Results Found"/);
 assert.match(page,/paddingBottom:\(allSearchSectionsEmpty\?taskDockEmptySearchClearance:\s*taskDockContentClearance\(searchInputHeight,composerStacked\)\)\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/\.\.\.\(allSearchSectionsEmpty\?\{flexGrow:1\}:\{\}\)/);
 assert.match(read('src/ui/taskDockGeometry.ts'),/export const taskDockEmptySearchClearance=taskDockScrollClearance/);
 assert.match(page,/sections\.map\(section=><View key=\{section\.key\}/);
 assert.match(shared,/export function ListSearchEmptyState/);
 assert.match(shared,/testID="shared-list-search-empty-state"/);
 assert.match(shared,/flex:1,alignItems:'center',justifyContent:'center'/);
 assert.doesNotMatch(shared.slice(shared.indexOf('export function ListSearchEmptyState'),shared.indexOf('/** Native-like centered empty content')),/<ListGroup|backgroundColor|onCreate/);
});

test('one persistent native iOS TextInput is vertically centered compact and adds exactly one line per wrap expanded',()=>{
 const page=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const geometry=read('src/ui/taskDockGeometry.ts');
 assert.equal((page.match(/testID="food-quick-search-input"/g)||[]).length,1);
 assert.equal((page.match(/testID="quick-add-dock"/g)||[]).length,1);
 assert.equal((page.match(/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/g)||[]).length,1);
 assert.match(page,/justifyContent:composerStacked\?'flex-start':'center'/);
 assert.match(page,/height:composerStacked\?searchInputHeight:quickSearchInputMinHeight/);
 const input=read('src/ui/GlassSearchInput.tsx');
 assert.match(page,/<GlassSearchInput testID="food-quick-search-input"/);
 assert.match(input,/textAlignVertical="top"/);
 assert.match(input,/ref=\{ref\} multiline/);
 assert.match(page,/scrollEnabled=\{composerStacked&&searchInputScrollEnabled\}/);
 assert.match(page,/const expandedMeasureWidth=quickSearchExpandedTextWidth\(composerWidth\)/);
 assert.match(page,/quickSearchInputGeometry\(event\.nativeEvent\.lines\)/);
 assert.match(page,/setSearchInputHeight\(previous=>previous===next\.height\?previous:next\.height\)/);
 assert.match(page,/setSearchInputScrollEnabled\(previous=>previous===next\.scrollEnabled\?previous:next\.scrollEnabled\)/);
 assert.match(page,/query\.endsWith\('\\n'\)\?query\+'\\u200b':query/);
 assert.match(page,/quickSearchNeedsExpandedComposer\(query,event\.nativeEvent\.lines,compactMeasureWidth\)/);
 assert.match(page,/paddingTop:composerStacked\?quickSearchEditorMetrics\.expandedTopInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(page,/paddingBottom:composerStacked\?quickSearchEditorMetrics\.expandedBottomInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(page,/paddingLeft:composerStacked\?quickSearchEditorMetrics\.expandedHorizontalInset:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(page,/testID="quick-search-action-row"/);
 assert.match(page,/composerStacked\?\{\}:\{position:'absolute'/);
 assert.match(input,/submitBehavior="blurAndSubmit"/);
 assert.match(page,/onFocus=\{\(\)=>\{setInputFocused\(true\)/);
 assert.match(page,/onChangeText=\{setSearchQuery\}/);
 assert.match(page,/paddingBottom:\(allSearchSectionsEmpty\?taskDockEmptySearchClearance:\s*taskDockContentClearance\(searchInputHeight,composerStacked\)\)\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} active=\{inputFocused\|\|browseScreen==='search'\} rootBottomInset=\{geometry.safeAreaBottom\}>/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardFocused,active\)/);
 assert.match(geometry,/export function quickSearchInputGeometry\(lines:/);
 assert.doesNotMatch(page,/onContentSizeChange=\{event=>setSearchInputHeight/);
 assert.doesNotMatch(page,/fontSize:15,lineHeight:21/);
 assert.doesNotMatch(page,/label="Expand"|label="Collapse"|expandComposer|composerExpanded/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|GlassSurface/);
});

test('centered no-results state suppresses only duplicate Ask and voice no-match statuses',()=>{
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
 assert.match(page,/const showLogFoodFeedback=shouldShowLogFoodFeedback\(message,screen,allSearchSectionsEmpty\)/);
 assert.match(page,/\{showLogFoodFeedback\?<Text accessibilityRole="alert"/);
 assert.match(page,/setMessage\(logFoodNoMatchFeedback\.ask\)/);
 assert.match(page,/resolution\.status==='ambiguous'\?'Choose the closest match in the library\.':logFoodNoMatchFeedback\.voice/);
 assert.match(page,/\{allSearchSectionsEmpty\?\s*<ListSearchEmptyState title="No Results Found"/);
 assert.doesNotMatch(page,/\{message\?<Text accessibilityRole="alert"/);
});
