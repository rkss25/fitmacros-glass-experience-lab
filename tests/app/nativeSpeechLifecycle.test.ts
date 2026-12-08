import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

type Session={
 start:(handlers:{onStart:()=>void;onEnd:()=>void;onResult:(words:string,isFinal?:boolean)=>void;onError:(message:string)=>void;onVolume?:(level:number)=>void;onInterrupted?:()=>void},options?:{continuous?:boolean})=>Promise<boolean>;
 stop:()=>void;
 finish:()=>void;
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
  starts:0,aborts:0,finishes:0,
  options:null as unknown,
  isRecognitionAvailable:()=>true,
  requestPermissionsAsync,
  getStateAsync:async()=>'inactive',
  start(options:unknown){this.starts++;this.options=options;},
  stop(){this.finishes++;},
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
  another:()=>{const first=effects.length;const next=exports.useNativeSpeech();const releases=effects.slice(first).map(effect=>effect());return {...next,dispose:()=>releases.forEach(release=>release())};},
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

test('graceful stop retains the final result; abort suppresses late results',async()=>{
 const voice=mount(),capture=observer(),levels:number[]=[];
 assert.equal(await voice.start({...capture.handlers,onVolume:value=>levels.push(value)},{continuous:true}),true);
 voice.event('start');
 voice.event('volumechange',{value:6});
 voice.event('result',{results:[{transcript:'chicken'},{transcript:'alternative'}],isFinal:true});
 voice.finish();
 assert.equal(voice.native.finishes,1);
 assert.equal(voice.native.aborts,0);
 voice.event('result',{results:[{transcript:'breast'}],isFinal:true});
 voice.event('end');
 assert.deepEqual(capture.events,['start','chicken','chicken breast','end']);
 assert.deepEqual(levels,[6]);
 assert.deepEqual(JSON.parse(JSON.stringify(voice.native.options)),{lang:'en-US',interimResults:true,continuous:true,volumeChangeEventOptions:{enabled:true,intervalMillis:80}});
 const canceled=observer();
 await voice.start(canceled.handlers);voice.event('start');voice.finish();voice.stop();
 voice.event('result',{results:[{transcript:'late'}],isFinal:true});
 voice.event('end');
 assert.deepEqual(canceled.events,['start']);
 assert.equal(voice.native.aborts,1);
 voice.dispose();
});

test('Library and Log Food lease owners never cancel or receive each other’s speech',async()=>{
 const first=mount(),second=first.another(),a=observer(),b=observer();
 await first.start(a.handlers);first.event('start');
 second.stop();second.finish();
 assert.equal(first.native.aborts,0);
 assert.equal(first.native.finishes,0);
 assert.equal(await second.start(b.handlers),false);
 assert.match(b.events[0]!,/Another microphone session is active/);
 first.event('result',{results:[{transcript:'rice'}]});
 first.finish();first.event('end');
 assert.deepEqual(a.events,['start','rice','end']);
 const later=observer();
 assert.equal(await second.start(later.handlers),true);
 first.event('start');first.stop();
 first.event('result',{results:[{transcript:'egg'}]});
 second.finish();first.event('end');
 assert.deepEqual(later.events,['start','egg','end']);
 second.dispose();first.dispose();
});

test('backgrounding inline voice cancels rather than committing an unfinished query',async()=>{
 const voice=mount(),capture=observer();let interrupted=0;
 await voice.start({...capture.handlers,onInterrupted:()=>interrupted++});voice.event('start');
 voice.event('result',{results:[{transcript:'unfinished'}]});voice.state('background');
 voice.event('result',{results:[{transcript:'late'}]});voice.event('end');
 assert.deepEqual(capture.events,['start','unfinished']);
 assert.equal(interrupted,1);
 voice.dispose();
});

test('last owner unmount retains the stopping lease until native end, blocking new owners and late events',async()=>{
 const first=mount(),a=observer(),b=observer();
 await first.start(a.handlers);first.event('start');first.dispose();
 assert.equal(first.native.aborts,1);
 const next=first.another();
 assert.equal(await next.start(b.handlers),false);
 assert.match(b.events[0]!,/Another microphone session is finishing/);
 first.event('result',{results:[{transcript:'obsolete'}]});first.event('end');
 assert.deepEqual(a.events,['start']);
 const fresh=observer();assert.equal(await next.start(fresh.handlers),true);
 first.event('start');first.event('result',{results:[{transcript:'fresh'}]});
 next.finish();first.event('end');assert.deepEqual(fresh.events,['start','fresh','end']);
 next.dispose();
});
test('unexpected native abort interrupts rather than committing partial speech; queued retry interruption clears requesting',async()=>{
 const voice=mount(),capture=observer(),waiting=observer();let interrupted=0,queuedInterrupted=0;
 await voice.start({...capture.handlers,onInterrupted:()=>interrupted++});voice.event('start');
 voice.event('result',{results:[{transcript:'partial'}]});voice.event('error',{error:'aborted'});
 assert.equal(interrupted,1);
 assert.equal(await voice.start({...waiting.handlers,onInterrupted:()=>queuedInterrupted++}),false);
 voice.state('background');voice.event('end');
 assert.equal(queuedInterrupted,1);assert.equal(voice.native.starts,1);
 assert.deepEqual(capture.events,['start','partial']);assert.deepEqual(waiting.events,[]);
 voice.dispose();
});
