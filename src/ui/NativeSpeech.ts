// Web-only fallback of the speech adapter. Android/iOS use their platform-specific
// native recognizers; browser SpeechRecognition remains owned by LoggingModal.
export type SpeechCallbacks={
 onStart:()=>void;
 onResult:(text:string)=>void;
 onEnd:()=>void;
 onError:(message:string)=>void;
};
const unavailable=async (_callbacks:SpeechCallbacks):Promise<boolean>=>false;
const stop=()=>{};
export function useNativeSpeech(){return {start:unavailable,stop};}
