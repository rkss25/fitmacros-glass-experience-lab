import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import {taskDockBottomClearance} from '../../src/ui/taskDockGeometry';

test('native opening preserves active layout; only WillHide schedules the resting correction',()=>{
 const fileName='src/ui/quickSearchKeyboard.ts';
 const output=ts.transpileModule(readFileSync(fileName,'utf8'),{fileName,reportDiagnostics:true,
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 assert.deepEqual(output.diagnostics?.filter(x=>x.category===ts.DiagnosticCategory.Error),[]);
 const handlers=new Map<string,(event:unknown)=>void>(),subscriptions:string[]=[];
 const animations:unknown[]=[];
 const cleanups:Array<()=>void>=[];let snapshot:()=>string=()=>'hidden',notifications=0;
 const exports={} as {useQuickSearchKeyboardPhase:()=>string};
 const react={useSyncExternalStore:(subscribe:(notify:()=>void)=>()=>void,get:()=>string)=>{
  snapshot=get;cleanups.push(subscribe(()=>notifications++));return get();
 }};
 const keyboard={isVisible:()=>false,scheduleLayoutAnimation:(event:unknown)=>animations.push(event),addListener:(event:string,callback:(event:unknown)=>void)=>{
  assert.equal(handlers.has(event),false,'one listener per process, not per dock');
  subscriptions.push(event);handlers.set(event,callback);
  return {remove:()=>handlers.delete(event)};
 }};
 runInNewContext(output.outputText,{exports,require:(name:string)=>
  name==='react'?react:{Keyboard:keyboard,Platform:{OS:'ios'}}},{filename:fileName});
 assert.equal(exports.useQuickSearchKeyboardPhase(),'hidden');
 assert.equal(exports.useQuickSearchKeyboardPhase(),'hidden');
 assert.equal(subscriptions.length,4);
 const event={duration:250,easing:'keyboard'};
 const emit=(name:string)=>{assert.ok(handlers.has(name));handlers.get(name)!(event);};
 const bottom=()=>{const phase=snapshot();const presented=phase==='showing'||phase==='shown';
  return taskDockBottomClearance(34,presented,presented);};
 assert.equal(bottom(),29);emit('keyboardWillShow');assert.equal(bottom(),8);
 assert.equal(snapshot(),'showing');assert.equal(animations.length,0,'opening must not globally animate active layout');
 emit('keyboardWillShow');assert.equal(animations.length,0,'duplicate WillShow never schedules');
 emit('keyboardDidShow');assert.equal(bottom(),8);
 emit('keyboardWillHide');assert.equal(bottom(),29,'target the final inset while native keyboard still travels');
 assert.equal(snapshot(),'hiding');assert.equal(animations.length,1);
 emit('keyboardWillHide');assert.equal(animations.length,1,'duplicate WillHide never reschedules');
 emit('keyboardDidShow');assert.equal(snapshot(),'hiding','stale show ignored');
 emit('keyboardWillShow');assert.equal(animations.length,1,'reopening stays native');
 emit('keyboardDidHide');assert.equal(bottom(),8,'obsolete hide completion cannot flash the resting margin');
 emit('keyboardDidShow');emit('keyboardWillHide');
 assert.equal(bottom(),29);emit('keyboardDidHide');assert.equal(bottom(),29,'no second reposition at completion');
 assert.equal(animations.length,2);assert.ok(animations.every(e=>e===event),'only actual WillHide events schedule with native duration and curve');
 assert.equal(notifications,14,'seven phase changes notify both consumers');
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
 assert.match(quick,/const active=enabled&&\(keyboardPresented\|\|\(!voice\.busy&&focused&&keyboardPhase!=='hiding'\)\)/);
 assert.match(quick,/const hasClose=sessionOpen\|\|hasText\|\|active\|\|voice\.busy/);
 assert.doesNotMatch(quick,/onSubmitEditing=|KeyboardAvoidingView|setTimeout|keyboardHeight/);
 assert.match(quick,/keyboardPresented=\{enabled&&keyboardPresented\}/);
 assert.match(log,/enabled=\{!nativeIos\}/);
 assert.match(library,/<Host style=\{\{flex:1\}\} ignoreSafeArea="container"/);
 assert.doesNotMatch(log+library,/Keyboard.addListener|setTimeout\([^)]*keyboard/i);
});
