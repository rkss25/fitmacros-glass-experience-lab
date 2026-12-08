// Non-iOS adapter; the Lab's authorized recognition path is native iOS.
export type SpeechCallbacks={
 onStart:()=>void;
 onResult:(text:string,isFinal?:boolean)=>void;
 onEnd:()=>void;
 onError:(message:string)=>void;
 onVolume?:(level:number)=>void;
 onInterrupted?:()=>void;
};
export type SpeechOptions={continuous?:boolean};
const unavailable=async (callbacks:SpeechCallbacks,_options?:SpeechOptions):Promise<boolean>=>{
 callbacks.onError('Speech recognition is unavailable on this device.');
 return false;
};
const stop=()=>{};
export function useNativeSpeech(){return {start:unavailable,stop,finish:stop};}
