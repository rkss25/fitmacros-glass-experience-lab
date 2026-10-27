import React,{useEffect,useState} from 'react';
import {AccessibilityInfo} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {GlassSurface} from './GlassSurface';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};
const limit=(value:number)=>{'worklet';return Math.max(-13,Math.min(13,value));};

/** Native solid accent: tap to act; hold to glow and wobble, release to spring home.
 * Hold never invokes an action. Native-thread movement never rerenders app state.
 */
export function LiquidAccentAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 const [reduceMotion,setReduceMotion]=useState(false);
 const x=useSharedValue(0),y=useSharedValue(0),scale=useSharedValue(1),glow=useSharedValue(0);
 useEffect(()=>{
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(alive)setReduceMotion(v);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{alive=false;sub.remove();};
 },[]);
 const springHome=()=>{
  'worklet';
  x.set(withSpring(0,{damping:18,stiffness:220}));
  y.set(withSpring(0,{damping:18,stiffness:220}));
  scale.set(withSpring(1,{damping:18,stiffness:240}));
  glow.set(withTiming(0,{duration:170}));
 };
 const tap=Gesture.Tap().maxDuration(280).enabled(!disabled).onBegin(()=>{
  if(!reduceMotion)scale.set(withSpring(1.10,{damping:19,stiffness:300}));
  glow.set(withTiming(.75,{duration:90}));
 }).onEnd((_event,success)=>{
  if(success)scheduleOnRN(onPress);
 }).onFinalize(()=>springHome());
 const pan=Gesture.Pan().activateAfterLongPress(320).maxPointers(1).enabled(!disabled)
  .onStart(()=>{
   if(!reduceMotion)scale.set(withSpring(1.12,{damping:17,stiffness:220}));
   glow.set(withTiming(1,{duration:110}));
  }).onUpdate(event=>{
   if(reduceMotion)return;
   x.set(limit(event.translationX*.36));
   y.set(limit(event.translationY*.36));
  }).onFinalize(()=>springHome());
 const visual=useAnimatedStyle(()=>({
  transform:[{translateX:x.get()},{translateY:y.get()},{scale:scale.get()}]
 }));
 const bloom=useAnimatedStyle(()=>({opacity:glow.get()*.18}));
 return <GestureDetector gesture={Gesture.Race(tap,pan)}>
  <Animated.View testID={testID} accessible accessibilityRole="button" accessibilityLabel={label}
   accessibilityHint="Tap to activate, hold to move the glowing button, release to reset"
   accessibilityState={{disabled}}
   accessibilityActions={[{name:'activate',label}]}
   onAccessibilityAction={event=>{if(event.nativeEvent.actionName==='activate'&&!disabled)onPress();}}
   style={[{width:size,height:size,borderRadius:size/2,opacity:disabled?0.4:1},visual]}>
   <GlassSurface variant="solidAccent" radius={size/2} interactive={!disabled}
    style={{width:size,height:size,borderRadius:size/2,alignItems:'center',justifyContent:'center'}}>
    <Animated.View pointerEvents="none" style={[{
     position:'absolute',top:0,left:0,right:0,bottom:0,borderRadius:size/2,
     backgroundColor:'#FFFFFF'},bloom]}/>
    {children}
   </GlassSurface>
  </Animated.View>
 </GestureDetector>;
}
