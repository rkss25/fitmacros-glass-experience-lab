import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(file:string)=>readFileSync(file,'utf8');

test('Copy Day is second Logs action and duplicates original meal snapshots only',()=>{
 const today=src('app/(main)/today.tsx');
 const copy=src('src/ui/CopyDaySheet.tsx');
 const bulk=src('src/domain/mealBulk.ts');
 assert.match(today,/label:'Copy Day',Icon:Copy,systemImage:'doc.on.doc'/);
 assert.ok(today.indexOf("label:'Go to Date'")<today.indexOf("label:'Copy Day'"));
 assert.ok(today.indexOf("label:'Copy Day'")<today.indexOf("label:'Clear Day'"));
 assert.match(today,/<CopyDaySheet key=\{'copy-day-'\+selected\}/);
 assert.match(today,/copyDayEntriesForDates\(entries,days,selected\)/);
 assert.match(copy,/<DateCalendar multiple initialDay=\{sourceDay\}/);
 assert.match(copy,/testID="copy-day-food-preview"/);
 assert.match(copy,/meals.map\(meal=>/);
 assert.match(copy,/const foods=sorted.filter\(entry=>entry.meal===meal\)/);
 assert.match(copy,/createSubmissionGate\(\)/);
 assert.match(copy,/confirmDisabled=\{!count\|\|saving\}/);
 assert.match(bulk,/meal:entry.meal,nutrients:\{\.\.\.entry.nutrients\}/);
 assert.doesNotMatch(copy,/destinationMeals|setSelectedMeals|onMove/);
});
test('iOS uses native single and multi-date selectors, with safe bridge fallback',()=>{
 const native=src('src/ui/DateCalendar.ios.tsx');
 const fallback=src('src/ui/DateCalendarFallback.tsx');
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 const config=JSON.parse(src('modules/fitmacros-calendar/expo-module.config.json'));
 assert.deepEqual(config.apple.modules,['FitmacrosCalendarModule']);
 assert.match(native,/datePickerStyle\('graphical'\)/);
 assert.match(native,/requireOptionalNativeModule\('FitmacrosCalendar'\)/);
 assert.match(native,/requireNativeViewManager<MultiProps>\('FitmacrosCalendar'\)/);
 assert.match(native,/if\(!MultiDateView\)return <DateCalendarFallback/);
 assert.match(swift,/MultiDatePicker\("Destination dates"/);
 assert.match(swift,/Events\("onDatesChange"\)/);
 assert.match(swift,/Prop\("dates"\)/);
 assert.match(swift,/model.setFromReact\(dates\)/);
 assert.match(fallback,/monthCells\(month\)/);
 assert.match(src('src/ui/MealDestinationSheet.tsx'),/<DateCalendar multiple=\{copy\}/);
 assert.match(src('src/ui/GoToDateSheet.tsx'),/<DateCalendar multiple=\{false\}/);
});
test('Destination is static while value alone is the native Menu trigger',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const picker=src('src/ui/NativeDestinationMealPicker.ios.tsx');
 assert.match(sheet,/>Destination<\/Text>/);
 assert.match(sheet,/<NativeDestinationMealPicker selectedTitle=\{selectedTitle\}/);
 assert.match(picker,/ChevronsUpDown/);
 assert.match(picker,/menuStyle\('button'\),buttonStyle\('plain'\),menuIndicator\('hidden'\)/);
 assert.match(picker,/menuActionDismissBehavior\('disabled'\)/);
 assert.doesNotMatch(picker,/fixedModalCardSurface|<Popover|<MatteAction|buttonStyle\('bordered'\)/);
});
test('FixedModal covers underlying header with adaptive native corners without changing actions',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/Platform.OS==='ios'\?0\.96:0\.95/);
 assert.match(modal,/const topRadius=Platform.OS==='ios'\?Math.max\(38/);
 assert.match(modal,/borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\}/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/paddingTop:contentInset,flexGrow:1/);
 assert.doesNotMatch(modal,/Platform.OS==='ios' \? 0\.90 : 0\.95/);
});
