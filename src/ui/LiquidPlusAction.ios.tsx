import React,{useEffect,useState} from 'react';
import {AccessibilityInfo,View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {GlassSurface,useReduceTransparency} from './GlassSurface';
import {useAppearance} from './appearance';
import {colors} from './tokens';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};
const clamp=(value:number,min:number,max:number)=>{'worklet';return Math.max(min,Math.min(max,value));};
const nativeGlass=isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();

/** Special central Plus only: the material stretches from its anchored origin.
 * A tap activates. Holding and dragging previews the elastic material, never
 * dispatches a logging action on release. Other accent actions use GlassControl.
 */
export function LiquidPlusAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 const {isDark}=useAppearance();
 const reduceTransparency=useReduceTransparency();
 const [reduceMotion,setReduceMotion]=useState(false);
 const stretchX=useSharedValue(1),stretchY=useSharedValue(1);
 const offsetX=useSharedValue(0),offsetY=useSharedValue(0);
 const pulse=useSharedValue(1),glow=useSharedValue(0);
 useEffect(()=>{
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(alive)setReduceMotion(value);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{alive=false;sub.remove();};
 },[]);
 const restore=()=>{
  'worklet';
  stretchX.set(withSpring(1,{damping:18,stiffness:220}));
  stretchY.set(withSpring(1,{damping:18,stiffness:220}));
  offsetX.set(withSpring(0,{damping:18,stiffness:220}));
  offsetY.set(withSpring(0,{damping:18,stiffness:220}));
  pulse.set(withSpring(1,{damping:18,stiffness:250}));
  glow.set(withTiming(0,{duration:170}));
 };
 const tap=Gesture.Tap().maxDuration(280).enabled(!disabled)
  .onBegin(()=>{
   if(!reduceMotion)pulse.set(withSpring(1.07,{damping:18,stiffness:280}));
   glow.set(withTiming(.65,{duration:95}));
  })
  .onEnd((_event,success)=>{if(success)scheduleOnRN(onPress);})
  .onFinalize(()=>restore());
 const pan=Gesture.Pan().activateAfterLongPress(320).maxPointers(1).enabled(!disabled)
  .onStart(()=>{glow.set(withTiming(1,{duration:100}));})
  .onUpdate(event=>{
   if(reduceMotion)return;
   const dx=clamp(event.translationX,-size*1.4,size*1.4);
   const dy=clamp(event.translationY,-size*1.4,size*1.4);
   // The circle's original edge remains in place while the opposite edge
   // elastically extends toward the finger. Never translate the whole button.
   const sx=1+Math.min(.62,Math.abs(dx)/size*.48);
   const sy=1+Math.min(.62,Math.abs(dy)/size*.48);
   stretchX.set(sx);stretchY.set(sy);
   offsetX.set(Math.sign(dx)*(sx-1)*size/2);
   offsetY.set(Math.sign(dy)*(sy-1)*size/2);
  })
  .onFinalize(()=>restore());
 const shape=useAnimatedStyle(()=>({transform:[
  {translateX:offsetX.get()},{translateY:offsetY.get()},
  {scaleX:stretchX.get()},{scaleY:stretchY.get()}
 ]}));
 const press=useAnimatedStyle(()=>({transform:[{scale:pulse.get()}]}));
 const bloom=useAnimatedStyle(()=>({opacity:glow.get()*.18}));
 return <GestureDetector gesture={Gesture.Race(tap,pan)}>
  <Animated.View testID={testID} accessible accessibilityRole="button" accessibilityLabel={label}
   accessibilityHint="Tap to activate. Hold and drag to stretch the Plus, release to reset."
   accessibilityState={{disabled}} accessibilityActions={[{name:'activate',label}]}
   onAccessibilityAction={event=>{if(event.nativeEvent.actionName==='activate'&&!disabled)onPress();}}
   style={[{width:size,height:size,opacity:disabled?0.4:1,
    alignItems:'center',justifyContent:'center'},press]}>
   <Animated.View pointerEvents="none" testID="plus-anchored-glass"
    style={[{position:'absolute',top:0,left:0,width:size,height:size,borderRadius:size/2},shape]}>
    {nativeGlass&&!reduceTransparency?
     <GlassView glassEffectStyle="regular" isInteractive colorScheme={isDark?'dark':'light'}
      tintColor={colors.accent} style={{width:size,height:size,borderRadius:size/2}}/>:
     <GlassSurface variant="solidAccent" radius={size/2} halo={false}
      style={{width:size,height:size,borderRadius:size/2}}/>}
    <Animated.View pointerEvents="none" style={[{position:'absolute',top:0,right:0,bottom:0,left:0,
     borderRadius:size/2,backgroundColor:'#FFFFFF'},bloom]}/>
   </Animated.View>
   <View pointerEvents="none" style={{alignItems:'center',justifyContent:'center'}}>{children}</View>
  </Animated.View>
 </GestureDetector>;
}
