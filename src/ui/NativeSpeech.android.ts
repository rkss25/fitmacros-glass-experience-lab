import {useCallback,useEffect,useRef} from 'react';
import {AppState} from 'react-native';
import {ExpoSpeechRecognitionModule} from 'expo-speech-recognition';
import type {SpeechCallbacks} from './NativeSpeech';

type Phase='idle'|'permission'|'starting'|'listening'|'stopping';

/** Android's existing system SpeechRecognizer, using the same event lifecycle
 * contract as the accepted iOS adapter. No external AI nutrition service.
 * A restart is serialized until the previous native recognizer emits "end".
 */
export function useNativeSpeech(){
 const active=useRef<SpeechCallbacks|null>(null);
 const queued=useRef<SpeechCallbacks|null>(null);
 const phase=useRef<Phase>('idle');
 const requestGeneration=useRef(0);
 const invalidatePending=useCallback(()=>{requestGeneration.current++;},[]);

 const start=useCallback(async (handlers:SpeechCallbacks):Promise<boolean>=>{
  if(phase.current==='stopping'){
   // Only the latest user retry should run after native "end".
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
    handlers.onError('No speech recognition service is available. Enable a speech service in Android settings.');
    return false;
   }
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   // Closing during an Android permission prompt must not start a new session.
   if(requestGeneration.current!==generation||phase.current!=='permission'||
      active.current!==handlers)return false;
   if(!permission.granted){
    phase.current='idle';active.current=null;
    handlers.onError('Microphone permission was denied. Allow microphone access in Android Settings.');
    return false;
   }
   // Android abort/disconnect is asynchronous. Wait for native inactivity.
   const nativeState=await ExpoSpeechRecognitionModule.getStateAsync();
   if(requestGeneration.current!==generation||phase.current!=='permission'||
      active.current!==handlers)return false;
   if(nativeState!=='inactive'){
    phase.current='idle';active.current=null;
    handlers.onError('Previous microphone session is still ending. Please retry.');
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
    // "end" is the native service disconnect; ignore a duplicate after cleanup.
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
    // Android abort emits an "aborted" error followed by "end"; never surface
    // this as a user error or let it mutate a newer recognition session.
    if(event.error==='aborted'||(phase.current!=='starting'&&phase.current!=='listening'))return;
    active.current?.onError(event.message||event.error);
   })
  ];
  const appState=AppState.addEventListener('change',next=>{
   // Permission dialogs may deactivate the app. Stop only for real background.
   if(next==='background'&&phase.current!=='idle')stop();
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
