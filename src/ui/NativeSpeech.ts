// Non-iOS resolution of the speech adapter. Existing browser SpeechRecognition stays authoritative.
export type SpeechCallbacks={
 onStart:()=>void;
 onResult:(text:string)=>void;
 onEnd:()=>void;
 onError:(message:string)=>void;
};
const unavailable=async (_callbacks:SpeechCallbacks):Promise<boolean>=>false;
const stop=()=>{};
export function useNativeSpeech(){return {start:unavailable,stop};}
