import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

type Handlers={onStart:()=>void;onResult:(text:string)=>void;onVolume:(level:number)=>void;
 onEnd:()=>void;onError:(message:string)=>void;onInterrupted:()=>void};
type Hook={phase:string;busy:boolean;begin:()=>void;cancel:()=>void;complete:()=>void};
const fileName='src/ui/useInlineSpeechSearch.ts';
const output=ts.transpileModule(readFileSync(fileName,'utf8'),{fileName,reportDiagnostics:true,
 compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
assert.deepEqual(output.diagnostics?.filter(x=>x.category===ts.DiagnosticCategory.Error),[]);

function mount(){
 const states:unknown[]=[],refs:Array<{current:unknown}>=[],memos:Array<{deps:unknown[];value:unknown}>=[],
 effects:Array<{deps:unknown[];cleanup?:()=>void}>=[];
 const calls:Handlers[]=[],toasts:string[]=[],transcripts:string[]=[];
 let si=0,ri=0,mi=0,ei=0,enabled=true,stops=0,finishes=0,focusCleanup:undefined|(()=>void);
 let now=0,nextTimer=0;
 const timers=new Map<number,{at:number;callback:()=>void}>();
 const advance=(ms:number)=>{
  const end=now+ms;
  while(true){
   const due=[...timers].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
   if(!due)break;
   now=due[1].at;timers.delete(due[0]);due[1].callback();
  }
  now=end;
 };
 const same=(a:unknown[],b:unknown[])=>a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
 const memo=(fn:()=>unknown,deps:unknown[])=>{
  const i=mi++,old=memos[i];if(old&&same(old.deps,deps))return old.value;
  const value=fn();memos[i]={deps,value};return value;
 };
 const effect=(fn:()=>void|(()=>void),deps:unknown[])=>{
  const i=ei++,old=effects[i];if(old&&same(old.deps,deps))return;
  old?.cleanup?.();const cleanup=fn();effects[i]={deps,cleanup:typeof cleanup==='function'?cleanup:undefined};
 };
 class Value{constructor(public value:number){}setValue(next:number){this.value=next;}}
 const animation={start:()=>{},stop:()=>{}};
 const react={
  useState:(initial:unknown)=>{
   const i=si++;if(!(i in states))states[i]=typeof initial==='function'?initial():initial;
   return [states[i],(next:unknown)=>{states[i]=typeof next==='function'?next(states[i]):next;}];
  },
  useRef:(initial:unknown)=>{const i=ri++;return refs[i]??(refs[i]={current:initial});},
  useCallback:(fn:unknown,deps:unknown[])=>memo(()=>fn,deps),
  useEffect:effect,useLayoutEffect:effect
 };
 const speech={start:async(handlers:Handlers)=>{calls.push(handlers);return true;},
  stop:()=>{stops++;},finish:()=>{finishes++;}};
 const callback=(text:string)=>transcripts.push(text);
 const modules:Record<string,unknown>={
  react,'react-native':{Platform:{OS:'ios'},Animated:{Value,timing:()=>animation,parallel:()=>animation},Easing:{linear:'linear'}},
  'expo-router':{useFocusEffect:(fn:()=>()=>void)=>{focusCleanup=fn();}},
  './NativeSpeech':{useNativeSpeech:()=>speech},'./motionPreference':{useReducedMotion:()=>false},
  './ToastMaster':{showToast:(kind:string,message:string)=>toasts.push(kind+': '+message)}
 };
 const exports={} as {useInlineSpeechSearch:(props:unknown)=>Hook};
 runInNewContext(output.outputText,{exports,Date:{now:()=>now},
  setTimeout:(callback:()=>void,delay:number)=>{const id=++nextTimer;timers.set(id,{at:now+delay,callback});return id;},
  clearTimeout:(id:number)=>timers.delete(id),
  require:(name:string)=>{assert.ok(Object.hasOwn(modules,name));return modules[name];}},{filename:fileName});
 const render=()=>{si=ri=mi=ei=0;return exports.useInlineSpeechSearch({enabled,onTranscript:callback});};
 return {render,calls,toasts,transcripts,advance,pending:()=>timers.size,stops:()=>stops,finishes:()=>finishes,
  blurRoute:()=>focusCleanup?.(),disable:()=>{enabled=false;render();},dispose:()=>effects.forEach(e=>e.cleanup?.())};
}
test('graceful Stop transcribes exactly once, rejects repeated Stop and delivers editable query only',()=>{
 const s=mount();s.render().begin();s.render().begin();assert.equal(s.calls.length,1);
 const current=s.calls[0]!;assert.equal(s.render().phase,'requesting');
 current.onStart();assert.equal(s.render().phase,'recording');
 current.onVolume(7);current.onResult(' chicken   breast ');
 s.render().complete();s.render().complete();assert.equal(s.finishes(),1);
 assert.equal(s.render().phase,'transcribing');current.onResult(' chicken breast ');
 current.onEnd();current.onEnd();assert.deepEqual(s.transcripts,[]);
 assert.equal(s.render().phase,'transcribing');assert.equal(s.pending(),1);
 s.advance(599);assert.equal(s.render().phase,'transcribing');assert.deepEqual(s.transcripts,[]);
 s.advance(1);assert.deepEqual(s.transcripts,['chicken breast']);assert.equal(s.pending(),0);
 assert.equal(s.render().phase,'idle');assert.deepEqual(s.toasts,[]);
 s.dispose();
});
test('cancel, route exit, parent dismissal, interruption and obsolete callbacks cannot change a query',()=>{
 const s=mount();
 for(const exit of ['cancel','route','interrupt','disable'] as const){
  s.render().begin();const current=s.calls.at(-1)!;current.onStart();current.onResult('unfinished');
  s.render().complete();
  if(exit==='cancel')s.render().cancel();
  if(exit==='route')s.blurRoute();
  if(exit==='interrupt')current.onInterrupted();
  if(exit==='disable')s.disable();
  current.onResult('late');current.onEnd();current.onError('late error');
  assert.equal(s.render().phase,'idle');assert.deepEqual(s.transcripts,[]);assert.deepEqual(s.toasts,[]);
 }
 s.dispose();
});
test('permission denial, empty result and recognition errors recover once and allow fresh recording',()=>{
 const s=mount();
 s.render().begin();s.calls[0]!.onError('permission denied');s.calls[0]!.onEnd();
 assert.equal(s.render().phase,'idle');assert.deepEqual(s.toasts,['failure: Microphone access denied']);
 s.render().begin();s.calls[1]!.onStart();s.render().complete();s.calls[1]!.onEnd();s.advance(600);
 assert.equal(s.render().phase,'idle');assert.equal(s.toasts.at(-1),'warning: No speech detected');
 s.render().begin();s.calls[2]!.onStart();s.calls[2]!.onError('network error');
 assert.equal(s.render().phase,'idle');assert.equal(s.toasts.at(-1),'failure: Voice search failed');
 s.render().begin();s.calls[3]!.onStart();s.calls[0]!.onResult('obsolete');s.calls[0]!.onEnd();
 s.calls[3]!.onResult('rice');s.render().complete();s.calls[3]!.onEnd();s.advance(600);
 assert.deepEqual(s.transcripts,['rice']);assert.equal(s.toasts.length,3);s.dispose();
});

test('slow recognition is never delayed further and fast completion waits only for remaining presentation time',()=>{
 const s=mount();
 for(const duration of [0,250,600,1200]){
  s.render().begin();const current=s.calls.at(-1)!;current.onStart();current.onResult('rice');
  s.render().complete();s.advance(duration);current.onEnd();
  const remaining=Math.max(0,600-duration);
  if(remaining){assert.equal(s.render().phase,'transcribing');s.advance(remaining);}
  assert.equal(s.render().phase,'idle');assert.equal(s.pending(),0);
 }
 assert.deepEqual(s.transcripts,['rice','rice','rice','rice']);s.dispose();
});
test('cancel, blur, disable and disposal discard a completed result during the presentation hold',()=>{
 for(const exit of ['cancel','route','disable','dispose'] as const){
  const s=mount();s.render().begin();const current=s.calls[0]!;current.onStart();
  current.onResult('cancelled result');s.render().complete();current.onEnd();
  assert.equal(s.pending(),1);
  if(exit==='cancel')s.render().cancel();
  if(exit==='route')s.blurRoute();
  if(exit==='disable')s.disable();
  if(exit==='dispose')s.dispose();
  assert.equal(s.pending(),0);s.advance(1000);
  assert.deepEqual(s.transcripts,[]);assert.deepEqual(s.toasts,[]);
 }
});
test('cancelled presentation cannot leak into a subsequent recording',()=>{
 const s=mount();s.render().begin();const old=s.calls[0]!;old.onStart();
 old.onResult('old');s.render().complete();old.onEnd();s.render().cancel();
 s.render().begin();const current=s.calls[1]!;current.onStart();old.onResult('late');old.onEnd();
 current.onResult('new');s.render().complete();current.onEnd();s.advance(600);
 assert.deepEqual(s.transcripts,['new']);assert.equal(s.render().phase,'idle');s.dispose();
});
