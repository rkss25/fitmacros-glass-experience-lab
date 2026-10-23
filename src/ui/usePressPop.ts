import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform} from 'react-native';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

/** Optical bloom on fallback glass: grows about its CENTER and catches light.
 * Native iOS Liquid Glass provides its own interaction and is never over-animated. */
export function usePressPop(){
 const [scale]=useState(()=>new Animated.Value(1));
 const [shine]=useState(()=>new Animated.Value(0));
 const reduced=useRef(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)reduced.current=value;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',value=>{reduced.current=value;});
  return ()=>{active=false;sub.remove();scale.stopAnimation();shine.stopAnimation();};
 },[scale,shine]);
 const nativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
 const animate=(pressed:boolean)=>{
  scale.stopAnimation();shine.stopAnimation();
  if(nativeGlass||reduced.current){scale.setValue(1);shine.setValue(0);return;}
  Animated.parallel([
   Animated.spring(scale,{toValue:pressed?1.13:1,friction:pressed?13:8,
    tension:pressed?260:180,useNativeDriver:true}),
   Animated.timing(shine,{toValue:pressed?.85:0,duration:pressed?95:170,useNativeDriver:true})
  ]).start();
 };
 return {scale,shine,trigger:()=>animate(true),release:()=>animate(false)};
}
