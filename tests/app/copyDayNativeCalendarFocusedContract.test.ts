import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(file:string)=>readFileSync(file,'utf8');

test('Copy Day is second Logs action and preserves original meal snapshot',()=>{
 const today=src('app/(main)/today.tsx');
 const copy=src('src/ui/CopyDaySheet.tsx');
 const bulk=src('src/domain/mealBulk.ts');
 assert.match(today,/label:'Copy Day',Icon:Copy,systemImage:'doc.on.doc'/);
 assert.ok(today.indexOf("label:'Go to Date'")<today.indexOf("label:'Copy Day'"));
 assert.ok(today.indexOf("label:'Copy Day'")<today.indexOf("label:'Clear Day'"));
 assert.match(today,/<CopyDaySheet key=\{'copy-day-'\+selected\+'-'\+copyDayEpoch\}/);
 assert.match(today,/setCopyDayEpoch\(v=>v\+1\)/);
 assert.match(today,/copyDayEntriesForDates\(entries,days,selected\)/);
 assert.match(copy,/FloatingModal variant="bottom-task"/);
 assert.match(copy,/<DateCalendar multiple initialDay=\{sourceDay\}/);
 assert.match(copy,/testID="copy-day-food-preview"/);
 assert.match(copy,/meals.map\(meal=>/);
 assert.match(copy,/createSubmissionGate\(\)/);
 assert.match(copy,/confirmDisabled=\{!count\|\|saving\}/);
 assert.match(bulk,/meal:entry.meal,nutrients:\{\.\.\.entry.nutrients\}/);
 assert.doesNotMatch(copy,/destinationMeals|setSelectedMeals|onMove/);
});
test('native calendar adapter remains shared for single/multi date tasks',()=>{
 const native=src('src/ui/DateCalendar.ios.tsx');
 const fallback=src('src/ui/DateCalendarFallback.tsx');
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 assert.match(native,/datePickerStyle\('graphical'\)/);
 assert.match(native,/requireOptionalNativeModule\('FitmacrosCalendar'\)/);
 assert.match(swift,/MultiDatePicker\("Destination dates"/);
 assert.match(fallback,/monthCells\(month\)/);
 assert.match(src('src/ui/MealDestinationSheet.tsx'),/<DateCalendar multiple=\{copy\}/);
 assert.match(src('src/ui/GoToDateSheet.tsx'),/<DateCalendar multiple=\{false\}/);
});
test('Go to Date changes draft before Check and X cancels it',()=>{
 const go=src('src/ui/GoToDateSheet.tsx');
 assert.match(go,/const \[draft,setDraft\]=useState\(selected\)/);
 assert.match(go,/const cancel=\(\)=>\{setDraft\(selected\);onClose\(\);\}/);
 assert.match(go,/onConfirm=\{\(\)=>\{onSelect\(draft\);onClose\(\);\}\}/);
 assert.match(go,/onChange=\{dates=>\{if\(dates\[0\]\)setDraft\(dates\[0\]\);\}\}/);
 assert.match(go,/variant="bottom-task"/);
});
test('shared dropdown card is one row, native iOS value uses SwiftUI menu',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const field=src('src/ui/SelectionField.tsx');
 const native=src('src/ui/NativeValueMenu.ios.tsx');
 assert.match(sheet,/<SelectionField label="Destination"/);
 assert.match(field,/justifyContent:'space-between'/);
 assert.match(native,/<Menu label=\{<HStack/);
 assert.match(native,/menuStyle\('button'\),buttonStyle\('plain'\)/);
 assert.match(native,/menuActionDismissBehavior\('disabled'\)/);
 assert.doesNotMatch(native,/RNHostView|buttonStyle\('bordered'\)/);
});
