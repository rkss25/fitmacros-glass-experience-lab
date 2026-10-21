import {useState} from 'react';
import {Animated} from 'react-native';

// Finish the entire feedback cycle even when the finger releases immediately.
export function usePressPop(){
 const [scale]=useState(()=>new Animated.Value(1));
 const trigger=()=>{
  scale.stopAnimation();
  scale.setValue(1);
  Animated.sequence([
   Animated.spring(scale,{toValue:1.035,useNativeDriver:true,friction:6,tension:220}),
   Animated.spring(scale,{toValue:1,useNativeDriver:true,friction:9,tension:140})
  ]).start();
 };
 return {scale,trigger};
}
