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
const opticalMask='linear-gradient(to bottom,black 0%,rgba(0,0,0,.98) 48%,rgba(0,0,0,.76) 69%,transparent 100%)';
const tintMask='linear-gradient(to bottom,black 0%,rgba(0,0,0,.98) 41%,rgba(0,0,0,.90) 63%,rgba(0,0,0,.46) 81%,transparent 100%)';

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
    backgroundColor:isDark&&fixedSheet?'rgba(28,28,30,.94)':isDark?'rgba(16,16,18,.94)':'rgba(238,240,241,.94)',
    maskImage:tintMask,WebkitMaskImage:tintMask
   } as unknown as ViewStyle}/>
  </>:<>
   {Platform.OS==='ios'&&!reduceTransparency&&amount>.2&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable()&&
    <GlassView glassEffectStyle="regular" colorScheme={isDark?'dark':'light'}
     style={{position:'absolute',top:0,left:0,right:0,height:'78%'}}/>}
   <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
    <Defs>
     <LinearGradient id="header-subtle-conceal" x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={.96*amount}/>
      <Stop offset="48%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={.92*amount}/>
      <Stop offset="75%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={.34*amount}/>
      <Stop offset="100%" stopColor={fixedSheet?fixedModalFill:colors.canvas} stopOpacity={0}/>
     </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill="url(#header-subtle-conceal)"/>
   </Svg>
  </>}
 </View>;
}
/** The optical material covers the entire control row and fades beyond its bottom divider. */
export function ModalHeaderBlur({height=FIXED_MODAL_HEADER_HEIGHT,strength=0}:{
 height?:number;strength?:number;
}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height} strength={strength} fixedSheet/>
 </View>;
}
