import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import Svg,{Defs,LinearGradient,Rect,Stop} from 'react-native-svg';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

type Edge='top';
// Progressive top-only diffusion; *no* independent bottom navigation blur.
// Mobile Safari uses graduated masked backdrop filters, not an opaque header.
// Native iOS uses supported system material with a graduated canvas veil;
// Android's translucent gradient is a legible, graceful fallback.
const bands=[
 {name:'soft',radius:12,stops:'black 0%,rgba(0,0,0,.99) 42%,rgba(0,0,0,.86) 68%,rgba(0,0,0,.38) 90%,transparent 100%'},
 {name:'medium',radius:23,stops:'black 0%,rgba(0,0,0,.99) 34%,rgba(0,0,0,.88) 57%,rgba(0,0,0,.51) 79%,transparent 100%'},
 {name:'strong',radius:38,stops:'black 0%,rgba(0,0,0,.98) 30%,rgba(0,0,0,.90) 52%,rgba(0,0,0,.60) 72%,rgba(0,0,0,.17) 91%,transparent 100%'}
] as const;
const tintStops='black 0%,rgba(0,0,0,.98) 25%,rgba(0,0,0,.76) 56%,rgba(0,0,0,.3) 82%,transparent 100%';
const mask=(stops:string)=>'linear-gradient(to bottom,'+stops+')';

export function EdgeBlur({edge,height}:{edge:Edge;height:number}){
 const web=Platform.OS==='web';
 return <View testID={edge+'-navigation-blur'} pointerEvents="none" style={{
  position:'absolute',left:0,right:0,top:0,height,overflow:'hidden',backgroundColor:'transparent'
 }}>
  {web?<>
   {bands.map(band=><View key={band.name} testID={edge+'-blur-'+band.name}
    pointerEvents="none" style={{
     position:'absolute',top:0,bottom:0,left:0,right:0,
     backgroundColor:'rgba(238,240,241,.012)',
     backdropFilter:'blur('+band.radius+'px)',WebkitBackdropFilter:'blur('+band.radius+'px)',
     maskImage:mask(band.stops),WebkitMaskImage:mask(band.stops)
    } as unknown as ViewStyle}/>)}
   <View testID={edge+'-blur-tint'} pointerEvents="none" style={{
    position:'absolute',top:0,bottom:0,left:0,right:0,
    backgroundColor:'rgba(238,240,241,.15)',
    maskImage:mask(tintStops),WebkitMaskImage:mask(tintStops)
   } as unknown as ViewStyle}/>
  </>:<>
   {Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable()&&
    <GlassView glassEffectStyle="regular" tintColor="#EEF0F1"
     style={{position:'absolute',top:0,left:0,right:0,height:'78%'}}/>}
   <Svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
    <Defs>
     <LinearGradient id="header-gradual-conceal" x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor="#EEF0F1" stopOpacity={.94}/>
      <Stop offset="42%" stopColor="#EEF0F1" stopOpacity={.73}/>
      <Stop offset="74%" stopColor="#EEF0F1" stopOpacity={.31}/>
      <Stop offset="100%" stopColor="#EEF0F1" stopOpacity={0}/>
     </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill="url(#header-gradual-conceal)"/>
   </Svg>
  </>}
 </View>;
}
export function ModalHeaderBlur({height=82}:{height?:number}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height}/>
 </View>;
}
