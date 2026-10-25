import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,View,type ViewStyle} from 'react-native';
import {ChevronDown} from 'lucide-react-native';
import {colors} from './tokens';

/** Initially expanded sections use natural height on their first visible frame.
 * Only deliberate expansion changes animate height after initial measurement. */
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
export function CollapsibleContent({expanded,children,style,testID}:{
 expanded:boolean;children:React.ReactNode;style?:ViewStyle;testID?:string;
}){
 const reduce=useMotionPreference();
 const [natural,setNatural]=useState(0);
 const [height]=useState(()=>new Animated.Value(0));
 const lastExpanded=useRef(expanded);
 // A guarded render-phase prop/state sync keeps the render mode reactive.
 // React refs are read only in effects, never while rendering JSX.
 const [history,setHistory]=useState({expanded,hasToggled:false});
 if(history.expanded!==expanded){
  setHistory({expanded,hasToggled:true});
 }
 // Initial open sections retain natural height until an explicit toggle.
 useLayoutEffect(()=>{
  if(lastExpanded.current!==expanded){
   lastExpanded.current=expanded;
   if(natural>0){
    height.stopAnimation();
    Animated.timing(height,{toValue:expanded?natural:0,
     duration:reduce?0:DURATION,useNativeDriver:false}).start();
   }
   return;
  }
  height.stopAnimation();
  height.setValue(expanded?natural:0);
 },[expanded,natural,reduce,height]);
 const animationOwnsHeight=history.hasToggled&&natural>0;
 return <Animated.View testID={testID} pointerEvents={expanded?'auto':'none'}
  accessibilityElementsHidden={!expanded} importantForAccessibility={expanded?'auto':'no-hide-descendants'}
  style={[{height:animationOwnsHeight?height:expanded?undefined:0,overflow:'hidden'},style]}>
  <View onLayout={event=>{
   const next=event.nativeEvent.layout.height;
   if(!history.hasToggled)height.setValue(expanded?next:0);
   setNatural(previous=>Math.abs(previous-next)>.5?next:previous);
  }}>{children}</View>
 </Animated.View>;
}
