import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');
test('form group headings share the existing field-label typography owner',()=>{
 const kit=source('src/ui/kit.tsx');
 assert.ok(kit.includes('export function FormGroupLabel('));
 assert.ok(kit.includes('<FormGroupLabel>{label}</FormGroupLabel>'));
 // A semantic owner must exist; historic numeric weight is not an approved rule.
 assert.match(kit,/fieldLabel:\{fontSize:\d+,/);
 assert.ok(kit.includes('<Text style={[styles.fieldLabel,{color:colors.ink}]}'));
 assert.ok(kit.includes('<FormGroupLabel>{label}</FormGroupLabel>'));
 for(const [path,labels] of [
  ['app/goals.tsx',['Primary Goal']],
  ['app/profile.tsx',['BMR Calculation Sex','Activity Level']],
  ['app/manual.tsx',['Meal']],
  ['app/onboarding.tsx',['Sex for BMR estimation','Activity level','Your goal','Weekly weight-goal pace']]
 ] as const){
  const content=source(path);
  assert.ok(content.includes('FormGroupLabel'),path);
  for(const label of labels)assert.ok(content.includes('<FormGroupLabel>'+label+'</FormGroupLabel>'),path+': '+label);
 }
});
test('legacy shared visual components and secondary cards subscribe to appearance',()=>{
 for(const [path,names] of [
  ['src/ui/kit.tsx',['Heading','Button','Field','Chip','Panel','FormGroupLabel']],
  ['src/ui/SettingsPage.tsx',['SettingsCard','HelperText']]
 ] as const){
  const content=source(path);
  for(const name of names){
   const start=content.indexOf('export function '+name+'(');
   const next=start<0?-1:content.indexOf('export function ',start+16);
   assert.ok(start>=0,name+' exists');
   assert.ok(content.slice(start,next<0?undefined:next).includes('useAppearance();'),name+' listens to theme');
  }
 }
});
test('Demo Tools uses the canonical SettingsCard without altering save and reset actions',()=>{
 const settings=source('app/settings.tsx'),kit=source('src/ui/kit.tsx');
 assert.ok(settings.includes('<SettingsCard>'));
 assert.ok(!settings.includes('<Panel'));
 assert.ok(settings.includes('kind="secondary"'));
 assert.ok(settings.includes('kind="danger"'));
 assert.ok(settings.includes("reset();setConfirm(false);router.replace('/');"));
 assert.ok(kit.includes('return <MatteAction label={title}'));
 assert.ok(!kit.includes('<GlassControl'));
});
