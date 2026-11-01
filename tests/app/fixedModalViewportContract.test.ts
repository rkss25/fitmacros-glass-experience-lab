import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';

const src=(file:string)=>readFileSync(file,'utf8');
test('FixedModal is a 90% shared sheet with centrally hidden main header',()=>{
 const modal=src('src/ui/ModalPresentation.tsx'),chrome=src('src/ui/modalChromeVisibility.ts');
 const shell=src('src/ui/Shell.tsx');
 assert.match(modal,/sheetHeight=Math.round\(usable\*0\.90\)/);
 assert.doesNotMatch(modal,/0\.96|usable\*0\.95/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,true\)/);
 assert.match(modal,/setFixedModalHeaderHidden\(chromeToken.current,false\)/);
 assert.match(chrome,/useSyncExternalStore/);
 assert.match(shell,/opacity:fixedModalHeaderHidden\?0:1/);
 assert.match(modal,/paddingBottom:Math.max\(insets.bottom,8\)/);
 assert.match(modal,/scrollContent\?<ScrollView/);
});
test('one bottom-task FloatingModal owns four workflows and fixed internal scrolling',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 for(const file of ['src/ui/MealDestinationSheet.tsx','src/ui/GoToDateSheet.tsx','src/ui/CopyDaySheet.tsx'])
  assert.match(src(file),/FloatingModal variant="bottom-task"/,file);
 assert.match(modal,/variant\?:'default'\|'bottom-task'/);
 assert.match(modal,/const taskHeight=Math.min\(650,/);
 assert.match(modal,/testID="bottom-task-header"/);
 assert.match(modal,/testID="bottom-task-confirm"/);
 assert.match(modal,/style=\{\{flex:1\}\} contentContainerStyle=\{\{paddingBottom:spacing.md\}\}/);
 assert.doesNotMatch(src('src/ui/MealDestinationSheet.tsx'),/<FixedModal/);
 assert.doesNotMatch(src('src/ui/CopyDaySheet.tsx'),/<FixedModal/);
 for(const month of ['2021-02','2026-10','2026-11','2026-12'])
  assert.equal(monthCells(month).length,42);
});
test('Destination selection uses canonical one-card field with a trailing native menu',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const picker=src('src/ui/NativeDestinationMealPicker.ios.tsx');
 const native=src('src/ui/NativeValueMenu.ios.tsx');
 const form=src('src/ui/FormDropdowns.tsx');
 assert.match(sheet,/<SelectionField label="Destination"/);
 assert.match(sheet,/<NativeDestinationMealPicker/);
 assert.match(picker,/<NativeValueMenu/);
 assert.match(form,/<SelectionField label=\{label\}/);
 assert.match(form,/<NativeValueMenu/);
 assert.match(native,/<Menu label=\{<HStack/);
 assert.match(native,/chevron.up.chevron.down/);
 assert.match(native,/menuActionDismissBehavior\('disabled'\)/);
 assert.doesNotMatch(native,/RNHostView|<Popover|<FloatingModal/);
});
