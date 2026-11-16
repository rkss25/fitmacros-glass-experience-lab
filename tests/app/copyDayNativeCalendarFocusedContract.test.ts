import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('Copy Meal restores Destination; Copy Day filters available source meals',()=>{
 const today=src('app/(main)/today.tsx');
 const copy=src('src/ui/CopyDaySheet.tsx');
 const meal=src('src/ui/MealDestinationSheet.tsx');
 const field=src('src/ui/MealChoiceField.tsx');
 assert.match(today,/const destinationMeals=destMeals/);
 assert.match(today,/entries.filter\(entry=>sourceMeals.includes\(entry.meal\)\)/);
 assert.doesNotMatch(meal,/copyAll\?|actualMeals=copyAll/);
 assert.match(meal,/<MealChoiceField label="Destination"/);
 assert.match(copy,/const available=meals.filter\(meal=>entries.some/);
 assert.match(copy,/useState<Meal\[\]>\(\(\)=>available\)/);
 assert.match(copy,/label="Source Meals"/);
 assert.doesNotMatch(copy,/allowAll|__all/);
 assert.match(copy,/selectedMeals.includes\(entry.meal\)/);
 assert.match(copy,/onCopy\(\[\.\.\.selectedDays\].sort\(\),\[\.\.\.selectedMeals\]\)/);
 assert.doesNotMatch(field,/value:'__all'|All Meals/);
 assert.match(field,/<NativeValueMenu<Meal>/);
 assert.match(field,/placement="anchored"/);
});
test('Go to Date and bulk-copy tasks share date selection and month/year navigation',()=>{
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 const ios=src('src/ui/DateCalendar.ios.tsx');
 const fallback=src('src/ui/DateCalendarFallback.tsx');
 assert.match(ios,/requireNativeViewManager<CalendarViewProps>\('FitmacrosCalendar'\)/);
 assert.match(swift,/Name\("FitmacrosCalendar"\)/);
 assert.match(swift,/onDatesChange\(\["dates": selected.sorted\(\)\]\)/);
 assert.doesNotMatch(ios,/DateCalendarFallback/);
 assert.match(ios,/native-calendar-module-unavailable/);
 assert.match(ios,/from '.\/DateCalendar.types'/);
 const podspec=src('modules/fitmacros-calendar/ios/FitmacrosCalendar.podspec');
 assert.match(podspec,/s\.name\s*=\s*'FitmacrosCalendar'/);
 assert.match(podspec,/s\.dependency 'ExpoModulesCore'/);
 assert.match(src('scripts/prepare-ios.cjs'),/FitmacrosCalendarModule/);
 assert.match(fallback,/monthCells\(month\)/);
 assert.match(fallback,/<MonthYearWheelPicker value=\{month\}/);
 assert.doesNotMatch(fallback,/TextInput|yearDraft/);
 for(const path of ['src/ui/CopyDaySheet.tsx','src/ui/MealDestinationSheet.tsx',
  'src/ui/GoToDateSheet.tsx'])assert.match(src(path),/<DateCalendar /);
});
test('Total expands inline and source data is untouched',()=>{
 const copy=src('src/ui/CopyDaySheet.tsx');
 const bulk=src('src/domain/mealBulk.ts');
 const summary=src('src/ui/LogTaskSummary.tsx');
 assert.match(copy,/<LogTaskTotal entries=/);
 assert.match(summary,/testID="task-source-total"/);
 assert.match(summary,/<LogTaskSourceDetails entries=\{entries\}/);
 assert.match(summary,/accessibilityState=\{\{expanded\}\}/);
 assert.match(summary,/<NutrientStrip nutrients=\{logTaskNutrients\(entries\)\}/);
 assert.match(bulk,/meal:entry.meal,nutrients:\{\.\.\.entry.nutrients\}/);
 assert.match(copy,/createSubmissionGate\(\)/);
 assert.doesNotMatch(copy,/showDetails|View Details|destinationMeals/);
});
test('Go to Date remains draft-only and Clear Day uses shared deletion controls',()=>{
 const go=src('src/ui/GoToDateSheet.tsx');
 const today=src('app/(main)/today.tsx');
 assert.match(go,/const \[draft,setDraft\]=useState\(selected\)/);
 assert.match(go,/onConfirm=\{\(\)=>\{onSelect\(draft\);onClose\(\);\}\}/);
 assert.match(go,/<GlassControl variant="solidAccent" label="Today"/);
 assert.match(today,/<FloatingModal visible=\{clearDayOpen\} title="Clear Day"/);
 assert.match(today,/<ConfirmationActions/);
 assert.match(today,/confirmLabel="Clear Day"/);
 assert.match(src('src/ui/ModalPresentation.tsx'),/<ConfirmationActions visible=\{discard&&visible\}/);
 assert.doesNotMatch(today,/backgroundColor:colors.danger/);
});
