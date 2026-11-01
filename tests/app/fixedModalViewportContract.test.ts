import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';
const src=(file:string)=>readFileSync(file,'utf8');
test('FixedModal remains 90% with its existing shared top-header lifecycle',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const chrome=src('src/ui/modalChromeVisibility.ts');
 assert.match(modal,/sheetHeight=Math.round\(usable\*0\.90\)/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,true\)/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,false\)/);
 assert.match(chrome,/useSyncExternalStore/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(modal,/borderCurve:'continuous'/);
});
test('bottom tasks use canonical glass, real native tab hiding and bounded scroll',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const nativeTabs=src('app/(main)/_layout.ios.tsx');
 const chrome=src('src/ui/modalChromeVisibility.ts');
 assert.match(modal,/variant\?:'default'\|'bottom-task'/);
 assert.match(modal,/const taskRadius=Math.min/);
 assert.match(modal,/testID="bottom-task-header"/);
 assert.match(modal,/testID="bottom-task-scroll-content"/);
 assert.match(modal,/height:taskHeight/);
 assert.match(modal,/onContentSizeChange={handleTaskContentSize}/);
 assert.match(modal,/scrollToEnd/);
 assert.doesNotMatch(modal,/bottom-task-tab-occlusion|bottom-task-unscrolled-content/);
 assert.match(nativeTabs,/hidden=\{taskPresented\}/);
 assert.match(chrome,/useBottomTaskTabHidden/);
 assert.match(modal,/setBottomTaskTabHidden\(bottomTaskToken.current,false\)/);
 for(const file of ['src/ui/MealDestinationSheet.tsx',
  'src/ui/GoToDateSheet.tsx','src/ui/CopyDaySheet.tsx'])
  assert.match(src(file),/variant="bottom-task"/);
 for(const month of ['2021-02','2026-10','2026-11','2026-12'])
  assert.equal(monthCells(month).length,42);
});
test('Total is inline and uses the same Logs nutrient strip',()=>{
 const sum=src('src/ui/LogTaskSummary.tsx');
 assert.match(sum,/<NutrientStrip nutrients=\{logTaskNutrients\(entries\)\}/);
 assert.match(sum,/<LogTaskSourceDetails entries=\{entries\}/);
 assert.match(sum,/const \[expanded,setExpanded\]=useState\(false\)/);
 assert.match(sum,/borderColor:colors.line,borderRadius:radii.field/);
 assert.match(sum,/onExpand\?:\(\)=>void/);
});
