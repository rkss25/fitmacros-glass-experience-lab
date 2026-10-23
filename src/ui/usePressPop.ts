import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

/** Shared glass-only touch response: preserve an observable bloom on a quick tap.
 * Use runAction for navigation, dismissal and menu opening so the feedback is not
 * unmounted before users can see it. No vertical displacement or global shrink. */
export function usePressPop({minimumMs=155,nativeGrowth=false}:{
 minimumMs?:number;nativeGrowth?:boolean;
}={}){
 const [scale]=useState(()=>new Animated.Value(1));
 const [shine]=useState(()=>new Animated.Value(0));
 const pressedAt=useRef(0),releaseTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const actionTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const reduced=useRef(false);
 const nativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
 useEffect(()=>{
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(alive)reduced.current=v;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduced.current=v;});
  return ()=>{
   alive=false;sub.remove();
   if(releaseTimer.current)clearTimeout(releaseTimer.current);
   if(actionTimer.current)clearTimeout(actionTimer.current);
   scale.stopAnimation();shine.stopAnimation();
  };
 },[scale,shine]);
 const reset=()=>{
  if(nativeGlass&&!nativeGrowth||reduced.current){scale.setValue(1);shine.setValue(0);return;}
  Animated.parallel([
   Animated.spring(scale,{toValue:1,friction:9,tension:185,useNativeDriver:true}),
   Animated.timing(shine,{toValue:0,duration:150,useNativeDriver:true})
  ]).start();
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
 const remaining=()=>reduced.current?0:Math.max(0,minimumMs-(Date.now()-pressedAt.current));
 const release=()=>{
  if(!pressedAt.current)return;
  if(releaseTimer.current)clearTimeout(releaseTimer.current);
  const delay=remaining();
  if(delay===0)reset();
  else releaseTimer.current=setTimeout(()=>{releaseTimer.current=null;reset();},delay);
 };
 const runAction=(action:()=>void)=>{
  if(!pressedAt.current)trigger(); // accessibility activation without touch down
  if(actionTimer.current)clearTimeout(actionTimer.current);
  const delay=remaining();
  if(delay===0)action();
  else actionTimer.current=setTimeout(()=>{actionTimer.current=null;action();},delay);
 };
 return {scale,shine,trigger,release,runAction,minimumMs};
}
