import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import Svg,{Defs,LinearGradient,Rect,Stop} from 'react-native-svg';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {FIXED_MODAL_HEADER_HEIGHT} from './headerMaterialMath';
import {colors,fixedModalFill} from './tokens';
import {useAppearance} from './appearance';
import {useReduceTransparency} from './GlassSurface';

type Edge='top';
// Scroll-gated concealment: optical diffusion plus a neutral, masked readability veil.
// The veil is strong where labels sit and fades to zero without a hard line.
const opticalMask='linear-gradient(to bottom,black 0%,rgba(0,0,0,.96) 40%,rgba(0,0,0,.66) 68%,transparent 100%)';
const tintMask='linear-gradient(to bottom,black 0%,rgba(0,0,0,.92) 37%,rgba(0,0,0,.63) 64%,rgba(0,0,0,.22) 84%,transparent 100%)';

export function EdgeBlur({edge,height,strength=1,fixedSheet=false}:{edge:Edge;height:number;strength?:number;fixedSheet?:boolean}){
 const {isDark}=useAppearance();
 const reduceTransparency=useReduceTransparency();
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
    backdropFilter:'blur(21px) saturate(100%)',WebkitBackdropFilter:'blur(21px) saturate(100%)',
    maskImage:opticalMask,WebkitMaskImage:opticalMask
   } as unknown as ViewStyle}/>
   <View testID={edge+'-blur-tint'} pointerEvents="none" style={{
    position:'absolute',top:0,bottom:0,left:0,right:0,
    backgroundColor:reduceTransparency?(isDark?'rgba(16,16,18,.96)':'rgba(238,240,241,.96)'):
     isDark&&fixedSheet?'rgba(28,28,30,.75)':isDark?'rgba(16,16,18,.75)':'rgba(238,240,241,.75)',
    maskImage:tintMask,WebkitMaskImage:tintMask
   } as unknown as ViewStyle}/>
  </>:<>
   {Platform.OS==='ios'&&!reduceTransparency&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable()&&
    <GlassView glassEffectStyle={{style:amount>.2?'regular':'none',animate:true,animationDuration:0.16}}
     colorScheme={isDark?'dark':'light'}
     style={{position:'absolute',top:0,left:0,right:0,
      height:fixedSheet&&Platform.OS==='ios'?height-16:'78%'}}/>}
   <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
    <Defs>
     <LinearGradient id="header-subtle-conceal" x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={(reduceTransparency ? 0.96 : 0.62)*amount}/>
      <Stop offset="48%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={(reduceTransparency ? 0.92 : 0.55)*amount}/>
      <Stop offset="75%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={(reduceTransparency ? 0.34 : 0.17)*amount}/>
      <Stop offset="100%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={0}/>
     </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill="url(#header-subtle-conceal)"/>
   </Svg>
  </>}
 </View>;
}
/** The scroll-gated optical material covers the control row and fades into content without any divider. */
export function ModalHeaderBlur({height=FIXED_MODAL_HEADER_HEIGHT,strength=0}:{
 height?:number;strength?:number;
}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height} strength={strength} fixedSheet/>
 </View>;
}
