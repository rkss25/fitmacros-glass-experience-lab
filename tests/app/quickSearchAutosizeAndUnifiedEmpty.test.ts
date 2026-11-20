import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Food} from '../../src/domain/types';
import {hasLogFoodSearchResults,logFoodSearchSections} from '../../src/domain/logFoodDiscovery';
import {quickSearchCompactTextWidth,quickSearchEditorMetrics,quickSearchNeedsExpandedComposer,quickSearchInputHeight,quickSearchInputMaxHeight,quickSearchInputMinHeight,
 taskDockContentClearance,taskDockScrollClearance,taskDockKeyboardPadding} from '../../src/ui/taskDockGeometry';

const read=(file:string)=>readFileSync(file,'utf8');
const food:Food={
 id:'own-apple',name:'Apple',subtitle:'',source:'Personal food',
 sourceUrl:'',barcode:null,per100:{calories:52,protein:0.3,carbohydrates:14,total_fat:0.2}
};

test('Quick Search input grows and shrinks with measured text while remaining inside a bounded floating dock',()=>{
 assert.equal(quickSearchInputMinHeight,44);
 assert.equal(quickSearchInputMaxHeight,132);
 assert.deepEqual(quickSearchEditorMetrics,{
  fontSize:18,lineHeight:26,compactVerticalInset:2,
  expandedTopInset:8,expandedBottomInset:2,
  expandedHorizontalInset:12,expandedActionGap:8
 });
 assert.equal(quickSearchInputHeight(0),44);
 assert.equal(quickSearchInputHeight(36),44);
 assert.equal(quickSearchInputHeight(73.1),74);
 assert.equal(quickSearchInputHeight(124),124);
 assert.equal(quickSearchInputHeight(500),132);
 assert.equal(quickSearchInputHeight(60),60,'Deleting text contracts the same composer');
 assert.equal(quickSearchInputHeight(NaN),44);
 assert.equal(taskDockContentClearance(44),taskDockScrollClearance);
 assert.equal(taskDockContentClearance(80),taskDockScrollClearance,'Compact mode keeps its original clearance');
 assert.equal(taskDockContentClearance(44,true),taskDockScrollClearance+58);
 assert.equal(taskDockContentClearance(80,true),taskDockScrollClearance+94);
 assert.equal(taskDockContentClearance(132,true),taskDockScrollClearance+146);
 assert.equal(taskDockContentClearance(44,false),taskDockScrollClearance,'Deleting back into compact mode reclaims the extra row');
 assert.equal(quickSearchCompactTextWidth(300,44),196);
 assert.equal(quickSearchCompactTextWidth(300,80),160);
 assert.equal(quickSearchCompactTextWidth(0,80),0);
 assert.equal(taskDockKeyboardPadding(),16,'Existing keyboard clearance must not change');
});

