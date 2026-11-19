import React,{useId} from 'react';
import {Platform,View} from 'react-native';
import Svg,{Defs,LinearGradient,Rect,Stop} from 'react-native-svg';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {FIXED_MODAL_HEADER_HEIGHT} from './headerMaterialMath';
import {colors,fixedModalFill} from './tokens';
import {useAppearance} from './appearance';
import {useReduceTransparency} from './GlassSurface';

type Edge='top'|'bottom';
/** Scroll-gated readability. iOS retains genuine Apple optical material;
 * fallback uses only a neutral gradient veil, NOT a CSS backdrop blur or mask.
 */
export function EdgeBlur({edge,height,strength=1,fixedSheet=false}:{edge:Edge;height:number;strength?:number;fixedSheet?:boolean}){
 const {isDark}=useAppearance();
 const reduceTransparency=useReduceTransparency();
 const amount=Math.max(0,Math.min(1,strength));
 const bottomEdge=edge==='bottom';
 // Multiple page/modal headers can coexist, each with a distinct SVG gradient.
 const gradientId='header-scroll-conceal-'+useId().replace(/[^a-zA-Z0-9_-]/g,'');
 if(amount<=.001)return null;
 const base=fixedSheet?fixedModalFill:colors.canvas;
 return <View testID={edge+'-navigation-blur'} pointerEvents="none" style={{
  position:'absolute',left:0,right:0,
  ...(bottomEdge?{bottom:0}:{top:0}),height,overflow:'hidden'
 }}>
  {Platform.OS!=='ios'?
   <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
    <Defs>
     <LinearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor={base} stopOpacity={bottomEdge ? 0 : 0.98*amount}/>
      <Stop offset={bottomEdge?'27%':'42%'} stopColor={base} stopOpacity={bottomEdge ? 0.48*amount : 0.90*amount}/>
      <Stop offset={bottomEdge?'58%':'73%'} stopColor={base} stopOpacity={bottomEdge ? 0.90*amount : 0.48*amount}/>
      <Stop offset="100%" stopColor={base} stopOpacity={bottomEdge ? 0.98*amount : 0}/>
     </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill={'url(#'+gradientId+')'}/>
   </Svg>:
   <>
    {!reduceTransparency&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable()&&
     <GlassView glassEffectStyle={{style:amount>.2?'regular':'none',animate:true,animationDuration:0.16}}
      colorScheme={isDark?'dark':'light'}
      style={{position:'absolute',left:0,right:0,
       ...(bottomEdge?{bottom:0}:{top:0}),
       height:fixedSheet?height-16:'78%'}}/>}
    <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
     <Defs>
      <LinearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
       <Stop offset="0%" stopColor={base} stopOpacity={bottomEdge ? 0 : (reduceTransparency?0.96:0.62)*amount}/>
       <Stop offset={bottomEdge?'25%':'48%'} stopColor={base}
        stopOpacity={bottomEdge ? (reduceTransparency?0.34:0.17)*amount : (reduceTransparency?0.92:0.55)*amount}/>
       <Stop offset={bottomEdge?'52%':'75%'} stopColor={base}
        stopOpacity={bottomEdge ? (reduceTransparency?0.92:0.55)*amount : (reduceTransparency?0.34:0.17)*amount}/>
       <Stop offset="100%" stopColor={base} stopOpacity={bottomEdge ? (reduceTransparency?0.96:0.62)*amount : 0}/>
      </LinearGradient>
     </Defs>
     <Rect width="100%" height="100%" fill={'url(#'+gradientId+')'}/>
    </Svg>
   </>}
 </View>;
}
/** The scroll-gated fixed-sheet header shares the same readability owner. */
export function ModalHeaderBlur({height=FIXED_MODAL_HEADER_HEIGHT,strength=0}:{
 height?:number;strength?:number;
}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height} strength={strength} fixedSheet/>
 </View>;
}
/** Mirrored optical edge of the very same FixedModal blur owner.
 * Only shown when the RN ScrollView still has content below the viewport.
 * It never reserves space, paints a solid footer, or intercepts touches.
 */
export function ModalFooterBlur({height,strength=0}:{height:number;strength?:number}){
 return <View pointerEvents="none" style={{position:'absolute',bottom:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="bottom" height={height} strength={strength} fixedSheet/>
 </View>;
}
