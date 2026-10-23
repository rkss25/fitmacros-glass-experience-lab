import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import Svg,{Defs,LinearGradient,Rect,Stop} from 'react-native-svg';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {FIXED_MODAL_HEADER_HEIGHT} from './headerMaterialMath';

type Edge='top';
// One gentle, scroll-triggered optical layer replaces three permanently stacked heavy blurs.
// Mask opacity eases away before the content area; it is never a painted opaque header.
const opticalMask='linear-gradient(to bottom,rgba(0,0,0,.86) 0%,rgba(0,0,0,.8) 28%,rgba(0,0,0,.45) 64%,transparent 100%)';
const tintMask='linear-gradient(to bottom,rgba(0,0,0,.72) 0%,rgba(0,0,0,.42) 48%,transparent 100%)';

export function EdgeBlur({edge,height,strength=1}:{edge:Edge;height:number;strength?:number}){
 const amount=Math.max(0,Math.min(1,strength));
 if(amount<=.001)return null;
 const web=Platform.OS==='web';
 return <View testID={edge+'-navigation-blur'} pointerEvents="none" style={{
  position:'absolute',left:0,right:0,top:0,height,overflow:'hidden',
  backgroundColor:'transparent',opacity:web?amount:1
 }}>
  {web?<>
   <View testID={edge+'-blur-optical'} pointerEvents="none" style={{
    position:'absolute',top:0,bottom:0,left:0,right:0,backgroundColor:'transparent',
    backdropFilter:'blur(11px)',WebkitBackdropFilter:'blur(11px)',
    maskImage:opticalMask,WebkitMaskImage:opticalMask
   } as unknown as ViewStyle}/>
   <View testID={edge+'-blur-tint'} pointerEvents="none" style={{
    position:'absolute',top:0,bottom:0,left:0,right:0,
    backgroundColor:'rgba(238,240,241,.055)',
    maskImage:tintMask,WebkitMaskImage:tintMask
   } as unknown as ViewStyle}/>
  </>:<>
   {Platform.OS==='ios'&&amount>.2&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable()&&
    <GlassView glassEffectStyle="regular" tintColor="#F6F7F8"
     style={{position:'absolute',top:0,left:0,right:0,height:'76%'}}/>}
   <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
    <Defs>
     <LinearGradient id="header-subtle-conceal" x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor="#EEF0F1" stopOpacity={.19*amount}/>
      <Stop offset="43%" stopColor="#EEF0F1" stopOpacity={.10*amount}/>
      <Stop offset="78%" stopColor="#EEF0F1" stopOpacity={.025*amount}/>
      <Stop offset="100%" stopColor="#EEF0F1" stopOpacity={0}/>
     </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill="url(#header-subtle-conceal)"/>
   </Svg>
  </>}
 </View>;
}
/** The fixed-sheet optical boundary ends at the 68px header/button row, not below it. */
export function ModalHeaderBlur({height=FIXED_MODAL_HEADER_HEIGHT,strength=0}:{
 height?:number;strength?:number;
}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height} strength={strength}/>
 </View>;
}
