import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Animated,Easing,Platform} from 'react-native';
import {useFocusEffect} from 'expo-router';
import {useNativeSpeech} from './NativeSpeech';
import {useReducedMotion} from './motionPreference';
import {showToast} from './ToastMaster';

export type InlineSpeechPhase='idle'|'requesting'|'recording'|'transcribing';
const waveformBars=25;
const idleLevel=0.11;
// A bounded presentation hold, not a recognition delay or microphone lease.
export const minimumTranscribingMs=600;
function meterLevel(value:number){return Math.max(idleLevel,Math.min(1,Number.isFinite(value)?value/10:0));}

/** Inline speech is a query input, not AI food interpretation. One native
 * recognition lease serves both this and Log Food; no saved audio or new modal.
 * Waveform updates are native-driver transforms, not a screen render loop. */
export function useInlineSpeechSearch({enabled,onTranscript}:{enabled:boolean;onTranscript:(text:string)=>void}){
 const {start,stop,finish}=useNativeSpeech();
 const reduced=useReducedMotion();
 const [phase,setPhase]=useState<InlineSpeechPhase>('idle');
 const phaseRef=useRef<InlineSpeechPhase>('idle');
 const generation=useRef(0);
 const transcript=useRef('');
 const transcriptionStarted=useRef<number|null>(null);
 const presentationTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const callback=useRef(onTranscript);
 const enabledRef=useRef(enabled);
 useLayoutEffect(()=>{callback.current=onTranscript;enabledRef.current=enabled;},[enabled,onTranscript]);
 const [bars]=useState(()=>Array.from({length:waveformBars},()=>new Animated.Value(idleLevel)));
 const history=useRef(Array<number>(waveformBars).fill(idleLevel));
 const animation=useRef<Animated.CompositeAnimation|null>(null);
 const set=useCallback((next:InlineSpeechPhase)=>{phaseRef.current=next;setPhase(next);},[]);
 const resetWave=useCallback(()=>{
  animation.current?.stop();animation.current=null;
  history.current.fill(idleLevel);bars.forEach(bar=>bar.setValue(idleLevel));
 },[bars]);
 const clearPresentation=useCallback(()=>{
  if(presentationTimer.current!==null)clearTimeout(presentationTimer.current);
  presentationTimer.current=null;transcriptionStarted.current=null;
 },[]);
 const cancel=useCallback(()=>{
  if(phaseRef.current==='idle')return;
  generation.current++;clearPresentation();stop();transcript.current='';resetWave();set('idle');
 },[clearPresentation,resetWave,set,stop]);
 useFocusEffect(useCallback(()=>()=>cancel(),[cancel]));
 useLayoutEffect(()=>{if(!enabled)cancel();},[enabled,cancel]);
 useEffect(()=>()=>{generation.current++;clearPresentation();stop();animation.current?.stop();},[clearPresentation,stop]);

 const begin=useCallback(()=>{
  if(!enabled||phaseRef.current!=='idle')return;
  if(Platform.OS!=='ios'){showToast('warning','Voice search unavailable');return;}
  const token=++generation.current;
  clearPresentation();transcript.current='';resetWave();set('requesting');
  const current=()=>generation.current===token&&enabledRef.current;
  void start({
   onStart:()=>{if(current()&&phaseRef.current==='requesting')set('recording');},
   onResult:words=>{if(current())transcript.current=words;},
   onVolume:value=>{
    if(!current()||phaseRef.current!=='recording'||reduced)return;
    history.current.push(meterLevel(value));history.current.shift();
    animation.current?.stop();
    animation.current=Animated.parallel(bars.map((bar,index)=>Animated.timing(bar,{
     toValue:history.current[index]!,duration:80,easing:Easing.linear,useNativeDriver:true
    })));
    animation.current.start();
   },
   onEnd:()=>{
    if(!current())return;
    const text=transcript.current.replace(/\s+/g,' ').trim();
    // Native end has released recognition. Retire its token immediately;
    // only the UI handoff may remain pending, and it is cancellable.
    const delivery=++generation.current;
    transcript.current='';resetWave();
    const started=transcriptionStarted.current;
    const remaining=started===null?0:Math.max(0,minimumTranscribingMs-(Date.now()-started));
    const deliver=()=>{
     if(generation.current!==delivery||!enabledRef.current)return;
     clearPresentation();set('idle');
     if(text)callback.current(text);
     else showToast('warning','No speech detected');
    };
    if(remaining>0)presentationTimer.current=setTimeout(deliver,remaining);
    else deliver();
   },
   onError:message=>{
    if(!current())return;
    generation.current++;clearPresentation();stop();transcript.current='';resetWave();set('idle');
    const noSpeech=/no.speech|no speech|no match/i.test(message);
    showToast(noSpeech?'warning':'failure',noSpeech?'No speech detected':
     /permission|denied/i.test(message)?'Microphone access denied':'Voice search failed');
   },
   onInterrupted:()=>{if(current())cancel();}
  },{continuous:true});
 },[enabled,bars,reduced,resetWave,set,start,stop,cancel,clearPresentation]);
 const complete=useCallback(()=>{
  if(phaseRef.current!=='recording')return;
  resetWave();transcriptionStarted.current=Date.now();set('transcribing');finish();
 },[finish,resetWave,set]);
 return {phase,busy:phase!=='idle',bars,begin,cancel,complete};
}
