import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Easing} from 'react-native';
import {cardFill,colors} from './tokens';

/** Flat content response: gentle visible dimming, never glass growth or blur. */
export function useMattePress(minimumMs=150,restColor=cardFill,pressedColor=colors.cardPressed,settleBeforeAction=false){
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
  pressedAt.current=Date.now();fade(1,105);
 };
 const remaining=()=>reduced.current?0:Math.max(0,minimumMs-(Date.now()-pressedAt.current));
 const release=()=>{
  const delay=remaining();
  if(releaseTimer.current)clearTimeout(releaseTimer.current);
  if(delay)releaseTimer.current=setTimeout(()=>{releaseTimer.current=null;fade(0,190);},delay);
  else fade(0,190);
 };
 const runAction=(callback:()=>void)=>{
  if(!pressedAt.current)trigger();
  // Selection changes happen only AFTER the active surface fades back to rest.
  // Every rapid tap is dispatched; later taps never cancel earlier callbacks.
  const delay=remaining()+(settleBeforeAction&&!reduced.current?190:0);
  if(!delay){callback();return;}
  const timer=setTimeout(()=>{actionTimers.current.delete(timer);callback();},delay);
  actionTimers.current.add(timer);
 };
 const color=tone.interpolate({inputRange:[0,1],outputRange:[restColor,pressedColor]});
 return {color,trigger,release,runAction};
}
