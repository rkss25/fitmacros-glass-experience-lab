import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const code=(path:string)=>readFileSync(path,'utf8');

test('every meal task uses the one canonical field and native menu owner',()=>{
 const field=code('src/ui/MealChoiceField.tsx');
 const day=code('src/ui/CopyDaySheet.tsx');
 const destination=code('src/ui/MealDestinationSheet.tsx');
 assert.ok(day.includes('<MealChoiceField label="Source Meals"'));
 assert.ok(destination.includes('<MealChoiceField label="Destination"'));
 assert.ok(destination.includes('multiple={copy}'));
 assert.ok(day.includes('multiple onSelect={selectMeal}'));
 assert.equal(field.split('<SelectionField ').length-1,1);
 assert.equal(field.split('<NativeValueMenu<Meal>').length-1,1);
 assert.equal(field.split('placement="anchored"').length-1,1);
 assert.ok(!field.includes('NativeDestinationMealPicker'));
 assert.ok(!existsSync('src/ui/NativeDestinationMealPicker.ios.tsx'));
 assert.ok(!existsSync('src/ui/NativeDestinationMealPicker.tsx'));
});
test('single and multiple native menu rows share compact native checkmarks',()=>{
 const native=code('src/ui/NativeValueMenu.ios.tsx');
 assert.ok(native.includes('options.map(option=><Toggle key={option.value} label={option.label}'));
 assert.ok(native.includes('isOn={selected.includes(option.value)}'));
 assert.ok(native.includes('onIsOnChange'));
 assert.ok(native.includes("menuActionDismissBehavior(multiple?'disabled':'enabled')"));
 assert.ok(!native.includes('systemImage={selected.includes'));
 assert.ok(!native.includes('options.map(option=>multiple?'));
});
test('both iOS and fallback receive one option list and selection state',()=>{
 const field=code('src/ui/MealChoiceField.tsx');
 assert.ok(field.includes('const choices=options.map'));
 assert.ok(!field.includes('const chosen:'));
 assert.ok(field.includes('options={choices} multiple={multiple}'));
 assert.ok(field.includes('choices.map(item=>'));
 assert.ok(field.includes('selected.includes(item.value)'));
 assert.ok(field.includes('accessibilityState={{selected:isSelected}}'));
});
test('Copy Day filters available source meals; Copy and Move retain destinations',()=>{
 const day=code('src/ui/CopyDaySheet.tsx');
 const bulk=code('src/ui/MealDestinationSheet.tsx');
 assert.ok(day.includes('const available=meals.filter(meal=>entries.some(entry=>entry.meal===meal))'));
 assert.ok(day.includes('useState<Meal[]>(()=>available)'));
 assert.ok(!day.includes("meal==='__all'"));
 assert.ok(day.includes('const source=entries.filter(entry=>selectedMeals.includes(entry.meal))'));
 assert.ok(!day.includes('allowAll'));
 assert.ok(bulk.includes('mealOptions=defaultMeals'));
 assert.ok(bulk.includes("const copy=mode==='copy'"));
 assert.ok(bulk.includes('setSelectedMeals(previous=>updateMealSelection(previous,mealOptions,meal,nextSelected,copy))'));
 assert.ok(bulk.includes('const gate=useRef(createSubmissionGate())'));
});

test('Copy Day has only populated meal options and no select-all menu command',()=>{
 const field=code('src/ui/MealChoiceField.tsx');
 const copy=code('src/ui/CopyDaySheet.tsx');
 assert.ok(!field.includes('__all'));
 assert.ok(!field.includes("label:'All Meals'"));
 assert.ok(!copy.includes('allowAll'));
 assert.ok(!copy.includes('All available meals'));
 assert.ok(field.includes('choices=options.map'));
});
test('native popup measures its actual containing task field',()=>{
 const field=code('src/ui/MealChoiceField.tsx');
 const native=code('src/ui/NativeValueMenu.ios.tsx');
 assert.ok(field.includes('onLayout={event=>'));
 assert.ok(field.includes('fieldContentWidth={fieldContentWidth}'));
 assert.ok(native.includes('fieldContentWidth??'));
 assert.ok(native.includes('menuActionDismissBehavior'));
});
