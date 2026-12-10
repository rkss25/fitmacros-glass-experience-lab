import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(p:string)=>readFileSync(p,'utf8');
test('shared food entry owns four rows, ConciergeBell serving glyph and full-width nutrient line',()=>{
 const row=src('src/ui/FoodEntryContent.tsx');
 const name=row.indexOf('testID="food-entry-name-row"');
 const detail=row.indexOf('testID="food-entry-detail-row"');
 const portion=row.indexOf('testID="food-entry-portion-row"');
 const nutrients=row.indexOf('testID="food-entry-nutrients-row"');
 assert.ok(name>=0&&name<detail&&detail<portion&&portion<nutrients);
 const fields=row.slice(portion,nutrients);
 assert.ok(fields.indexOf('<MetricGlyph metric="weight"')>=0&&fields.indexOf('<MetricGlyph metric="weight"')<fields.indexOf('<MetricGlyph metric="serving"'));
 assert.doesNotMatch(fields,/Utensils/);
 assert.match(row,/<NutrientStrip compact singleLine nutrients=/);
 assert.match(row,/minHeight:trailingAction\?moreActionTitleHeight:undefined/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/moreActionPlacement:ViewStyle=\{position:'absolute',right:0,top:-9,width:44,height:44\}/);
 assert.match(row,/columnWidth=\{columnWidth\}/);
 assert.equal((fields.match(/<MetricGlyph metric="(weight|serving)" size=\{19\} badge\/>/g)||[]).length,2);
 assert.match(src('src/ui/MetricGlyph.tsx'),/weight:Weight,serving:ConciergeBell/);
 assert.match(src('src/ui/MetricGlyph.tsx'),/<CircularMetricBadge/);
 assert.match(src('src/ui/tokens.ts'),/return macroColors\[metric as keyof typeof macroColors\]\?\?\(metric==='streak'\?'#C69B32':colors\.micro\);/);
 assert.match(src('src/ui/NutrientIcons.tsx'),/<CircularMetricBadge color=\{nutrientColors\[metric\]\}/);
 for(const path of ['src/ui/FoodResultContent.tsx','src/ui/MealSection.tsx','src/ui/FoodDetailsContent.tsx','src/ui/FoodPortionEditor.tsx']){
  assert.match(src(path),/<FoodEntryContent/);
  assert.match(src(path),/serving=\{/);
 }
 assert.match(src('src/ui/MealSection.tsx'),/<MoreActionLabel/);
});
test('every confirmation edits only individual portions in the shared floating editor',()=>{
 const details=src('src/ui/FoodDetailsContent.tsx');
 assert.match(details,/trailingAction=\{<NativeActionMenu/);
 assert.match(details,/<MoreActionLabel/);
 const editor=src('src/ui/FoodPortionEditor.tsx');
 const confirmation=details.slice(details.indexOf('export function ConfirmationContent'));
 assert.match(editor,/<FloatingModal visible=\{visible\} title=\{title\}/);
 assert.match(editor,/<FoodEntryContent name=\{name\} descriptor=\{descriptor\} grams=\{result.grams\} serving=\{parsePortion\(draft.serving\)\}/);
 assert.match(editor,/nutrients=\{result.nutrients\}/);
 assert.match(editor,/onApply\(draft\);close\(\)/);
 assert.match(editor,/<ConfirmationActions visible=\{visible\} confirmLabel=\{confirmLabel\}/);
 assert.match(editor,/cancelLabel="Cancel" confirmTone="accent"/);
 assert.match(editor,/<PortionFields portion=\{draft\}/);
 assert.ok(editor.indexOf('Set the weight per serving')>editor.indexOf('<PortionFields'));
 assert.doesNotMatch(editor,/ListGroup|FoodEntryTotal|message=\{item.food.name\}|trailingAction=|Total portion:/);
 assert.doesNotMatch(confirmation,/<PortionFields|portionControl|overall/);
 assert.match(confirmation,/const canRemove=items.length>1\|\|allowLastRemoval/);
 assert.match(confirmation,/disabled:!canRemove/);
 assert.match(confirmation,/if\(!canRemove\)return/);
 assert.match(confirmation,/allowLastRemoval=\{!!original\}/);
 const log=src('src/ui/LoggingModal.tsx'),bulk=src('src/ui/LogTaskSummary.tsx');
 assert.doesNotMatch(log+bulk,/useConfirmationPortion|overall\.valid|overall\.dirty/);
 assert.match(log,/const reviewInvalid=portions.length!==items.length/);
 assert.match(bulk,/valid:changes.length>0&&changes.every\(Boolean\)/);
 for(const path of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx'])
  assert.match(src(path),/<LogTaskTotal items=\{draft.items\}/);
});

 test('discovery reserves an equally sized detail line between title and metrics and diary uses meaningful descriptors',()=>{
 const row=src('src/ui/FoodEntryContent.tsx');
 const title=row.indexOf('testID="food-entry-name-row"'),detail=row.indexOf('testID="food-entry-detail-row"'),portion=row.indexOf('testID="food-entry-portion-row"');
 assert.ok(title<detail&&detail<portion);
 assert.match(row,/const discovery=resultDetail!==undefined/);
 assert.match(row,/detailHeight=Math.ceil\(16\*Math.max\(1,fontScale\)\)/);
 assert.match(row,/descriptor\|\|resultDetail/);
 assert.match(row,/discovery\?1:compactTextLineLimit/);
 assert.match(src('src/ui/FoodResultContent.tsx'),/resultDetail=\{qualifier\}/);
 assert.match(src('src/ui/PersonalLibraryEditor.tsx'),/<FoodResultContent/);
 assert.match(src('src/ui/DishIngredientsPanel.tsx'),/<AddIngredientSearch/);
 assert.match(src('src/ui/DishIngredientsPanel.tsx'),/<FoodPortionEditor/);
 assert.match(src('src/ui/AddIngredientSearch.tsx'),/<FoodSearchResults/);
 assert.match(src('src/ui/FoodSearchResults.tsx'),/context==='ingredient'/);
 });
