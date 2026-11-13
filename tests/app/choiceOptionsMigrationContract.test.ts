import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {defaultWeeklyPace,weeklyPaceChoices} from '../../src/ui/choicePresets';

const src=(path:string)=>readFileSync(path,'utf8');

/** Behavioral constraints, not unapproved button/animation source syntax. */
test('weekly pace presets use one shared domain-supported set in onboarding and Goals',()=>{
 assert.deepEqual(weeklyPaceChoices('lose').map(x=>x.value),[.0025,.005,.0075]);
 assert.deepEqual(weeklyPaceChoices('gain').map(x=>x.value),[.00125,.0025,.005]);
 assert.deepEqual(weeklyPaceChoices('maintain').map(x=>x.value),[0]);
 assert.equal(defaultWeeklyPace('lose'),.005);
 assert.equal(defaultWeeklyPace('gain'),.0025);
 assert.equal(defaultWeeklyPace('maintain'),0);
 const onboarding=src('app/onboarding.tsx'),goals=src('app/goals.tsx');
 for(const screen of [onboarding,goals]){
  assert.match(screen,/weeklyPaceChoices\(profile.goal\)/);
  assert.doesNotMatch(screen,/Weekly Weight Change \(%\).*keyboardType=/);
 }
});
test('the shared choice semantics still serve the form screens',()=>{
 const kit=src('src/ui/kit.tsx');
 assert.match(kit,/export function ChoiceOptions/);
 assert.match(kit,/selected=\{selected===option.value\}/);
 for(const path of ['app/onboarding.tsx','app/profile.tsx','app/goals.tsx','app/manual.tsx']){
  assert.match(src(path),/<ChoiceOptions/);
 }
});
test('Profile, Goals and Manual Food retain their save contracts',()=>{
 const profile=src('app/profile.tsx'),goals=src('app/goals.tsx'),manual=src('app/manual.tsx');
 assert.match(profile,/onChange=\{v=>update\('bmrCalculationSex',v\)\}/);
 assert.match(goals,/updateGoals\(draft,/);
 assert.match(manual,/saveUserFood\(food\)/);
 assert.match(manual,/addEntry\(makeEntry\(food,g,meal,selectedDay,/);
});
