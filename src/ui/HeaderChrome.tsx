import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable} from 'expo-glass-effect';

type Edge='top'|'bottom';
// Shared physical blur progression, reversed at the bottom. The stacked, softly
// masked filters create a continuous reduction in blur strength, not merely
// fading one uniformly blurred image. Both edges use these exact same bands.
const bands=[
 {name:'soft',radius:10,stops:'black 0%,rgba(0,0,0,.99) 44%,rgba(0,0,0,.82) 69%,rgba(0,0,0,.40) 89%,transparent 100%'},
 {name:'medium',radius:17,stops:'black 0%,rgba(0,0,0,.99) 32%,rgba(0,0,0,.9) 54%,rgba(0,0,0,.57) 75%,rgba(0,0,0,.13) 91%,transparent 100%'},
 {name:'strong',radius:29,stops:'black 0%,rgba(0,0,0,.98) 24%,rgba(0,0,0,.88) 39%,rgba(0,0,0,.69) 59%,rgba(0,0,0,.28) 77%,transparent 96%'}
] as const;
const tintStops='black 0%,rgba(0,0,0,.98) 24%,rgba(0,0,0,.81) 48%,rgba(0,0,0,.40) 73%,transparent 100%';
const edgeMask=(edge:Edge,stops:string)=>'linear-gradient(to '+(edge==='top'?'bottom':'top')+','+stops+')';

/** Content-agnostic edge diffusion for scrolling text, cards, date pills and charts. */
export function EdgeBlur({edge,height}:{edge:Edge;height:number}){
 const web=Platform.OS==='web';
 return <View testID={edge+'-navigation-blur'} pointerEvents="none" style={{
  position:'absolute',left:0,right:0,[edge]:0,height,overflow:'hidden',
  backgroundColor:web?'transparent':edge==='top'?'rgba(238,240,241,.67)':'rgba(238,240,241,.06)'
 }}>
  {web?<>
   {bands.map(band=><View key={band.name} testID={edge+'-blur-'+band.name}
    pointerEvents="none" style={{
     position:'absolute',top:0,bottom:0,left:0,right:0,
     backgroundColor:'rgba(238,240,241,.028)',
     backdropFilter:'blur('+band.radius+'px)',WebkitBackdropFilter:'blur('+band.radius+'px)',
     maskImage:edgeMask(edge,band.stops),WebkitMaskImage:edgeMask(edge,band.stops)
    } as unknown as ViewStyle}/>)}
   <View testID={edge+'-blur-tint'} pointerEvents="none" style={{
    position:'absolute',top:0,bottom:0,left:0,right:0,
    backgroundColor:'rgba(238,240,241,.25)',
    maskImage:edgeMask(edge,tintStops),WebkitMaskImage:edgeMask(edge,tintStops)
   } as unknown as ViewStyle}/>
  </>:
   Platform.OS==='ios'&&isGlassEffectAPIAvailable()?
    <GlassView glassEffectStyle="regular" tintColor="#EEF0F1" style={{flex:1,opacity:.28}}/>:null}
 </View>;
}
export function ModalHeaderBlur({height=82}:{height?:number}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height}/>
 </View>;
}
