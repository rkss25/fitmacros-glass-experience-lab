import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

type Session={
 start:(handlers:{onStart:()=>void;onEnd:()=>void;onResult:(words:string)=>void;onError:(message:string)=>void})=>Promise<boolean>;
 stop:()=>void;
};
type EventHandler=(payload?:unknown)=>void;

const fileName='src/ui/NativeSpeech.ios.ts';
const compiled=ts.transpileModule(readFileSync(fileName,'utf8'),{
 fileName,reportDiagnostics:true,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
});
assert.deepEqual(compiled.diagnostics?.filter(issue=>issue.category===ts.DiagnosticCategory.Error),[]);

function mount(requestPermissionsAsync=async()=>({granted:true})){
 const speechListeners=new Map<string,EventHandler>();
 const appListeners=new Map<string,EventHandler>();
 const effects:Array<()=>()=>void>=[];
 const native={
  starts:0,aborts:0,
  isRecognitionAvailable:()=>true,
  requestPermissionsAsync,
  getStateAsync:async()=>'inactive',
  start(){this.starts++;},
  abort(){this.aborts++;},
  addListener:(event:string,handler:EventHandler)=>{
   speechListeners.set(event,handler);
   return {remove:()=>speechListeners.delete(event)};
  },
 };
 const modules:Record<string,unknown>={
  react:{
   useRef:(current:unknown)=>({current}),
   useCallback:(callback:unknown)=>callback,
   useEffect:(effect:()=>()=>void)=>effects.push(effect),
  },
  'react-native':{AppState:{addEventListener:(event:string,handler:EventHandler)=>{
   appListeners.set(event,handler);
   return {remove:()=>appListeners.delete(event)};
  }}},
  'expo-speech-recognition':{ExpoSpeechRecognitionModule:native},
 };
 const exports={} as {useNativeSpeech:()=>Session};
 runInNewContext(compiled.outputText,{
  exports,require:(name:string)=>{
   assert.ok(Object.hasOwn(modules,name),name);
   return modules[name];
  },
 },{filename:fileName});
 const session=exports.useNativeSpeech();
 const cleanup=effects.map(effect=>effect());
 return {
  ...session,native,
  state:(next:string)=>appListeners.get('change')?.(next),
  event:(name:string,payload?:unknown)=>speechListeners.get(name)?.(payload),
  dispose:()=>cleanup.forEach(effect=>effect()),
 };
}

function observer(){
 const events:string[]=[];
 return {events,handlers:{
  onStart:()=>events.push('start'),
  onResult:(words:string)=>events.push(words),
  onEnd:()=>events.push('end'),
  onError:(message:string)=>events.push('error: '+message),
 }};
}

test('background immediately ends the visible listening state once, without clearing words or resuming',async()=>{
 const voice=mount(),capture=observer();
 assert.equal(await voice.start(capture.handlers),true);
 voice.event('start');
 voice.event('result',{results:[{transcript:'banana'}]});
 voice.state('inactive');
 assert.equal(voice.native.aborts,0,'transient interruption is not background');
 voice.state('background');
 assert.deepEqual(capture.events,['start','banana','end']);
 voice.state('background');
 voice.event('result',{results:[{transcript:'late'}]});
 voice.event('error',{error:'aborted'});
 voice.event('end');
 voice.state('active');
 assert.deepEqual(capture.events,['start','banana','end']);
 assert.equal(voice.native.aborts,1);
 assert.equal(voice.native.starts,1);
 const fresh=observer();
 assert.equal(await voice.start(fresh.handlers),true);
 voice.event('start');
 voice.event('end');
 assert.deepEqual(fresh.events,['start','end']);
 voice.dispose();
});

test('only background invalidates a pending permission result',async()=>{
 let answer!:(result:{granted:boolean})=>void;
 const voice=mount(()=>new Promise(resolve=>{answer=resolve;})),capture=observer();
 const requested=voice.start(capture.handlers);
 voice.state('inactive');
 assert.deepEqual(capture.events,[]);
 voice.state('background');
 answer({granted:true});
 assert.equal(await requested,false);
 assert.deepEqual(capture.events,['end']);
 assert.equal(voice.native.starts,0);
 assert.equal(voice.native.aborts,0);
 voice.dispose();
});

test('manual retry still waits for native end; a backgrounded retry never starts',async()=>{
 const voice=mount(),first=observer(),second=observer(),abandoned=observer();
 await voice.start(first.handlers);
 voice.event('start');
 voice.stop();
 assert.deepEqual(first.events,['start']);
 assert.equal(await voice.start(second.handlers),false);
 assert.equal(voice.native.starts,1);
 voice.event('end');
 await new Promise<void>(resolve=>setImmediate(resolve));
 assert.equal(voice.native.starts,2);
 voice.event('start');
 voice.stop();
 assert.equal(await voice.start(abandoned.handlers),false);
 voice.state('background');
 voice.event('end');
 await Promise.resolve();
 assert.equal(voice.native.starts,2);
 assert.deepEqual(second.events,['start']);
 assert.deepEqual(abandoned.events,[]);
 voice.dispose();
});
