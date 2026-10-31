import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');
test('retire one-use-per-role wrapper instead of silently changing interaction contracts',()=>{
 const kit=source('src/ui/kit.tsx');
 const profile=source('app/profile.tsx');
 const onboarding=source('app/onboarding.tsx');
 assert.doesNotMatch(kit,/\bTextAction(?:Role)?\b|inlineTextAction|quietTextAction/);
 assert.doesNotMatch(profile,/<TextAction\b/);
 assert.doesNotMatch(onboarding,/<TextAction\b/);
 assert.match(profile,/<MatteAction kind="row" immediate label=\{\(open\?'Done editing ':'Edit '\)\+section\}/);
 assert.match(profile,/minWidth:44,minHeight:44,borderRadius:12/);
 assert.match(profile,/onPress=\{toggle\}/);
 assert.match(onboarding,/<Pressable onPress=\{\(\)=>\{enterDemo\(\);router\.replace\('\/today'\)\}\}/);
 assert.match(onboarding,/pressFeedback\(pressed,'control'\)/);
 const motion=source('src/ui/interactionMotion.ts');
 assert.match(motion,/opacity:pressed\?pressedOpacity:1/);
});
test('keep genuinely reused shared owners, instead of replacing them with another wrapper',()=>{
 const kit=source('src/ui/kit.tsx');
 assert.match(kit,/export function FormGroupLabel/);
 assert.match(kit,/export function ChoiceOptions/);
 for(const [path,role] of [
  ['app/food-log.tsx','choose'],['app/(main)/library.tsx','browse'],['src/ui/LoggingModal.tsx','compact']
 ] as const){
  assert.ok(source(path).includes('<FoodResultContent presentation="'+role+'"'),path);
 }
 for(const [path,count] of [
  ['app/goals.tsx',2],['app/profile.tsx',2],['app/manual.tsx',1],['app/onboarding.tsx',4]
 ] as const){
  assert.equal((source(path).match(/<ChoiceOptions\b/g)||[]).length,count,path);
 }
});
test('preserve unique actions and one Check per editable FixedModal',()=>{
 const food=source('app/food-log.tsx');
 const manual=source('app/manual.tsx');
 const logging=source('src/ui/LoggingModal.tsx');
 assert.match(food,/confirmLabel=\{editing\?'Save changes':'Add to diary'\}/);
 assert.match(manual,/confirmLabel="Save manual food"/);
 assert.match(logging,/confirmLabel=\{screen==='review'\?'Confirm food log':'Save changes'\}/);
 assert.doesNotMatch(food,/testID="save-food"/);
 assert.doesNotMatch(manual,/testID="save-manual-food"/);
 assert.doesNotMatch(logging,/testID="logging-confirm-save"/);
 assert.match(food,/<Button title="Delete this entry" kind="danger"/);
 assert.match(food,/<Button title="Find barcode"/);
 assert.match(source('app/profile.tsx'),/<Button title="Save Profile Changes"/);
 assert.match(source('app/settings.tsx'),/Confirm Reset Demo Data/);
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/<GlassControl variant="solidAccent"[\s\S]*?testID="fixed-modal-confirm"/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\}/);
});
