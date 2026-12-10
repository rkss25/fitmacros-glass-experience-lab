import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(p,'utf8');
test('confirmation and discovery use the same shared grouped content row; Total uses the Logs owner',()=>{
 const details=read('src/ui/FoodDetailsContent.tsx');
 const card=details.slice(details.indexOf('<ListContentRow index={0} label="Total">'),details.indexOf('</ListGroup>',details.indexOf('<ListContentRow index={0} label="Total">')));
 assert.match(card,/<FoodEntryTotal count=\{reviewed.length\} nutrients=\{nutrients\} metricColumnWidth=\{metricColumnWidth\}/);
 assert.match(card,/<ListContentRow key=\{item.key\} index=\{index\+1\}/);
 assert.match(card,/<FoodEntryContent/);
 assert.doesNotMatch(card,/paddingHorizontal:|paddingTop:spacing.md|item.accessory|Source: \{/);
 const log=read('src/ui/FoodSearchResults.tsx');
 assert.match(log,/<ListContentRow index=\{index\} label=\{actionLabel\+' '\+food\.name\}/);
 assert.match(read('src/ui/MealSection.tsx'),/<FoodEntryTotal count=\{foods.length\}/);
 const list=read('src/ui/SharedList.tsx');
 assert.match(list,/if\(!onPress\)return <View testID=\{testID\} style=\{\{\.\.\.sharedListRowStyle\(index\)/);
 assert.match(list,/function ListContentRow[\s\S]*?\.\.\.sharedListRowStyle\(index\)/);
});
test('all top-level confirmations expose the same More actions and shared confirmation dialog',()=>{
 const details=read('src/ui/FoodDetailsContent.tsx');
 for(const action of ['portion','favorite','source','remove'])assert.ok(details.includes("{id:'"+action+"'"));
 assert.match(details,/title:'Source'/);
 assert.match(details,/title:favorited\?'Unfavorite':'Favorite'/);
 assert.match(read('src/ui/FoodPortionEditor.tsx'),/title=\{title\} titleAlign="left"/);
 assert.match(read('src/ui/FoodPortionEditor.tsx'),/<ConfirmationActions visible=\{visible\}/);
 assert.doesNotMatch(details,/showSource|accessory/);
 assert.doesNotMatch(read('src/ui/LoggingModal.tsx'),/accessory:<MatteAction|<Star size=/);
 assert.match(read('src/ui/NativeActionMenu.tsx'),/moreActionTitleHeight=26/);
});
