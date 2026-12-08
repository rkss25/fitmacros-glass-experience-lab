import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
const read=(path:string)=>readFileSync(path,'utf8');

test('Log Food and Manual Entry route only after durable success and matched dismissal',()=>{
 const log=read('src/ui/LoggingModal.tsx'),manual=read('app/manual.tsx'),logs=read('app/(main)/today.tsx');
 assert.match(log,/await updateEntries\(changes\);[\s\S]*?closeReview\(day\)/);
 assert.match(log,/onDismissComplete=\{finishReviewDismissal\}/);
 assert.match(log,/onDismissComplete=\{finishComposerDismissal\}/);
 assert.match(log,/else if\(destination\)completeDiarySave\(diary,router,destination.day,openedFromLogs.current\)/);
 assert.match(log,/returnToLogs:openedFromLogs.current\?'1':'0'/);
 assert.match(log,/input.day\?\?\(openedFromLogs.current\?diary.getSnapshot\(\).selectedDay:undefined\)/);
 assert.match(log,/router.replace\(restoreMainRoute\(lastMainRoute,diary.getSnapshot\(\)\)\)/);
 assert.match(logs,/if\(pathname==='\/today'\)diary.reconcileRoute\(routeDay,dateKey\(\)\)/);
 assert.match(logs,/useSyncExternalStore\(diary.subscribe,diary.getSnapshot,diary.getSnapshot\)/);
 assert.match(logs,/key=\{routeDay\?\?'default'\}/);
 assert.match(manual,/await commitManualFood\([\s\S]*?saved.current=true;setVisible\(false\)/);
 assert.match(manual,/if\(saved.current\)completeDiarySave\(diary,router,selectedDay,returnToLogs==='1',true\)/);
 assert.match(manual,/onDismissComplete=\{onDismiss\}/);
 assert.match(manual,/gate.current\|\|saved.current\|\|!validPortion/);
 assert.match(manual,/if\(!saveStamp.current\)/);
 assert.match(log,/saveStamps.current.get\(part.reviewKey\)/);
});
test('registered food-log compatibility editor retains content and save target until dismissal',()=>{
 const route=read('app/food-log.tsx'),root=read('app/_layout.tsx');
 assert.match(root,/<Stack.Screen name="food-log"\/>/);
 assert.match(route,/function close\(\)\{if\(closing.current\)return;closing.current=true;setEditorOpen\(false\);\}/);
 assert.match(route,/function finishDismissal\(\)\{[\s\S]*?setSelected\(null\);setEditing\(null\);[\s\S]*?if\(destination\)completeDiarySave/);
 assert.match(route,/function done\(\)\{savedDestination.current=selectedDay;close\(\);\}/);
 assert.match(route,/visible=\{editorOpen&&Boolean\(selected\)&&pathname==='\/food-log'\}/);
 assert.match(route,/onDismissComplete=\{finishDismissal\}/);
 assert.match(route,/if\(closing.current\)return;\s*const n=enteredGrams/);
 assert.match(route,/catch\(e\)\{setFormError/);
});
test('all explicit header springs and shared programmatic scrolls obey Reduce Motion',()=>{
 const header=read('src/ui/NativeAdaptiveHeader.ios.tsx'),modal=read('src/ui/ModalPresentation.tsx');
 assert.equal((header.match(/!reduceMotion\?\[animation\(Animation.spring/g)??[]).length,2);
 assert.equal((modal.match(/scrollToEnd\(\{animated:!reduceMotion\}\)/g)??[]).length,3);
 assert.doesNotMatch(modal,/scrollToEnd\(\{animated:true\}\)/);
 assert.match(modal,/<BottomSheet isPresented=\{visible\}/);
 assert.match(modal,/animationType=\{Platform.OS==='ios'\?'fade':'none'\}/);
});
test('Go to Date retains calendar key and Today command on closing, resetting only on a fresh opening',()=>{
 const path='src/ui/GoToDateSheet.tsx';
 const compiled=ts.transpileModule(read(path),{fileName:path,reportDiagnostics:true,
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}});
 assert.deepEqual(compiled.diagnostics?.filter(d=>d.category===ts.DiagnosticCategory.Error),[]);
 type Node={type:string;props:Record<string,any>};
 const states:unknown[]=[];let index=0,changed=false;
 const element=(type:string,props:Record<string,unknown>,key?:string|number)=>({type,props:{...props,key}});
 const react={useState:(initial:unknown)=>{const i=index++;if(!(i in states))states[i]=initial;return [states[i],(next:unknown)=>{
   states[i]=typeof next==='function'?next(states[i]):next;changed=true;
  }];}};
 const exports={} as {GoToDateSheet:(props:unknown)=>Node};
 const modules:Record<string,unknown>={react,'react/jsx-runtime':{jsx:element,jsxs:element},'react-native':{Text:'Text',View:'View'},'./ModalPresentation':{FloatingModal:'FloatingModal'},
  './GlassSurface':{GlassControl:'GlassControl'},'./DateCalendar':{DateCalendar:'DateCalendar'},
  './tokens':{spacing:{sm:8},controlSizes:{taskAction:48}}};
 runInNewContext(compiled.outputText,{exports,require:(name:string)=>{assert.ok(Object.hasOwn(modules,name),name);return modules[name];}});
 function find(node:unknown,type:string):Node|undefined{
  if(Array.isArray(node)){for(const child of node){const hit=find(child,type);if(hit)return hit;}return;}
  if(!node||typeof node!=='object'||!('props' in node))return;
  const element=node as Node;return element.type===type?element:find(element.props.children,type);
 }
 let selected='2026-11-30',calls=0;
 function render(visible:boolean){
  let result!:Node,iterations=0;
  do{changed=false;index=0;result=exports.GoToDateSheet({visible,selected,onClose:()=>{},onSelect:(day:string)=>{selected=day;calls++;}});
   assert.ok(++iterations<5,'guarded render must converge');}while(changed);
  return result;
 }
 const open=render(true),calendar=find(open,'DateCalendar')!,today=find(open,'GlassControl')!;
 const key=calendar.props.key;today.props.onPress();
 const before=find(render(true),'DateCalendar')!;assert.ok(before.props.focusRequest);
 const closing=find(render(false),'DateCalendar')!;
 assert.equal(closing.props.key,key);assert.equal(closing.props.focusRequest,before.props.focusRequest);
 const count=calls;closing.props.onChange(['2026-10-10']);assert.equal(calls,count);
 const reopened=find(render(true),'DateCalendar')!;
 assert.notEqual(reopened.props.key,key);assert.equal(reopened.props.focusRequest,undefined);
 assert.equal(reopened.props.initialDay,selected);
});
