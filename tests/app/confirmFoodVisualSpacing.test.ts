import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(p:string)=>readFileSync(p,'utf8');

test('Confirm Food summary uses the same horizontal inset as its Log Food source row',()=>{
 const details=read('src/ui/FoodDetailsContent.tsx');
 const card=details.slice(details.indexOf('return <View key={item.key}'),details.indexOf('</ListGroup>',details.indexOf('return <View key={item.key}')));
 assert.match(card,/<FoodEntryContent/);
 assert.match(card,/paddingHorizontal:groupedMenuRow\.horizontalInset,paddingTop:spacing\.md,paddingBottom:spacing\.sm,\s*gap:spacing\.xs/);
 assert.match(card,/Source: \{item\.food\.source\}/);
 assert.equal((card.match(/paddingHorizontal/g)??[]).length,1);
 assert.match(card,/minHeight:44,flexDirection:'row',alignItems:'center',gap:managerMenuRow\.contentGap/);
 const log=read('src/ui/LoggingModal.tsx');
 const result=log.slice(log.indexOf('function LogFoodResultRow('));
 assert.match(result,/<ListContentRow index=\{index\} label=\{'Review '\+food\.name\}/);
 const list=read('src/ui/SharedList.tsx');
 assert.match(list,/function sharedListRowStyle\([^)]*\):ViewStyle\{\s*return \{[^\n]*paddingHorizontal:groupedMenuRow\.horizontalInset/);
 assert.match(list,/function ListContentRow[\s\S]*?\.\.\.sharedListRowStyle\(index\)/);
 const action=log.slice(log.indexOf('accessory:<MatteAction'),log.indexOf('<Star size={16}'));
 assert.match(action,/minWidth:44,minHeight:44/);
 assert.doesNotMatch(action,/paddingHorizontal/);
});
