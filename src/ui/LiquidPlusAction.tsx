import React,{useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,View} from 'react-native';
import {GlassSurface} from './GlassSurface';
import {usePressPop} from './usePressPop';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};

/** Web/PWA/Android Plus-only approximation. Pressable keeps tap, keyboard
 * accessibility and action ownership; a hold stretches only the glass blob.
 * The center glyph and the original circular touch target stay anchored.
 */
export function LiquidPlusAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 const [reduceMotion,setReduceMotion]=useState(false);
 const held=useRef(false),consumedHold=useRef(false);
 const origin=useRef({x:0,y:0});
 const [stretchX]=useState(()=>new Animated.Value(1));
 const [stretchY]=useState(()=>new Animated.Value(1));
 const [offsetX]=useState(()=>new Animated.Value(0));
 const [offsetY]=useState(()=>new Animated.Value(0));
 const {scale,trigger,release,runAction}=usePressPop({nativeGrowth:true});
 useEffect(()=>{
  if(Platform.OS==='web')return;
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(alive)setReduceMotion(value);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{alive=false;sub.remove();};
 },[]);
 const restore=()=>{
  const opts={friction:9,tension:160,useNativeDriver:true};
  [stretchX,stretchY].forEach(value=>Animated.spring(value,{toValue:1,...opts}).start());
  [offsetX,offsetY].forEach(value=>Animated.spring(value,{toValue:0,...opts}).start());
 };
 const drag=(x:number,y:number)=>{
  if(!held.current||reduceMotion)return;
  const dx=Math.max(-size*1.4,Math.min(size*1.4,x-origin.current.x));
  const dy=Math.max(-size*1.4,Math.min(size*1.4,y-origin.current.y));
  const sx=1+Math.min(.62,Math.abs(dx)/size*.48);
  const sy=1+Math.min(.62,Math.abs(dy)/size*.48);
  stretchX.setValue(sx);stretchY.setValue(sy);
  offsetX.setValue(Math.sign(dx)*(sx-1)*size/2);
  offsetY.setValue(Math.sign(dy)*(sy-1)*size/2);
 };
 const pointerProps=Platform.OS==='web'?{
  onPointerMove:(event:{nativeEvent:{pageX:number;pageY:number}})=>
   drag(event.nativeEvent.pageX,event.nativeEvent.pageY)
 }:{};
 return <Pressable {...pointerProps} testID={testID} accessibilityRole="button"
  accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled}
  accessibilityHint="Tap to activate. Hold and drag to stretch the Plus, release to reset."
  onPressIn={event=>{
   origin.current={x:event.nativeEvent.pageX,y:event.nativeEvent.pageY};
   held.current=false;consumedHold.current=false;trigger();
  }}
  onLongPress={()=>{held.current=true;consumedHold.current=true;}}
  delayLongPress={320} pressRetentionOffset={{top:130,bottom:130,left:130,right:130}}
  onTouchMove={event=>drag(event.nativeEvent.pageX,event.nativeEvent.pageY)}
  onPressOut={()=>{held.current=false;release();restore();}}
  onPress={()=>{if(!consumedHold.current)runAction(onPress);}}
  style={{width:size,height:size,borderRadius:size/2}}>
  <Animated.View style={{width:size,height:size,justifyContent:'center',alignItems:'center',
   transform:[{scale}]}}>
   <Animated.View testID="plus-anchored-glass" pointerEvents="none"
    style={{position:'absolute',top:0,left:0,width:size,height:size,borderRadius:size/2,
     transform:[{translateX:offsetX},{translateY:offsetY},{scaleX:stretchX},{scaleY:stretchY}]}}>
    <GlassSurface variant="solidAccent" radius={size/2} interactive={false}
     style={{width:size,height:size,borderRadius:size/2}}/>
   </Animated.View>
   <View pointerEvents="none" style={{alignItems:'center',justifyContent:'center'}}>{children}</View>
  </Animated.View>
 </Pressable>;
}
