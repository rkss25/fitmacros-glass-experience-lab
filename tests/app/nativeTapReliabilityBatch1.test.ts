import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Meal} from '../../src/domain/types';
import {updateMealSelection} from '../../src/ui/mealSelection';

const all:Meal[]=['Breakfast','Lunch','Dinner','Snack'];

test('duplicate native selected events cannot undo an enabled source meal',()=>{
 const first=updateMealSelection(['Breakfast'],all,'Lunch',true,true);
 assert.deepEqual(first,['Breakfast','Lunch']);
 assert.deepEqual(updateMealSelection(first,all,'Lunch',true,true),first);
});
test('duplicate native deselected events cannot re-enable a removed meal',()=>{
 const first=updateMealSelection(['Breakfast','Lunch'],all,'Lunch',false,true);
 assert.deepEqual(first,['Breakfast']);
 assert.deepEqual(updateMealSelection(first,all,'Lunch',false,true),first);
});
test('single destination stays selected and can move to another meal',()=>{
 assert.deepEqual(updateMealSelection(['Breakfast'],all,'Breakfast',false,false),['Breakfast']);
 assert.deepEqual(updateMealSelection(['Breakfast'],all,'Dinner',true,false),['Dinner']);
});
test('Copy Day only permits existing source categories and retains option order',()=>{
 const available:Meal[]=['Lunch','Dinner'];
 assert.deepEqual(updateMealSelection(['Dinner'],available,'Breakfast',true,true),['Dinner']);
 assert.deepEqual(updateMealSelection(['Dinner'],available,'Lunch',true,true),['Lunch','Dinner']);
});
test('native Toggle selected boolean is forwarded through shared meal selection owner',()=>{
 const native=readFileSync('src/ui/NativeValueMenu.ios.tsx','utf8');
 const field=readFileSync('src/ui/MealChoiceField.tsx','utf8');
 const copy=readFileSync('src/ui/CopyDaySheet.tsx','utf8');
 const move=readFileSync('src/ui/MealDestinationSheet.tsx','utf8');
 assert.match(native,/onIsOnChange=\{nextSelected=>onSelect\(option\.value,nextSelected\)\}/);
 assert.match(field,/onSelect\(value,multiple\?nextSelected:true\)/);
 assert.match(field,/onPress=\{\(\)=>pick\(item\.value,multiple\?!isSelected:true\)\}/);
 for(const owner of [copy,move])assert.match(owner,/updateMealSelection\(/);
});
test('Go to Date updates selection without dismissing until the Close action',()=>{
 const source=readFileSync('src/ui/GoToDateSheet.tsx','utf8');
 assert.match(source,/const select=\(day:string\)=>/);
 assert.match(source,/const select=\(day:string\)=>\{\s*if\(visible\)onSelect\(day\);\s*\}/);
 assert.doesNotMatch(source,/onClose\(\);\s*onSelect\(day\)/);
 assert.match(source,/onClose=\{onClose\}/);
 assert.match(source,/onChange=\{dates=>\{if\(dates\[0\]\)select\(dates\[0\]\);\}\}/);
 assert.doesNotMatch(source,/setDraft|onConfirm=/);
});
