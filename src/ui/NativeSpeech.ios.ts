import {useCallback,useEffect,useRef} from 'react';
import {AppState} from 'react-native';
import {ExpoSpeechRecognitionModule} from 'expo-speech-recognition';
import type {SpeechCallbacks} from './NativeSpeech';

type Phase='idle'|'permission'|'starting'|'listening'|'stopping';

/** One iOS recognizer owner. Native events have no session identifier, so
 * a retry must wait for the previous recognizer's actual end event.
 * Stop also invalidates an unresolved permission request synchronously.
 */
export function useNativeSpeech(){
 const active=useRef<SpeechCallbacks|null>(null);
 const queued=useRef<SpeechCallbacks|null>(null);
 const phase=useRef<Phase>('idle');
 const requestGeneration=useRef(0);
 const invalidatePending=useCallback(()=>{requestGeneration.current++;},[]);

 const start=useCallback(async (handlers:SpeechCallbacks):Promise<boolean>=>{
  if(phase.current==='stopping'){
   // Only the last requested restart is meaningful.
   queued.current=handlers;
   return false;
  }
  if(phase.current!=='idle')return false;
  const generation=++requestGeneration.current;
  phase.current='permission';
  active.current=handlers;
  try{
   if(!ExpoSpeechRecognitionModule.isRecognitionAvailable()){
    phase.current='idle';active.current=null;
    handlers.onError('Speech recognition is unavailable. Check device restrictions and try again.');
    return false;
   }
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   if(requestGeneration.current!==generation||phase.current!=='permission'||
      active.current!==handlers)return false;
   if(!permission.granted){
    phase.current='idle';active.current=null;
    handlers.onError('Microphone or speech recognition permission was denied. Enable access in iOS Settings.');
    return false;
   }
   // Native abort/reset is asynchronous. Never overlap a fresh start with stop.
   const nativeState=await ExpoSpeechRecognitionModule.getStateAsync();
   if(requestGeneration.current!==generation||phase.current!=='permission'||
      active.current!==handlers)return false;
   if(nativeState!=='inactive'){
    phase.current='idle';active.current=null;
    handlers.onError('Previous microphone session is still finishing. Please retry.');
    return false;
   }
   phase.current='starting';
   ExpoSpeechRecognitionModule.start({lang:'en-US',interimResults:true,continuous:false});
   return true;
  }catch(error){
   if(requestGeneration.current===generation&&active.current===handlers){
    phase.current='idle';active.current=null;
    handlers.onError(error instanceof Error?error.message:'Speech recognition could not start.');
   }
   return false;
  }
 },[]);

 const stop=useCallback(()=>{
  requestGeneration.current++;
  queued.current=null;
  const previous=phase.current;
  active.current=null;
  if(previous==='permission'){phase.current='idle';return;}
  if(previous==='starting'||previous==='listening'){
   phase.current='stopping';
   try{ExpoSpeechRecognitionModule.abort();}
   catch{phase.current='idle';}
  }
 },[]);

 useEffect(()=>{
  const listeners=[
   ExpoSpeechRecognitionModule.addListener('start',()=>{
    if(phase.current!=='starting')return;
    phase.current='listening';active.current?.onStart();
   }),
   ExpoSpeechRecognitionModule.addListener('result',event=>{
    if(phase.current!=='listening')return;
    const words=event.results.map(result=>result.transcript).join(' ').trim();
    if(words)active.current?.onResult(words);
   }),
   ExpoSpeechRecognitionModule.addListener('end',()=>{
    // A late duplicate end must never cancel an unrelated permission request.
    if(phase.current==='idle'||phase.current==='permission')return;
    const wasStopping=phase.current==='stopping';
    const handler=!wasStopping?active.current:null;
    phase.current='idle';active.current=null;
    handler?.onEnd();
    if(wasStopping&&queued.current){
     const next=queued.current;queued.current=null;
     void start(next);
    }
   }),
   ExpoSpeechRecognitionModule.addListener('error',event=>{
    if(event.error==='aborted'||(phase.current!=='starting'&&phase.current!=='listening'))return;
    active.current?.onError(event.message||event.error);
   })
  ];
  const appState=AppState.addEventListener('change',next=>{
   // Permission prompts may temporarily deactivate the app; do not cancel
   // that request. An actual live session cannot continue in the background.
   if(next==='background'&&phase.current!=='idle'){
    // Stop revokes native callbacks, but the Voice Log sheet can stay mounted.
    const interrupted=active.current;
    stop();
    interrupted?.onEnd();
   }
  });
  return ()=>{
   invalidatePending();
   queued.current=null;active.current=null;
   const shouldAbort=phase.current==='starting'||phase.current==='listening';
   phase.current='idle';
   appState.remove();listeners.forEach(listener=>listener.remove());
   if(shouldAbort)try{ExpoSpeechRecognitionModule.abort();}catch{/* Already stopped. */}
  };
 },[start,stop,invalidatePending]);
 return {start,stop};
}
