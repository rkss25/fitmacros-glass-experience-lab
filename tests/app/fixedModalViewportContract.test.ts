import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';
const src=(file:string)=>readFileSync(file,'utf8');
test('FixedModal remains 90% with central top-header visibility owner',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const chrome=src('src/ui/modalChromeVisibility.ts'),shell=src('src/ui/Shell.tsx');
 assert.match(modal,/sheetHeight=Math.round\(usable\*0\.90\)/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,true\)/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,false\)/);
 assert.match(chrome,/useSyncExternalStore/);
 assert.match(shell,/opacity:fixedModalHeaderHidden\?0:1/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(modal,/borderCurve:'continuous'/);
});
test('content-sized bottom task has NO scroll owner or fixed 650pt height',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/variant\?:'default'\|'bottom-task'/);
 assert.match(modal,/const taskRadius=34/);
 assert.match(modal,/maxHeight:height-insets.top-12/);
 assert.match(modal,/testID="bottom-task-header"/);
 assert.match(modal,/testID="bottom-task-confirm"/);
 assert.match(modal,/testID="bottom-task-unscrolled-content"/);
 assert.doesNotMatch(modal,/const taskHeight=|height:taskHeight/);
 const block=modal.slice(modal.indexOf('const taskBody='),modal.indexOf('const body='));
 assert.doesNotMatch(block,/ScrollView/);
 for(const file of ['src/ui/MealDestinationSheet.tsx','src/ui/GoToDateSheet.tsx','src/ui/CopyDaySheet.tsx']){
  assert.match(src(file),/bottom-task/,file);
  assert.doesNotMatch(src(file),/destination-calendar-card|<FixedModal/);
 }
 for(const month of ['2021-02','2026-10','2026-11','2026-12'])
  assert.equal(monthCells(month).length,42);
});
test('one shared Total card reuses Logs nutrient strip in Copy All / Copy Day',()=>{
 const sum=src('src/ui/LogTaskSummary.tsx');
 assert.match(sum,/<NutrientStrip nutrients=\{logTaskNutrients\(entries\)\}/);
 assert.match(sum,/<MatteAction label="View Details"/);
 assert.match(sum,/ordered\.filter\(entry=>entry.meal===meal\)/);
 assert.match(src('src/ui/MealDestinationSheet.tsx'),/<LogTaskSourceDetails entries=\{sourceEntries\}/);
 assert.match(src('src/ui/CopyDaySheet.tsx'),/<LogTaskSourceDetails entries=\{entries\}/);
});
