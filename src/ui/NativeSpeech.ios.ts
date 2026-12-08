import {useCallback,useEffect,useRef} from 'react';
import {AppState} from 'react-native';
import {ExpoSpeechRecognitionModule} from 'expo-speech-recognition';
import type {SpeechCallbacks,SpeechOptions} from './NativeSpeech';

type Phase='idle'|'permission'|'starting'|'listening'|'finishing'|'stopping';
type Session={owner:symbol;handlers:SpeechCallbacks;options:SpeechOptions;segments:string[]};
/** One process-wide recognizer lease, shared by Voice Log and inline voice
 * search. The native module emits untagged events. Only the lease owner can
 * finish or cancel, and a restart waits for native end, not a timer. */
let phase:Phase='idle';
let active:Session|null=null;
let queued:Session|null=null;
let generation=0;
let users=0;
let detach:(()=>void)|null=null;
function detachIfIdle(){
 if(users!==0||phase!=='idle'||!detach)return;
 const release=detach;detach=null;release();
}
const reset=()=>{phase='idle';active=null;};

async function begin(session:Session):Promise<boolean>{
 if(phase==='stopping'){
  if(active?.owner===session.owner){queued=session;return false;}
  session.handlers.onError('Another microphone session is finishing.');return false;
 }
 if(phase!=='idle'){session.handlers.onError('Another microphone session is active.');return false;}
 const request=++generation;
 phase='permission';active=session;
 try{
  if(!ExpoSpeechRecognitionModule.isRecognitionAvailable()){
   reset();session.handlers.onError('Speech recognition is unavailable. Check device restrictions and try again.');return false;
  }
  const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
  if(generation!==request||phase!=='permission'||active!==session)return false;
  if(!permission.granted){
   reset();session.handlers.onError('Microphone or speech recognition permission was denied. Enable access in iOS Settings.');return false;
  }
  const nativeState=await ExpoSpeechRecognitionModule.getStateAsync();
  if(generation!==request||phase!=='permission'||active!==session)return false;
  if(nativeState!=='inactive'){
   reset();session.handlers.onError('Previous microphone session is still finishing. Please retry.');return false;
  }
  phase='starting';
  ExpoSpeechRecognitionModule.start({lang:'en-US',interimResults:true,continuous:session.options.continuous??false,
   ...(session.handlers.onVolume?{volumeChangeEventOptions:{enabled:true,intervalMillis:80}}:{})});
  return true;
 }catch(error){
  if(generation===request&&active===session){
   reset();session.handlers.onError(error instanceof Error?error.message:'Speech recognition could not start.');
  }
  return false;
 }
}
function cancel(owner:symbol){
 if(queued?.owner===owner)queued=null;
 if(active?.owner!==owner||phase==='stopping')return;
 generation++;
 if(phase==='permission'){reset();return;}
 if(phase==='starting'||phase==='listening'||phase==='finishing'){
  phase='stopping';
  try{ExpoSpeechRecognitionModule.abort();}catch{reset();}
 }
}
function finish(owner:symbol){
 if(active?.owner!==owner||phase!=='listening')return;
 phase='finishing';
 try{ExpoSpeechRecognitionModule.stop();}catch(error){
  const handler=active.handlers;
  cancel(owner);
  handler.onError(error instanceof Error?error.message:'Speech recognition could not finish.');
 }
}
function attach(){
 const listeners=[
  ExpoSpeechRecognitionModule.addListener('start',()=>{
   if(phase!=='starting'||!active)return;
   phase='listening';active.handlers.onStart();
  }),
  ExpoSpeechRecognitionModule.addListener('result',event=>{
   if((phase!=='listening'&&phase!=='finishing')||!active)return;
   const words=event.results[0]?.transcript.trim()??'';
   if(!words)return;
   const session=active;
   // Continuous iOS final-like results are successive segments; use only
   // the best alternative, not all alternative hypotheses concatenated.
   const transcript=[...session.segments,words].join(' ');
   if(session.options.continuous&&event.isFinal)session.segments.push(words);
   session.handlers.onResult(transcript,event.isFinal);
  }),
  ExpoSpeechRecognitionModule.addListener('volumechange',event=>{
   if(phase==='listening')active?.handlers.onVolume?.(event.value);
  }),
  ExpoSpeechRecognitionModule.addListener('end',()=>{
   if(phase==='idle'||phase==='permission')return;
   const handler=phase==='stopping'?null:active?.handlers;
   const next=phase==='stopping'?queued:null;
   queued=null;reset();
   handler?.onEnd();
   if(next)void begin(next);
   else detachIfIdle();
  }),
  ExpoSpeechRecognitionModule.addListener('error',event=>{
   if(!active||(phase!=='starting'&&phase!=='listening'&&phase!=='finishing'))return;
   const session=active;
   if(event.error==='aborted'){
    generation++;phase='stopping';
    (session.handlers.onInterrupted??session.handlers.onEnd)();return;
   }
   // Suppress any later result from a failed/canceled capture.
   cancel(session.owner);
   session.handlers.onError(event.message||event.error);
  })
 ];
 const appState=AppState.addEventListener('change',next=>{
  if(next!=='background')return;
  const waiting=queued;queued=null;
  waiting?.handlers.onInterrupted?.();
  if(active&&phase!=='stopping'){
   const session=active;cancel(session.owner);
   (session.handlers.onInterrupted??session.handlers.onEnd)();
  }
 });
 return ()=>{appState.remove();listeners.forEach(listener=>listener.remove());};
}
export function useNativeSpeech(){
 const owner=useRef(Symbol('speech-consumer')).current;
 const start=useCallback((handlers:SpeechCallbacks,options:SpeechOptions={})=>
  begin({owner,handlers,options,segments:[]}),[owner]);
 const stop=useCallback(()=>cancel(owner),[owner]);
 const complete=useCallback(()=>finish(owner),[owner]);
 useEffect(()=>{
  users++;if(!detach)detach=attach();
  return ()=>{
   cancel(owner);
   if(--users===0){queued=null;detachIfIdle();}
  };
 },[owner]);
 return {start,stop,finish:complete};
}
