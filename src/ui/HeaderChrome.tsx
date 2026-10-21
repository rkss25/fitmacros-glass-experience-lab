import React from 'react';
import {Platform,View,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable} from 'expo-glass-effect';

/** Shared non-interactive fade-blur chrome for screen and modal headers. */
// Both edges use the same permeable web material. Directional masks define the fades.
export function EdgeBlur({edge,height}:{edge:'top'|'bottom';height:number}){
 const mask=edge==='top'?
  'linear-gradient(to bottom,black 0%,black 30%,rgba(0,0,0,.995) 46%,rgba(0,0,0,.96) 58%,rgba(0,0,0,.78) 72%,rgba(0,0,0,.45) 86%,transparent 100%)':
  'linear-gradient(to bottom,transparent 0%,black 65%)';
 return <View testID={edge+'-navigation-blur'} pointerEvents="none" style={{
  position:'absolute',left:0,right:0,[edge]:0,height,
  ...(Platform.OS==='web'?({
   backgroundColor:edge==='top'?'rgba(238,240,241,.12)':'rgba(238,240,241,.12)',
   backdropFilter:edge==='top'?'blur(17px)':'blur(17px)',
   WebkitBackdropFilter:edge==='top'?'blur(17px)':'blur(17px)',
   maskImage:mask,WebkitMaskImage:mask,
  } as unknown as ViewStyle):{backgroundColor:edge==='top'?'rgba(238,240,241,.67)':'rgba(238,240,241,.06)'})
 }}>
  {Platform.OS==='ios'&&isGlassEffectAPIAvailable()?
   <GlassView glassEffectStyle="regular" tintColor="#EEF0F1" style={{flex:1,opacity:.28}}/>:null}
 </View>;
}
export function ModalHeaderBlur({height=82}:{height?:number}){
 return <View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height,zIndex:0}}>
  <EdgeBlur edge="top" height={height}/>
 </View>;
}
