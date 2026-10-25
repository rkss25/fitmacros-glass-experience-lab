import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Easing} from 'react-native';
import {cardFill,colors} from './tokens';

/** Flat content response: gentle visible dimming, never glass growth or blur. */
export function useMattePress(minimumMs=150,restColor=cardFill,pressedColor=colors.cardPressed){
 const [tone]=useState(()=>new Animated.Value(0));
 const pressedAt=useRef(0);
 const releaseTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const actionTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const reduced=useRef(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(active)reduced.current=v;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduced.current=v;});
  return ()=>{active=false;sub.remove();
   if(releaseTimer.current)clearTimeout(releaseTimer.current);
   if(actionTimer.current)clearTimeout(actionTimer.current);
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
  if(actionTimer.current)clearTimeout(actionTimer.current);
  const delay=remaining();
  if(delay)actionTimer.current=setTimeout(()=>{actionTimer.current=null;callback();},delay);
  else callback();
 };
 const color=tone.interpolate({inputRange:[0,1],outputRange:[restColor,pressedColor]});
 return {color,trigger,release,runAction};
}
