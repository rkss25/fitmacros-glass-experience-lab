import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');
test('data provider owns one serialized durable upsert for generated and persisted log IDs',()=>{
 const data=src('src/data/demo.tsx');
 assert.match(data,/import \{upsertStoredEntries,visibleDiaryEntries\} from '\.\/diaryEntries'/);
 assert.match(data,/visibleDiaryEntries\(state,history\)/);
 assert.match(data,/const saveEditedEntries=\(changes:LogEntry\[\]\):Promise<void>=>/);
 assert.match(data,/entries:upsertStoredEntries\(state\.entries,changes\)/);
 assert.match(data,/const durable=saveChain\.current\.then\(\(\)=>AsyncStorage\.setItem\(KEY,JSON\.stringify\(next\)\)\)/);
 assert.match(data,/return durable\.then\(\(\)=>\{/);
 assert.match(data,/setState\(current=>\(\{\.\.\.current,entries:upsertStoredEntries\(current\.entries,changes\)\}\)\)/);
 assert.match(data,/updateEntry:entry=>saveEditedEntries\(\[entry\]\)/);
 assert.match(data,/updateEntries:entries=>saveEditedEntries\(entries\)/);
 assert.doesNotMatch(data,/const replacements=new Map\(entries|void updateEntries\(/);
});
test('Food Search and Food Details do not dismiss on failed async writes or duplicate save gestures',()=>{
 const search=src('app/food-log.tsx');
 const details=src('src/ui/FoodDetailsSheet.tsx');
 for(const content of [search,details]){
  assert.match(content,/const savePending=useRef\(false\)/);
  assert.match(content,/if\(savePending\.current\)return|if\(!selected\|\|savePending\.current\)return/);
  assert.match(content,/savePending\.current=true;setSaving\(true\)/);
  assert.match(content,/confirmDisabled=\{[^}]*\bsaving\b[^}]*\}/);
  assert.match(content,/finally\{savePending\.current=false;setSaving\(false\);\}/);
 }
 assert.match(search,/await updateEntry\(editing&&n===editing\.grams\?\{\.\.\.entry,nutrients:editing\.nutrients\}:entry\);\s*done\(\)/);
 assert.doesNotMatch(search,/if\(editing\)updateEntry\(entry\);else addEntry\(entry\)/);
 assert.match(details,/try\{await onSave\(/);
 assert.match(details,/catch\{setError\('Could not save this edit\. Try again\.'\)/);
});
test('Move acknowledges successful storage only, and an error leaves the destination sheet open',()=>{
 const today=src('app/(main)/today.tsx');
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 assert.match(today,/const performMove=async\(/);
 assert.match(today,/await updateEntries\(source\);\s*setCopyFeedback\(/);
 assert.doesNotMatch(today,/void updateEntries\(source\)/);
 assert.match(sheet,/onMove\?:\(day:string,meal:Meal\)=>void\|Promise<void>/);
 assert.match(sheet,/await gate\.current\.run\(\(\)=>copy\?/);
 assert.match(sheet,/onMove\?\.\(chosenDay,chosenMeal\)/);
 assert.match(sheet,/copy\?'Could not copy entries\. Try again\.':'Could not move entries\. Try again\.'/);
 assert.match(sheet,/confirmDisabled=\{!valid\|\|saving\}/);
 assert.match(sheet,/<Text accessibilityRole="alert"/);
 assert.match(sheet,/setSaving\(true\);setError\(''\)/);
 assert.match(sheet,/gate\.current\.run/);
});
