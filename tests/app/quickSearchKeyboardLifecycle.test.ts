import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import {taskDockBottomClearance} from '../../src/ui/taskDockGeometry';

test('both docks share native keyboard events, keep the gap during hide, and ignore interrupted transition completions',()=>{
 const fileName='src/ui/quickSearchKeyboard.ts';
 const output=ts.transpileModule(readFileSync(fileName,'utf8'),{fileName,reportDiagnostics:true,
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 assert.deepEqual(output.diagnostics?.filter(x=>x.category===ts.DiagnosticCategory.Error),[]);
 const handlers=new Map<string,()=>void>(),subscriptions:string[]=[];
 const cleanups:Array<()=>void>=[];let snapshot:()=>boolean=()=>false,notifications=0;
 const exports={} as {useQuickSearchKeyboardPresented:()=>boolean};
 const react={useSyncExternalStore:(subscribe:(notify:()=>void)=>()=>void,get:()=>boolean)=>{
  snapshot=get;cleanups.push(subscribe(()=>notifications++));return get();
 }};
 const keyboard={isVisible:()=>false,addListener:(event:string,callback:()=>void)=>{
  assert.equal(handlers.has(event),false,'one listener per process, not per dock');
  subscriptions.push(event);handlers.set(event,callback);
  return {remove:()=>handlers.delete(event)};
 }};
 runInNewContext(output.outputText,{exports,require:(name:string)=>
  name==='react'?react:{Keyboard:keyboard,Platform:{OS:'ios'}}},{filename:fileName});
 assert.equal(exports.useQuickSearchKeyboardPresented(),false);
 assert.equal(exports.useQuickSearchKeyboardPresented(),false);
 assert.equal(subscriptions.length,4);
 const emit=(name:string)=>{assert.ok(handlers.has(name));handlers.get(name)!();};
 const bottom=()=>taskDockBottomClearance(34,snapshot(),true);
 assert.equal(bottom(),17);emit('keyboardWillShow');assert.equal(bottom(),8);
 emit('keyboardDidShow');assert.equal(bottom(),8);
 emit('keyboardWillHide');assert.equal(bottom(),8,'focus/WillHide must not settle early');
 emit('keyboardWillShow');emit('keyboardDidHide');
 assert.equal(bottom(),8,'obsolete hide completion cannot flash the resting margin');
 emit('keyboardDidShow');emit('keyboardWillHide');
 assert.equal(bottom(),8);emit('keyboardDidHide');assert.equal(bottom(),17);
 assert.equal(notifications,4,'only actual presentation changes notify both consumers');
 cleanups[0]!();assert.equal(handlers.size,4);
 cleanups[1]!();assert.equal(handlers.size,0);
});

test('native input submits by blur, never invokes Ask; search hosts retain one native displacement owner',()=>{
 const read=(p:string)=>readFileSync(p,'utf8');
 const input=read('src/ui/GlassSearchInput.tsx'),quick=read('src/ui/QuickSearch.tsx');
 const log=read('src/ui/LoggingModal.tsx'),library=read('app/library/[category].tsx');
 assert.match(input,/multiline submitBehavior="blurAndSubmit"/);
 assert.match(input,/returnKeyType="search"/);
 assert.match(quick,/onFocus=\{focus\} onBlur=\{blur\}/);
 assert.match(quick,/const active=enabled&&\(focused\|\|voice\.busy\|\|keyboardPresented\)/);
 assert.match(quick,/const hasClose=sessionOpen\|\|hasText\|\|active/);
 assert.doesNotMatch(quick,/onSubmitEditing=|KeyboardAvoidingView|setTimeout|keyboardHeight/);
 assert.match(quick,/keyboardPresented=\{enabled&&keyboardPresented\}/);
 assert.match(log,/enabled=\{!nativeIos\}/);
 assert.match(library,/<Host style=\{\{flex:1\}\} ignoreSafeArea="container"/);
 assert.doesNotMatch(log+library,/Keyboard.addListener|setTimeout\([^)]*keyboard/i);
});
