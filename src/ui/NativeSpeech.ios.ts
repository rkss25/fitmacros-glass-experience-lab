import {useCallback,useEffect,useRef} from 'react';
import {ExpoSpeechRecognitionModule} from 'expo-speech-recognition';
import type {SpeechCallbacks} from './NativeSpeech';

// Metro resolves this file on iOS only; the browser retains its established Web Speech path.
export function useNativeSpeech(){
 const active=useRef<SpeechCallbacks|null>(null);
 // Only the most recent permission request is allowed to start recognition.
 // Native recognition events are global; actual late-event ordering needs iPhone QA.
 const requestGeneration=useRef(0);
 // A stable invalidator is shared by unmount and Stop; cleanup never reads a ref directly.
 const invalidatePending=useCallback(()=>{requestGeneration.current++;},[]);
 useEffect(()=>{
  const listeners=[
   ExpoSpeechRecognitionModule.addListener('start',()=>active.current?.onStart()),
   ExpoSpeechRecognitionModule.addListener('result',event=>{
    const words=event.results.map(result=>result.transcript).join(' ').trim();
    if(words)active.current?.onResult(words);
   }),
   ExpoSpeechRecognitionModule.addListener('end',()=>active.current?.onEnd()),
   ExpoSpeechRecognitionModule.addListener('error',event=>{
    if(event.error!=='aborted')active.current?.onError(event.message||event.error);
   })
  ];
  return ()=>{
   invalidatePending();
   active.current=null;
   listeners.forEach(listener=>listener.remove());
   try{ExpoSpeechRecognitionModule.abort();}catch{/* Already stopped. */}
  };
 },[invalidatePending]);
 const start=useCallback(async (handlers:SpeechCallbacks):Promise<boolean>=>{
  const generation=++requestGeneration.current;
  active.current=handlers;
  try{
   if(!ExpoSpeechRecognitionModule.isRecognitionAvailable()){
    handlers.onError('Speech recognition is unavailable. Check device restrictions and try again.');
    active.current=null;
    return false;
   }
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   if(requestGeneration.current!==generation||active.current!==handlers)return false;
   if(!permission.granted){
    handlers.onError('Microphone or speech recognition permission was denied. Enable access in iOS Settings.');
    active.current=null;
    return false;
   }
   ExpoSpeechRecognitionModule.start({lang:'en-US',interimResults:true,continuous:false});
   return true;
  }catch(error){
   if(active.current===handlers){
    handlers.onError(error instanceof Error?error.message:'Speech recognition could not start.');
    active.current=null;
   }
   return false;
  }
 },[]);
 const stop=useCallback(()=>{
  invalidatePending();
  active.current=null;
  try{ExpoSpeechRecognitionModule.abort();}catch{/* Not currently recording. */}
 },[invalidatePending]);
 return {start,stop};
}
