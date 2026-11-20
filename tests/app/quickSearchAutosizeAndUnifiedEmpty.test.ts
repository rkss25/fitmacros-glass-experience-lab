import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Food} from '../../src/domain/types';
import {hasLogFoodSearchResults,logFoodSearchSections} from '../../src/domain/logFoodDiscovery';
import {quickSearchInputHeight,quickSearchInputMaxHeight,quickSearchInputMinHeight,
 taskDockContentClearance,taskDockScrollClearance,taskDockKeyboardPadding} from '../../src/ui/taskDockGeometry';

const read=(file:string)=>readFileSync(file,'utf8');
const food:Food={
 id:'own-apple',name:'Apple',subtitle:'',source:'Personal food',
 sourceUrl:'',barcode:null,per100:{calories:52,protein:0.3,carbohydrates:14,total_fat:0.2}
};

test('Quick Search input grows and shrinks with measured text while remaining inside a bounded floating dock',()=>{
 assert.equal(quickSearchInputMinHeight,44);
 assert.equal(quickSearchInputMaxHeight,132);
 assert.equal(quickSearchInputHeight(0),44);
 assert.equal(quickSearchInputHeight(36),44);
 assert.equal(quickSearchInputHeight(73.1),74);
 assert.equal(quickSearchInputHeight(124),124);
 assert.equal(quickSearchInputHeight(500),132);
 assert.equal(quickSearchInputHeight(60),60,'Deleting text contracts the same composer');
 assert.equal(quickSearchInputHeight(NaN),44);
 assert.equal(taskDockContentClearance(44),taskDockScrollClearance);
 assert.equal(taskDockContentClearance(80),taskDockScrollClearance+36);
 assert.equal(taskDockContentClearance(132),taskDockScrollClearance+88);
 assert.equal(taskDockContentClearance(44),taskDockScrollClearance,'Results regain space on deletion');
 assert.equal(taskDockKeyboardPadding(),16,'Existing keyboard clearance must not change');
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

test('one multiline TextInput controls dock height without an expansion button or alternate search component',()=>{
 const page=read('src/ui/LoggingModal.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.equal((page.match(/testID="food-quick-search-input"/g)||[]).length,1);
 assert.equal((page.match(/testID="quick-add-dock"/g)||[]).length,1);
 assert.match(page,/multiline scrollEnabled=\{searchInputHeight>=quickSearchInputMaxHeight\}/);
 assert.match(page,/onContentSizeChange=\{event=>setSearchInputHeight\(previous=>/);
 assert.match(page,/const next=quickSearchInputHeight\(event\.nativeEvent\.contentSize\.height\)/);
 assert.match(page,/height:searchInputHeight,color:colors\.ink/);
 assert.match(page,/submitBehavior="blurAndSubmit"/);
 assert.match(page,/style=\{\{flex:1,minHeight:controlSizes\.confirmation,/);
 assert.match(page,/testID="quick-add-dock" style=\{\{flexDirection:'row',alignItems:'flex-end'/);
 assert.doesNotMatch(page,/height:44,color:colors\.ink/);
 assert.doesNotMatch(page,/label="Expand"|label="Collapse"|expandComposer|composerExpanded/);
 assert.match(page,/setQuery\(''\);setSearchInputHeight\(quickSearchInputMinHeight\)/);
 assert.match(page,/onFocus=\{\(\)=>\{setInputFocused\(true\)/);
 assert.match(page,/onChangeText=\{setSearchQuery\}/);
 assert.match(page,/paddingBottom:taskDockContentClearance\(searchInputHeight\)/);
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets\.bottom\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|GlassSurface/);
});