test('compact-width wrapping triggers two-row layout, deletion returns one row without hysteresis',()=>{
 const width=quickSearchCompactTextWidth(300,80);
 assert.equal(width,160);
 assert.equal(quickSearchNeedsExpandedComposer('',[],width),false);
 assert.equal(quickSearchNeedsExpandedComposer('Apple',[{width:42}],width),false);
 assert.equal(quickSearchNeedsExpandedComposer('Very long food name',[{width:90},{width:120}],width),true);
 assert.equal(quickSearchNeedsExpandedComposer('Long unbrokenword',[{width:180}],width),true,
  'A single unbreakable line that exceeds the available width also expands');
 assert.equal(quickSearchNeedsExpandedComposer('apple\npie',[{width:42}],width),true);
 assert.equal(quickSearchNeedsExpandedComposer('Apple',[{width:42}],width),false,
  'Deleting to fit the ORIGINAL inline width collapses');
 assert.equal(quickSearchNeedsExpandedComposer('Long', [{width:200}], 0),false,
  'A not-yet-measured screen never forces a false expansion');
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
 assert.match(page,/sections\.map\(section=><View key=\{section\.key\}/);
 assert.match(shared,/export function ListSearchEmptyState/);
 assert.match(shared,/testID="shared-list-search-empty-state"/);
 assert.match(shared,/flex:1,alignItems:'center',justifyContent:'center'/);
 assert.doesNotMatch(shared.slice(shared.indexOf('export function ListSearchEmptyState'),shared.indexOf('/** Native-like centered empty content')),/<ListGroup|backgroundColor|onCreate/);
});

test('one TextInput reflows from compact inline to full-width row above controls without losing identity',()=>{
 const page=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.equal((page.match(/testID="food-quick-search-input"/g)||[]).length,1);
 assert.equal((page.match(/testID="quick-add-dock"/g)||[]).length,1);
 assert.match(page,/multiline scrollEnabled=\{composerStacked&&searchInputHeight>=quickSearchInputMaxHeight\}/);
 assert.match(page,/onContentSizeChange=\{event=>setSearchInputHeight\(previous=>/);
 assert.match(page,/const next=quickSearchInputHeight\(event\.nativeEvent\.contentSize\.height\)/);
 assert.match(page,/height:composerStacked\?searchInputHeight:quickSearchInputMinHeight/);
 assert.match(page,/paddingTop:composerStacked\?quickSearchEditorMetrics\.expandedTopInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(page,/paddingBottom:composerStacked\?quickSearchEditorMetrics\.expandedBottomInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(page,/marginBottom:composerStacked\?quickSearchEditorMetrics\.expandedActionGap:0/);
 assert.match(page,/color:colors\.ink,fontSize:quickSearchEditorMetrics\.fontSize,/);
 assert.match(page,/lineHeight:quickSearchEditorMetrics\.lineHeight,paddingVertical:0/);
 assert.match(page,/style=\{\{width:compactMeasureWidth,fontSize:quickSearchEditorMetrics\.fontSize,/);
 assert.match(page,/lineHeight:quickSearchEditorMetrics\.lineHeight,color:colors\.ink/);
 assert.doesNotMatch(page,/fontSize:15,lineHeight:21/);

 assert.match(page,/const composerStacked=query\.length>0&&compactTextWraps/);
 assert.match(page,/const compactMeasureWidth=quickSearchCompactTextWidth\(composerWidth,trailingActionWidth\)/);
 assert.match(page,/onTextLayout=\{event=>\{/);
 assert.match(page,/quickSearchNeedsExpandedComposer\(query,event\.nativeEvent\.lines,compactMeasureWidth\)/);
 assert.match(page,/testID="quick-search-action-row"/);
 assert.match(page,/composerStacked\?\{\}:\{position:'absolute'/);
 assert.match(page,/paddingLeft:composerStacked\?quickSearchEditorMetrics\.expandedHorizontalInset:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(page,/paddingRight:composerStacked\?quickSearchEditorMetrics\.expandedHorizontalInset:Math\.max\(44,trailingActionWidth\)\+quickSearchComposerInset/);
 assert.equal((page.match(/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/g)||[]).length,1);
 assert.match(page,/submitBehavior="blurAndSubmit"/);
 assert.match(page,/style=\{\{flex:1,minHeight:controlSizes\.confirmation,/);
 assert.match(page,/testID="quick-add-dock" style=\{\{flexDirection:'row',alignItems:'flex-end'/);
 assert.doesNotMatch(page,/height:44,color:colors\.ink/);
 assert.doesNotMatch(page,/label="Expand"|label="Collapse"|expandComposer|composerExpanded/);
 assert.match(page,/setQuery\(''\);setCompactTextWraps\(false\);setSearchInputHeight\(quickSearchInputMinHeight\)/);
 assert.match(page,/onFocus=\{\(\)=>\{setInputFocused\(true\)/);
 assert.match(page,/onChangeText=\{setSearchQuery\}/);
 assert.match(page,/paddingBottom:taskDockContentClearance\(searchInputHeight,composerStacked\)/);
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets\.bottom\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|GlassSurface/);
});
