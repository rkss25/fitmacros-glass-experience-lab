import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('the shared text action has one explicit role owner without surface press feedback',()=>{
 const kit=src('src/ui/kit.tsx');
 assert.match(kit,/export type TextActionRole='inline-edit'\|'quiet-navigation'/);
 assert.match(kit,/export function TextAction\(/);
 assert.match(kit,/<MatteAction kind="row" immediate label=\{label\} onPress=\{onPress\}/);
 assert.doesNotMatch(kit,/<MatteAction kind="row" immediate label=\{label\} onPress=\{onPress\}[^>]*feedback=/);
 assert.match(kit,/inlineTextAction:\{minWidth:44,minHeight:44,borderRadius:12,paddingHorizontal:8/);
 assert.match(kit,/quietTextAction:\{padding:10\}/);
 assert.match(kit,/inlineTextActionLabel:\{fontSize:14,fontWeight:'500'\}/);
 assert.match(kit,/quietTextActionLabel:\{fontWeight:'600'\}/);
 assert.doesNotMatch(kit,/pressFeedback\(|<Pressable/);
});

test('Profile actions keep Edit/Done text, section labels and original toggle ownership',()=>{
 const profile=src('app/profile.tsx');
 assert.match(profile,/<TextAction role="inline-edit" title=\{open\?'Done':'Edit'\}/);
 assert.match(profile,/label=\{\(open\?'Done editing ':'Edit '\)\+section\} onPress=\{toggle\}/);
 assert.match(profile,/action\('Personal Information',personal,\(\)=>setPersonal\(v=>!v\)\)/);
 assert.match(profile,/action\('Body Details',body,\(\)=>setBody\(v=>!v\)\)/);
 assert.doesNotMatch(profile,/<MatteAction|pressFeedback\(|<Pressable/);
 assert.match(profile,/updateProfile\(next\)/);
});

test('Onboarding uses the no-fill quiet text action but retains immediate demo entry',()=>{
 const page=src('app/onboarding.tsx');
 assert.match(page,/<TextAction role="quiet-navigation" title="Skip to demo"/);
 assert.match(page,/onPress=\{\(\)=>\{enterDemo\(\);router\.replace\('\/today'\)\}\}/);
 assert.doesNotMatch(page,/<Pressable|pressFeedback\(/);
 assert.match(page,/finishOnboarding\(profile\);router\.replace\('\/today'\)/);
});

test('unapproved legacy solid action redesign is explicitly out of scope',()=>{
 const kit=src('src/ui/kit.tsx');
 assert.match(kit,/export function Button\(/);
 assert.match(kit,/kind===\x27primary\x27\?\x27accent\x27/);
 assert.match(kit,/kind===\x27secondary\x27\?\x27neutral\x27/);
 assert.match(kit,/kind===\x27danger\x27\?\x27danger\x27/);
 const settings=src('app/settings.tsx');
 assert.match(settings,/kind="secondary"/);
 assert.match(settings,/kind="danger"/);
 assert.match(settings,/if\(!confirm\)\{setConfirm\(true\);return\}/);
 assert.match(settings,/reset\(\);setConfirm\(false\);router\.replace\('\/'\)/);
});
