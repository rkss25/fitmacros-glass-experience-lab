import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform} from 'react-native';
/** Small positional elasticity for fallback GLASS controls only; never shrink scale. */
export function usePressPop(){
 const [lift]=useState(()=>new Animated.Value(0)),reduced=useRef(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)reduced.current=value;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',value=>{reduced.current=value;});
  return ()=>{active=false;sub.remove();lift.stopAnimation();};
 },[lift]);
 const animate=(toValue:number)=>{
  lift.stopAnimation();
  // Supported iOS glass owns its native tactile response; do not animate over it.
  if(Platform.OS==='ios'||reduced.current){lift.setValue(0);return;}
  Animated.spring(lift,{toValue,useNativeDriver:true,friction:toValue===0?9:14,tension:toValue===0?175:230}).start();
 };
 return {lift,trigger:()=>animate(-1.4),release:()=>animate(0)};
}
