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
 assert.ok(fields.indexOf('<MetricGlyph metric="weight"')>=0&&fields.indexOf('<MetricGlyph metric="weight"')<fields.indexOf('<MetricGlyph metric="serving"'));
 assert.doesNotMatch(fields,/Utensils/);
 assert.match(row,/<NutrientStrip compact singleLine nutrients=/);
 assert.match(row,/minHeight:trailingAction\?moreActionTitleHeight:undefined/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/moreActionPlacement:ViewStyle=\{position:'absolute',right:0,top:-9,width:44,height:44\}/);
 assert.match(row,/columnWidth=\{columnWidth\}/);
 assert.equal((fields.match(/<MetricGlyph metric="(weight|serving)" size=\{19\} badge\/>/g)||[]).length,2);
 assert.match(src('src/ui/MetricGlyph.tsx'),/weight:Weight,serving:NumbersGlyph/);
 assert.match(src('src/ui/MetricGlyph.tsx'),/<CircularMetricBadge/);
 assert.match(src('src/ui/NutrientIcons.tsx'),/<CircularMetricBadge color=\{nutrientColors\[metric\]\}/);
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
 assert.match(details,/<ConfirmationActions visible=\{visible\} message=\{item.food.name\} confirmLabel="Apply"/);
 assert.match(details,/cancelLabel="Cancel" confirmTone="accent"/);
 assert.doesNotMatch(src('src/ui/ModalPresentation.tsx'),/floating-editor-header|floating-editor-confirm/);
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
