import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Easing,Platform} from 'react-native';
import {cardFill,colors} from './tokens';

/** The ONLY matte feedback controller.
 * Tap: one visible 150ms minimum press, then the action may dismiss the surface.
 * Selection: the same highlight persists solely while selected; no release animation.
 * No other timer, highlight overlay, or consumer-specific feedback implementation. */
export type MattePressMode='tap'|'selection';
export function useMattePress(minimumMs=150,restColor=cardFill,pressedColor=colors.cardPressed,
 mode:MattePressMode='tap',selected=false){
 const [tone]=useState(()=>new Animated.Value(0));
 const pressedAt=useRef(0);
 const releaseTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const actionTimers=useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
 const reduced=useRef(false);
 useEffect(()=>{
  const pendingTimers=actionTimers.current;
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(active)reduced.current=v;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduced.current=v;});
  return ()=>{active=false;sub.remove();
   if(releaseTimer.current)clearTimeout(releaseTimer.current);
   for(const timer of pendingTimers)clearTimeout(timer);
   pendingTimers.clear();
   tone.stopAnimation();
  };
 },[tone]);
 const fade=(value:number,duration:number)=>{
  Animated.timing(tone,{toValue:value,duration:reduced.current?0:duration,
   easing:Easing.out(Easing.cubic),useNativeDriver:false}).start();
 };
 const trigger=()=>{
  if(releaseTimer.current)clearTimeout(releaseTimer.current);
  pressedAt.current=Date.now();fade(1,65);
 };
 // Native iOS dispatches promptly; preserve the web/PWA/Android 150ms tactile dwell.
 const remaining=()=>reduced.current?0:Math.max(0,(Platform.OS==='ios'?60:minimumMs)-(Date.now()-pressedAt.current));
 const release=()=>{
  const delay=remaining();
  if(releaseTimer.current)clearTimeout(releaseTimer.current);
  if(delay)releaseTimer.current=setTimeout(()=>{releaseTimer.current=null;fade(0,190);},delay);
  else fade(0,190);
 };
 const runAction=(callback:()=>void)=>{
  if(!pressedAt.current)trigger();
  const delay=remaining();
  if(!delay){callback();return;}
  const timer=setTimeout(()=>{actionTimers.current.delete(timer);callback();},delay);
  actionTimers.current.add(timer);
 };
 // Selection never runs press-in/release animation. Its persistent state is
 // authoritative; an already selected single-choice row uses that same fill.
 const color=selected?pressedColor:mode==='selection'?restColor:
  tone.interpolate({inputRange:[0,1],outputRange:[restColor,pressedColor]});
 return {color,trigger,release,runAction};
}
