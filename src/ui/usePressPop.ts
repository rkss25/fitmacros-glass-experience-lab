import {useCallback,useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,AppState,Easing,Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

/** Single ordinary feedback owner for existing RN controls.
 * Native system Liquid Glass owns its own press physics. A user action fires
 * immediately on activation, never after a synthetic animation dwell.
 * Legacy configuration remains accepted for existing consumers.
 */
export function usePressPop({minimumMs=155,nativeGrowth=false,nativeImmediate=Platform.OS==='ios',queueActions=false,onRest}:{
 minimumMs?:number;nativeGrowth?:boolean;nativeImmediate?:boolean;queueActions?:boolean;onRest?:()=>void;
}={}){
 const [scale]=useState(()=>new Animated.Value(1));
 const [shine]=useState(()=>new Animated.Value(0));
 const pressed=useRef(false),inFlight=useRef(false),reduced=useRef(false);
 const onRestRef=useRef(onRest);
 useEffect(()=>{onRestRef.current=onRest;},[onRest]);
 const nativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
 const systemOwnsPress=nativeGlass&&(nativeImmediate||!nativeGrowth);
 const cancel=useCallback(()=>{
  pressed.current=false;inFlight.current=false;
  scale.stopAnimation();shine.stopAnimation();
  scale.setValue(1);shine.setValue(0);
  onRestRef.current?.();
 },[scale,shine]);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)reduced.current=value;}).catch(()=>{});
  const motion=AccessibilityInfo.addEventListener('reduceMotionChanged',value=>{reduced.current=value;});
  const background=Platform.OS==='web'?null:AppState.addEventListener('change',state=>{
   if(state!=='active')cancel();
  });
  const blur=()=>cancel();
  const hidden=()=>{if(document.visibilityState==='hidden')cancel();};
  if(Platform.OS==='web'&&typeof window!=='undefined'){
   window.addEventListener('blur',blur);
   document.addEventListener('visibilitychange',hidden);
  }
  return ()=>{
   active=false;motion.remove();background?.remove();
   if(Platform.OS==='web'&&typeof window!=='undefined'){
    window.removeEventListener('blur',blur);
    document.removeEventListener('visibilitychange',hidden);
   }
   scale.stopAnimation();shine.stopAnimation();
  };
 },[cancel,scale,shine]);
 const trigger=()=>{
  pressed.current=true;inFlight.current=false;
  if(systemOwnsPress||reduced.current)return;
  scale.stopAnimation();
  Animated.timing(scale,{toValue:1.025,duration:85,easing:Easing.out(Easing.quad),
   useNativeDriver:true}).start();
 };
 const release=()=>{
  if(!pressed.current)return;
  pressed.current=false;
  if(systemOwnsPress||reduced.current){cancel();return;}
  scale.stopAnimation();
  Animated.timing(scale,{toValue:1,duration:145,easing:Easing.out(Easing.cubic),
   useNativeDriver:true}).start(({finished})=>{if(finished)onRestRef.current?.();});
 };
 const runAction=(action:()=>void)=>{
  // Suppress duplicate dispatch in one activation only, not legitimate taps.
  if(queueActions&&inFlight.current)return;
  if(queueActions){
   inFlight.current=true;
   Promise.resolve().then(()=>{inFlight.current=false;});
  }
  release();
  action();
 };
 return {scale,shine,trigger,release,cancel,runAction,minimumMs};
}
