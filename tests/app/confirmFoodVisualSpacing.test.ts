import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(p:string)=>readFileSync(p,'utf8');

test('food summary and metadata share one grouped card inset without a second Favorite inset',()=>{
 const details=read('src/ui/FoodDetailsContent.tsx');
 const card=details.slice(details.indexOf('testID={summaryTestID}'),details.indexOf('<View style={{gap:spacing.xs}}>'));
 assert.match(card,/managerListRowStyle\(0\)/);
 assert.match(card,/paddingHorizontal:managerMenuRow\.horizontalInset,paddingTop:spacing\.md,gap:spacing\.xs/);
 assert.match(card,/Source: \{food\.source\}/);
 assert.equal((card.match(/paddingHorizontal/g)??[]).length,1);
 assert.doesNotMatch(card,/paddingBottom/);
 assert.match(card,/minHeight:44,flexDirection:'row',alignItems:'center',gap:managerMenuRow\.contentGap/);
 const log=read('src/ui/LoggingModal.tsx');
 const action=log.slice(log.indexOf('accessory={<MatteAction'),log.indexOf('<Star size={16}'));
 assert.match(action,/minWidth:44,minHeight:44/);
 assert.doesNotMatch(action,/paddingHorizontal/);
});
