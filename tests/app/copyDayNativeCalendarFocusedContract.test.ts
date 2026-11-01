import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('Copy All preserves source meal; single food still offers destination selection',()=>{
 const today=src('app/(main)/today.tsx');
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 assert.match(today,/const destinationMeals=choice.entryId\?destMeals:\[choice.meal\]/);
 assert.match(today,/copyMealEntriesForDestinations\(selectedFoods,days,destinationMeals,selected\)/);
 assert.match(sheet,/const copyAll=copy&&!single/);
 assert.match(sheet,/const actualMeals=copyAll\?\[sourceMeal\]:selectedMeals/);
 assert.match(sheet,/copyAll\?/);
 assert.match(sheet,/<LogTaskTotal entries=\{sourceEntries\}/);
 assert.match(sheet,/<SelectionField label="Destination" variant="outline"/);
 assert.match(sheet,/<NativeDestinationMealPicker/);
 assert.doesNotMatch(sheet,/destination-calendar-card|destination-count/);
});
test('all four date tasks use one calendar owner and selected blue circle',()=>{
 const ios=src('src/ui/DateCalendar.ios.tsx');
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 const fallback=src('src/ui/DateCalendarFallback.tsx');
 assert.match(ios,/requireNativeViewManager<CalendarViewProps>\('FitmacrosCalendar'\)/);
 assert.match(ios,/<NativeCalendar multiple=\{multiple\} dates=\{selectedDays\}/);
 assert.doesNotMatch(ios,/datePickerStyle|<DatePicker|MultiDateView/);
 assert.match(swift,/View\(FitmacrosCalendarView.self\)/);
 assert.match(swift,/Prop\("multiple"\)/);
 assert.match(swift,/ForEach\(Array\(visibleDates.enumerated\(\)\)/);
 assert.match(swift,/Circle\(\)\.fill\(blue\)/);
 assert.doesNotMatch(swift,/MultiDatePicker|DatePicker\("Destination dates"/);
 assert.match(fallback,/monthCells\(month\)/);
 assert.match(fallback,/selectionTone="accent"/);
 assert.match(src('src/ui/MealDestinationSheet.tsx'),/<DateCalendar multiple=\{copy\}/);
 assert.match(src('src/ui/CopyDaySheet.tsx'),/<DateCalendar multiple initialDay=\{sourceDay\}/);
 assert.match(src('src/ui/GoToDateSheet.tsx'),/<DateCalendar multiple=\{false\}/);
});
test('Copy Day keeps exact snapshots, compact Total and full source details',()=>{
 const copy=src('src/ui/CopyDaySheet.tsx');
 const bulk=src('src/domain/mealBulk.ts');
 assert.match(copy,/<LogTaskTotal entries=\{entries\}/);
 assert.match(copy,/<LogTaskSourceDetails entries=\{entries\}/);
 assert.match(copy,/testID="copy-day-food-preview"/);
 assert.match(copy,/createSubmissionGate\(\)/);
 assert.match(copy,/confirmDisabled=\{!count\|\|saving\}/);
 assert.match(bulk,/meal:entry.meal,nutrients:\{\.\.\.entry.nutrients\}/);
 assert.doesNotMatch(copy,/ScrollView|destinationMeals/);
});
test('Go to Date only commits Check and Today is accent glass',()=>{
 const go=src('src/ui/GoToDateSheet.tsx');
 assert.match(go,/const \[draft,setDraft\]=useState\(selected\)/);
 assert.match(go,/const cancel=\(\)=>\{setDraft\(selected\);onClose\(\);\}/);
 assert.match(go,/onConfirm=\{\(\)=>\{onSelect\(draft\);onClose\(\);\}\}/);
 assert.match(go,/<GlassControl variant="solidAccent" label="Today"/);
 assert.doesNotMatch(go,/<MatteAction/);
});
test('Clear Day is a compact floating confirmation, not a FixedModal',()=>{
 const today=src('app/(main)/today.tsx');
 assert.match(today,/<FloatingModal visible=\{clearDayOpen\} title="Clear Day"/);
 assert.doesNotMatch(today,/<FixedModal visible=\{clearDayOpen\}/);
 assert.match(today,/Confirm Clear Day/);
});
