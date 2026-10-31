import React,{useRef} from 'react';
import {Animated,Pressable} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {GlassSurface,useReduceTransparency} from './GlassSurface';
import {usePressPop} from './usePressPop';
import {useAppearance} from './appearance';
import {colors} from './tokens';

type Props={label:string;onPress:()=>void;children:React.ReactNode;size?:number;disabled?:boolean;testID?:string};
const nativeGlass=isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();

/** Plus-only ownership. Let iOS perform its own interactive Liquid Glass
 * deformation; do not add a Pan recognizer, synthetic scaling or a white
 * bloom over its native material. Unsupported/reduced-transparency iOS uses
 * the standard bounded glass press feedback.
 */
export function LiquidPlusAction({label,onPress,children,size=62,disabled=false,testID}:Props){
 const {isDark}=useAppearance();
 const reduceTransparency=useReduceTransparency();
 const useSystemGlass=nativeGlass&&!reduceTransparency;
 const consumedHold=useRef(false);
 const {scale,shine,trigger,release,cancel,runAction}=usePressPop({nativeGrowth:true});
 const smallNativeGrowth=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1.04],extrapolate:'clamp'});

 return <Pressable testID={testID} accessible accessibilityRole="button"
  accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled}
  accessibilityHint="Tap to log food. Hold and drag for the Plus glass interaction; release without logging."
  accessibilityActions={[{name:'activate',label}]}
  onAccessibilityAction={event=>{
   if(event.nativeEvent.actionName==='activate'&&!disabled)runAction(onPress);
  }}
  onPressIn={()=>{consumedHold.current=false;trigger();}}
  onLongPress={()=>{consumedHold.current=true;}}
  delayLongPress={320}
  pressRetentionOffset={{top:32,bottom:32,left:32,right:32}}
  onPressOut={release}
  onTouchCancel={()=>{cancel();consumedHold.current=false;}}
  onPress={()=>{if(!consumedHold.current)runAction(onPress);}}
  style={{width:size,height:size,borderRadius:size/2,opacity:disabled?0.4:1}}>
  {useSystemGlass?
   <Animated.View style={{width:size,height:size,borderRadius:size/2,
    transform:[{scale:smallNativeGrowth}]}}>
    <GlassView glassEffectStyle="regular" isInteractive={!disabled}
     colorScheme={isDark?'dark':'light'} tintColor={colors.accent}
     style={{width:size,height:size,borderRadius:size/2,
      alignItems:'center',justifyContent:'center'}}>
     {children}
    </GlassView>
   </Animated.View>:
   <Animated.View style={{width:size,height:size,transform:[{scale}]}}>
    <GlassSurface variant="solidAccent" radius={size/2} interactive={!disabled}
     shine={shine} style={{width:size,height:size,borderRadius:size/2,
      alignItems:'center',justifyContent:'center'}}>
     {children}
    </GlassSurface>
   </Animated.View>}
 </Pressable>;
}
