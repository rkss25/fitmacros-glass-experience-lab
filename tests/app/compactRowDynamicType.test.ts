import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('compact layout stays pinned at default type, but navigation text can wrap at larger type',()=>{
 const s=source('src/ui/SharedList.tsx');
 const row=s.slice(s.indexOf('export function ListRow'),s.indexOf('export function ListValueRow'));
 assert.match(row,/const \{fontScale\}=useWindowDimensions\(\)/);
 assert.match(row,/const lineLimit=compactTextLineLimit\(fontScale,1\)/);
 assert.equal((row.match(/numberOfLines=\{lineLimit\}/g)||[]).length,2);
 assert.match(s,/minHeight:groupedMenuRow\.minHeight/);
});

test('food names adapt without altering the approved nutrient strip or its original touch owner',()=>{
 const s=source('src/ui/FoodEntryContent.tsx');
 assert.match(s,/const \{fontScale\}=useWindowDimensions\(\)/);
 assert.match(s,/numberOfLines=\{compactTextLineLimit\(fontScale,2\)\}/);
 assert.match(s,/<NutrientStrip compact singleLine nutrients=\{nutrients\}/);
 assert.match(s,/width:'100%',minHeight:88/);
 assert.match(s,/\.\.\.foodEntryRowLayout,minHeight:74/);
});

test('line limits yield to the system font scale but preserve both compact defaults',async()=>{
 const {compactTextLineLimit}=await import('../../src/ui/compactTextLineLimit');
 assert.equal(compactTextLineLimit(0.9,1),1);
 assert.equal(compactTextLineLimit(1,2),2);
 assert.equal(compactTextLineLimit(1.07,1),undefined);
 assert.equal(compactTextLineLimit(2,2),undefined);
});
