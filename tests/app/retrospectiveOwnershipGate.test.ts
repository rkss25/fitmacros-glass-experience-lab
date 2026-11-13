import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

/** Preserve shared action ownership and product behavior, never unapproved press animation syntax. */
test('text-only UI actions share a foreground-feedback owner',()=>{
 for(const [path,role] of [
  ['app/profile.tsx','Edit'],['app/onboarding.tsx','Skip to demo'],
  ['app/metric.tsx','contributors-view-toggle']
 ] as const)){
  const s=source(path);
  assert.match(s,/kind="text"/,path);
  assert.ok(s.includes(role),path);
 }
 assert.match(source('src/ui/MatteAction.tsx'),/kind==='text'/);
});
test('canonical choice and food result ownership remains shared across consumers',()=>{
 const kit=source('src/ui/kit.tsx');
 assert.match(kit,/export function FormGroupLabel/);
 assert.match(kit,/export function ChoiceOptions/);
 for(const [path,role] of [
  ['app/food-log.tsx','choose'],['app/(main)/library.tsx','browse'],['src/ui/LoggingModal.tsx','compact']
 ] as const)assert.ok(source(path).includes('<FoodResultContent presentation="'+role+'"'),path);
 for(const path of ['app/goals.tsx','app/profile.tsx','app/manual.tsx','app/onboarding.tsx']){
  assert.ok(source(path).includes('<ChoiceOptions'),path);
 }
});
test('destructive actions use the one guarded confirmation content and preserve save routes',()=>{
 const food=source('app/food-log.tsx'),manual=source('app/manual.tsx');
 const logging=source('src/ui/LoggingModal.tsx'),settings=source('app/settings.tsx');
 const library=source('src/ui/PersonalLibraryEditor.tsx');
 const shared=source('src/ui/ConfirmationActions.tsx');
 assert.match(shared,/createSubmissionGate/);
 for(const s of [food,settings,library])assert.match(s,/<ConfirmationActions/);
 assert.match(food,/confirmLabel=\{editing\?'Save changes':'Add to diary'\}/);
 assert.match(manual,/confirmLabel="Save manual food"/);
 assert.match(logging,/confirmLabel=\{screen==='review'\?'Confirm food log':'Save changes'\}/);
 assert.match(food,/<Button title="Delete this entry" kind="danger"/);
 assert.match(food,/<Button title="Find barcode"/);
});
