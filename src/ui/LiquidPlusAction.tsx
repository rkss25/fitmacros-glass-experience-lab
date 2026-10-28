import React,{useCallback,useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,View} from 'react-native';
import {GlassSurface} from './GlassSurface';
import {usePressPop} from './usePressPop';
import {plusDeformation} from './plusDeformation';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};

/** Web/PWA/Android Plus: ordinary glass grow and glow plus a small,
 * directional one-axis stretch on a long drag. Never enlarge the whole
 * circle in both dimensions; its icon and hit target remain anchored.
 */
export function LiquidPlusAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 const [reduceMotion,setReduceMotion]=useState(false);
 const held=useRef(false),consumedHold=useRef(false);
 const origin=useRef({x:0,y:0});
 const [stretchX]=useState(()=>new Animated.Value(1));
 const [stretchY]=useState(()=>new Animated.Value(1));
 const [offsetX]=useState(()=>new Animated.Value(0));
 const [offsetY]=useState(()=>new Animated.Value(0));
 const {scale,shine,trigger,release,runAction}=usePressPop({nativeGrowth:true});

 const resetGeometry=useCallback((animated:boolean)=>{
  const values=[stretchX,stretchY,offsetX,offsetY];
  values.forEach((value,index)=>{
   value.stopAnimation();
   const target=index<2?1:0;
   if(animated)Animated.spring(value,{toValue:target,friction:10,tension:185,
    useNativeDriver:true}).start();
   else value.setValue(target);
  });
 },[stretchX,stretchY,offsetX,offsetY]);
 useEffect(()=>{
  if(Platform.OS==='web'){
   if(typeof window==='undefined'||!window.matchMedia)return;
   const media=window.matchMedia('(prefers-reduced-motion: reduce)');
   const update=()=>setReduceMotion(media.matches);
   update();media.addEventListener?.('change',update);
   return ()=>media.removeEventListener?.('change',update);
  }
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(alive)setReduceMotion(value);}).catch(()=>{});
  const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduceMotion);
  return ()=>{alive=false;sub.remove();};
 },[]);
 useEffect(()=>{
  if(!disabled)return;
  held.current=false;consumedHold.current=false;
  resetGeometry(false);
 },[disabled,resetGeometry]);
 useEffect(()=>{
  if(Platform.OS!=='web'||typeof window==='undefined')return;
  const recover=()=>{held.current=false;resetGeometry(false);};
  window.addEventListener('blur',recover);
  const hidden=()=>{if(document.visibilityState==='hidden')recover();};
  document.addEventListener('visibilitychange',hidden);
  return ()=>{window.removeEventListener('blur',recover);
   document.removeEventListener('visibilitychange',hidden);};
 },[resetGeometry]);
 useEffect(()=>()=>{[stretchX,stretchY,offsetX,offsetY].forEach(value=>value.stopAnimation());},
  [stretchX,stretchY,offsetX,offsetY]);

 const drag=(x:number,y:number)=>{
  if(!held.current||reduceMotion||disabled)return;
  const shape=plusDeformation(x-origin.current.x,y-origin.current.y,size);
  stretchX.setValue(shape.scaleX);stretchY.setValue(shape.scaleY);
  offsetX.setValue(shape.offsetX);offsetY.setValue(shape.offsetY);
 };
 const pointerProps=Platform.OS==='web'?{
  onPointerMove:(event:{nativeEvent:{pageX:number;pageY:number}})=>
   drag(event.nativeEvent.pageX,event.nativeEvent.pageY)
 }:{};
 return <Pressable {...pointerProps} testID={testID} accessibilityRole="button"
  accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled}
  accessibilityHint="Tap to log food. Hold and drag for subtle Plus glass feedback; release without logging."
  onPressIn={event=>{
   origin.current={x:event.nativeEvent.pageX,y:event.nativeEvent.pageY};
   held.current=false;consumedHold.current=false;
   resetGeometry(false);trigger();
  }}
  onLongPress={()=>{held.current=true;consumedHold.current=true;}}
  delayLongPress={320} pressRetentionOffset={{top:32,bottom:32,left:32,right:32}}
  onTouchMove={event=>drag(event.nativeEvent.pageX,event.nativeEvent.pageY)}
  onPressOut={()=>{held.current=false;release();resetGeometry(!reduceMotion);}}
  onPress={()=>{if(!consumedHold.current)runAction(onPress);}}
  style={{width:size,height:size,borderRadius:size/2,opacity:disabled?0.4:1}}>
  <Animated.View style={{width:size,height:size,justifyContent:'center',alignItems:'center',
   transform:[{scale}]}}>
   <Animated.View testID="plus-anchored-glass" pointerEvents="none"
    style={{position:'absolute',top:0,left:0,width:size,height:size,borderRadius:size/2,
     transform:[{translateX:offsetX},{translateY:offsetY},{scaleX:stretchX},{scaleY:stretchY}]}}>
    <GlassSurface variant="solidAccent" radius={size/2} shine={shine} halo={false}
     style={{width:size,height:size,borderRadius:size/2}}/>
   </Animated.View>
   <View pointerEvents="none" style={{alignItems:'center',justifyContent:'center'}}>{children}</View>
  </Animated.View>
 </Pressable>;
}
