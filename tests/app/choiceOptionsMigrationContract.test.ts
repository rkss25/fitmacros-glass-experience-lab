import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');
test('single canonical choice row owns layout and delegates selected materials to Chip',()=>{
 const kit=src('src/ui/kit.tsx');
 assert.match(kit,/export function ChoiceOptions<T extends string\|number>/);
 assert.match(kit,/flexDirection:'row',flexWrap:wrap\?'wrap':undefined,gap:spacing.sm/);
 assert.match(kit,/<Chip key=\{String\(option\.value\)\} label=\{option\.label\}/);
 assert.match(kit,/selected=\{selected===option\.value\} onPress=\{\(\)=>onChange\(option\.value\)\}/);
 assert.match(kit,/<MatteAction label=\{label\} onPress=\{onPress\} immediate kind="chip"/);
 assert.doesNotMatch(kit,/ChoiceOptions[^]*?feedback="darken"/);
});
test('every equivalent choice-row consumer now uses the single shared owner',()=>{
 const requirements={
  'app/goals.tsx':2,
  'app/profile.tsx':2,
  'app/manual.tsx':1,
  'app/onboarding.tsx':4,
 };
 for(const [path,expected] of Object.entries(requirements)){
  const code=src(path);
  assert.equal((code.match(/<ChoiceOptions\b/g)||[]).length,expected,path);
  assert.doesNotMatch(code,/<Chip\b|\bChip,/,path);
  assert.doesNotMatch(code,/\.map\(.*=><Chip/,path);
 }
});
test('shared presets retain intended option labels and order',()=>{
 const presets=src('src/ui/choicePresets.ts');
 for(const token of [
  "value:'female',label:'Female'","value:'male',label:'Male'",
  "value:'sedentary',label:'Sedentary'","value:'light',label:'Light'",
  "value:'moderate',label:'Moderate'","value:'very',label:'Very Active'",
 ])assert.ok(presets.includes(token),token);
 const onboarding=src('app/onboarding.tsx');
 for(const phrase of ['Mostly seated','Lightly active','Moderately active','Very active'])
  assert.ok(onboarding.includes(phrase),phrase);
 assert.match(onboarding,/onChange=\{rate=>update\('weeklyPaceFraction',rate\)\}/);
 assert.match(onboarding,/weeklyPaceFraction:k==='lose'\?\.005:k==='gain'\?\.0025:0/);
 assert.match(onboarding,/finishOnboarding\(profile\);router\.replace\('\/today'\)/);
});
test('Profile, Goals, and Manual Food preserve domain updates and save entry identity',()=>{
 const profile=src('app/profile.tsx');
 const goals=src('app/goals.tsx');
 const manual=src('app/manual.tsx');
 assert.match(profile,/onChange=\{v=>update\('bmrCalculationSex',v\)\}/);
 assert.match(profile,/onChange=\{a=>update\('activity',a\)\}/);
 assert.match(goals,/onChange=\{changeGoal\}/);
 assert.match(goals,/onChange=\{a=>\{setProfile\(p=>\(\{\.\.\.p,activity:a\}\)\);setSaved\(false\);\}\}/);
 assert.match(manual,/onChange=\{setMeal\}/);
 assert.match(manual,/saveUserFood\(food\)/);
 assert.match(manual,/addEntry\(makeEntry\(food,g,meal,selectedDay,/);
});
