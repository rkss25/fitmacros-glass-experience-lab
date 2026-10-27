import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

/** Shared glass-only touch response: preserve an observable bloom on a quick tap.
 * Use runAction for navigation, dismissal and menu opening so the feedback is not
 * unmounted before users can see it. No vertical displacement or global shrink. */
export function usePressPop({minimumMs=155,nativeGrowth=false,queueActions=false,onRest}:{
 minimumMs?:number;nativeGrowth?:boolean;queueActions?:boolean;onRest?:()=>void;
}={}){
 const [scale]=useState(()=>new Animated.Value(1));
 const [shine]=useState(()=>new Animated.Value(0));
 const pressedAt=useRef(0),releaseTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const actionTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const queuedTimers=useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
 const reduced=useRef(false);
 // The shared animation controller, not its screen, owns recovery completion.
 const onRestRef=useRef(onRest);
 useEffect(()=>{onRestRef.current=onRest;},[onRest]);
 const nativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
 useEffect(()=>{
  const pendingTimers=queuedTimers.current;
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(alive)reduced.current=v;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduced.current=v;});
  return ()=>{
   alive=false;sub.remove();
   if(releaseTimer.current)clearTimeout(releaseTimer.current);
   if(actionTimer.current)clearTimeout(actionTimer.current);
   for(const timer of pendingTimers)clearTimeout(timer);
   pendingTimers.clear();
   scale.stopAnimation();shine.stopAnimation();
  };
 },[scale,shine]);
 const finishRest=()=>{pressedAt.current=0;onRestRef.current?.();};
 const reset=()=>{
  if(nativeGlass&&!nativeGrowth||reduced.current){
   scale.setValue(1);shine.setValue(0);finishRest();return;
  }
  Animated.parallel([
   Animated.spring(scale,{toValue:1,friction:9,tension:185,useNativeDriver:true}),
   Animated.timing(shine,{toValue:0,duration:150,useNativeDriver:true})
  ]).start(({finished})=>{if(finished)finishRest();});
 };
 const trigger=()=>{
  if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
  pressedAt.current=Date.now();
  if(nativeGlass&&!nativeGrowth||reduced.current)return;
  Animated.parallel([
   Animated.spring(scale,{toValue:1.13,friction:13,tension:260,useNativeDriver:true}),
   Animated.timing(shine,{toValue:.88,duration:105,useNativeDriver:true})
  ]).start();
 };
 // Native iOS already renders interactive glass feedback: do not delay the action itself.
 // Native iOS never waits on a JS synthetic timer for a glass or flat action.
 const remaining=()=>reduced.current||Platform.OS==='ios'?0:Math.max(0,minimumMs-(Date.now()-pressedAt.current));
 const release=()=>{
  if(!pressedAt.current)return;
  if(releaseTimer.current)clearTimeout(releaseTimer.current);
  const delay=remaining();
  if(delay===0)reset();
  else releaseTimer.current=setTimeout(()=>{releaseTimer.current=null;reset();},delay);
 };
 const cancel=()=>{
  if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
  if(actionTimer.current){clearTimeout(actionTimer.current);actionTimer.current=null;}
  for(const timer of queuedTimers.current)clearTimeout(timer);
  queuedTimers.current.clear();
  pressedAt.current=0;
  // A cancelled glass gesture is forcibly restored, never left mid-spring.
  scale.stopAnimation();shine.stopAnimation();
  scale.setValue(1);shine.setValue(0);
  onRestRef.current?.();
 };
 // System share sheets and browser popup focus shifts can swallow onPressOut.
 // Do not leave the shared controller in a stale pressed state on focus loss.
 useEffect(()=>{
  if(Platform.OS!=='web'||typeof window==='undefined')return;
  const recover=()=>{
   if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
   if(actionTimer.current){clearTimeout(actionTimer.current);actionTimer.current=null;}
   for(const timer of queuedTimers.current)clearTimeout(timer);
   queuedTimers.current.clear();
   pressedAt.current=0;
   scale.stopAnimation();shine.stopAnimation();
   scale.setValue(1);shine.setValue(0);
   onRestRef.current?.();
  };
  const onBlur=()=>recover();
  const onHidden=()=>{if(document.visibilityState==='hidden')recover();};
  window.addEventListener('blur',onBlur);
  document.addEventListener('visibilitychange',onHidden);
  return ()=>{window.removeEventListener('blur',onBlur);
   document.removeEventListener('visibilitychange',onHidden);};
 },[scale,shine]);
 const runAction=(action:()=>void)=>{
  if(!pressedAt.current)trigger(); // accessibility activation without touch down
  if(!queueActions&&actionTimer.current)clearTimeout(actionTimer.current);
  const delay=remaining();
  if(delay===0)action();
  else if(queueActions){
   const timer=setTimeout(()=>{queuedTimers.current.delete(timer);action();},delay);
   queuedTimers.current.add(timer);
  }else actionTimer.current=setTimeout(()=>{actionTimer.current=null;action();},delay);
 };
 return {scale,shine,trigger,release,cancel,runAction,minimumMs};
}
