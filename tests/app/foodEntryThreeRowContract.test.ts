import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');
test('shared food entry owns three rows, numeric serving glyph and full-width nutrient line',()=>{
 const row=src('src/ui/FoodEntryContent.tsx');
 const name=row.indexOf('testID="food-entry-name-row"');
 const portion=row.indexOf('testID="food-entry-portion-row"');
 const nutrients=row.indexOf('testID="food-entry-nutrients-row"');
 assert.ok(name>=0&&name<portion&&portion<nutrients);
 const fields=row.slice(portion,nutrients);
 assert.ok(fields.indexOf('<Weight ')<fields.indexOf('<NumbersGlyph '));
 assert.doesNotMatch(fields,/Utensils/);
 assert.match(row,/<NutrientStrip compact singleLine nutrients=/);
 assert.match(row,/position:'absolute',right:0,top:0,width:44,height:44/);
 for(const path of ['src/ui/FoodResultContent.tsx','src/ui/MealSection.tsx','src/ui/FoodDetailsContent.tsx']){
  assert.match(src(path),/<FoodEntryContent/);
  assert.match(src(path),/serving=\{/);
 }
 assert.match(src('src/ui/MealSection.tsx'),/<MoreActionLabel/);
});
test('individual pending edit lives in a floating editor; the shared confirmation controls scale the selected set',()=>{
 const details=src('src/ui/FoodDetailsContent.tsx');
 assert.match(details,/trailingAction=\{<NativeActionMenu/);
 assert.match(details,/<MoreActionLabel/);
 assert.match(details,/<FloatingModal visible=\{visible\} title="Edit Portion"/);
 assert.match(details,/item.onPortionChange\(draft\);close\(\)/);
 assert.match(details,/portion=\{portionControl.portion\} onChange=\{portionControl.onChange\}/);
 assert.doesNotMatch(details,/singleEditor|editing===item.key&&<View/);
 const log=src('src/ui/LoggingModal.tsx');
 const bulk=src('src/ui/LogTaskSummary.tsx');
 assert.match(log,/useConfirmationPortion\(reviewItems,/);
 assert.match(log,/const reviewInvalid=!overall.valid/);
 assert.match(bulk,/useConfirmationPortion\(items,/);
 assert.match(bulk,/valid:overall.valid&&/);
 for(const path of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx'])
  assert.match(src(path),/<LogTaskTotal items=\{draft.items\} overall=\{draft.overall\}/);
});
