import React,{useEffect,useState} from 'react';
import {AccessibilityInfo,Animated,View,type ViewStyle} from 'react-native';
import {ChevronDown} from 'lucide-react-native';
import {colors} from './tokens';

/** Single height-and-chevron disclosure vocabulary for touched Lab sections. */
function useMotionPreference(){
 const [reduce,setReduce]=useState(false);
 useEffect(()=>{
  AccessibilityInfo.isReduceMotionEnabled().then(setReduce).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduce);
  return ()=>sub.remove();
 },[]);
 return reduce;
}
const DURATION=220;
export function DisclosureChevron({expanded,size=20}:{expanded:boolean;size?:number}){
 const reduce=useMotionPreference();
 const [angle]=useState(()=>new Animated.Value(expanded?1:0));
 useEffect(()=>{
  Animated.timing(angle,{toValue:expanded?1:0,duration:reduce?0:DURATION,
   useNativeDriver:true}).start();
 },[expanded,reduce,angle]);
 return <Animated.View pointerEvents="none" style={{transform:[{
  rotate:angle.interpolate({inputRange:[0,1],outputRange:['0deg','180deg']})
 }]}}>
  <ChevronDown size={size} color={colors.muted}/>
 </Animated.View>;
}
/** Keep content mounted so layout is measured and no state/scroll data is lost. */
export function CollapsibleContent({expanded,children,style,testID}:{
 expanded:boolean;children:React.ReactNode;style?:ViewStyle;testID?:string;
}){
 const reduce=useMotionPreference();
 const [natural,setNatural]=useState(0);
 const [height]=useState(()=>new Animated.Value(0));
 useEffect(()=>{
  Animated.timing(height,{toValue:expanded?natural:0,duration:reduce?0:DURATION,
   useNativeDriver:false}).start();
 },[expanded,natural,reduce,height]);
 return <Animated.View testID={testID} pointerEvents={expanded?'auto':'none'}
  accessibilityElementsHidden={!expanded} importantForAccessibility={expanded?'auto':'no-hide-descendants'}
  style={[{height,overflow:'hidden'},style]}>
  <View onLayout={event=>{
   const next=event.nativeEvent.layout.height;
   setNatural(previous=>Math.abs(previous-next)>.5?next:previous);
  }}>{children}</View>
 </Animated.View>;
}
