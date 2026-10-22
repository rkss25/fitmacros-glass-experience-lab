import {useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated} from 'react-native';
export function usePressPop(){
 const [scale]=useState(()=>new Animated.Value(1)),reduced=useRef(false);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)reduced.current=value;}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',value=>{reduced.current=value;});
  return ()=>{active=false;sub.remove();scale.stopAnimation();};
 },[scale]);
 const trigger=()=>{
  scale.stopAnimation();
  if(reduced.current){scale.setValue(1);return;}
  Animated.spring(scale,{toValue:.978,friction:11,tension:230,useNativeDriver:true}).start();
 };
 const release=()=>{
  scale.stopAnimation();
  if(reduced.current){scale.setValue(1);return;}
  Animated.spring(scale,{toValue:1,friction:10,tension:180,useNativeDriver:true}).start();
 };
 return {scale,trigger,release};
}
