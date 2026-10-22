import React from 'react';
import {Platform,Pressable,View,type ViewProps,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {radii} from './tokens';

/**
 * Canonical floating-control material. Regular content cards deliberately stay flat.
 * Native Liquid Glass is used only when the compiled iOS app supports the API;
 * mobile Safari/PWA, Android and desktop get the same bright rim language.
 * Never animate parent opacity to zero around an iOS GlassView.
 */
export type GlassVariant='floating'|'selection'|'accent'|'destructive';
const palette={
 floating:{fill:'rgba(255,255,255,.78)',native:'#FFFFFF'},
 selection:{fill:'rgba(248,255,251,.79)',native:'#F2FFF7'},
 accent:{fill:'rgba(228,252,238,.88)',native:'#D8F5E4'},
 destructive:{fill:'rgba(255,235,237,.91)',native:'#FCE3E7'},
} as const;
export const glassDesign={
 rim:'rgba(255,255,255,.98)',
 innerRim:'rgba(95,117,107,.17)',
 shadow:'rgba(49,67,57,.16)',
} as const;
const nativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
export function GlassSurface({variant='floating',radius=radii.button,style,children,...props}:ViewProps&{
 variant?:GlassVariant;radius?:number;children?:React.ReactNode;
}){
 const tone=palette[variant];
 if(nativeGlass){
  return <GlassView {...props} glassEffectStyle={variant==='selection'?'clear':'regular'}
   colorScheme="light" tintColor={tone.native} isInteractive={variant!=='selection'}
   style={[{borderRadius:radius},style]}>{children}</GlassView>;
 }
 const fallback:ViewStyle={
  backgroundColor:tone.fill,borderWidth:1,borderColor:glassDesign.rim,
  ...(Platform.OS==='web'?{
   backdropFilter:'blur(24px) saturate(155%)',WebkitBackdropFilter:'blur(24px) saturate(155%)',
   boxShadow:'inset 0 2px 1px rgba(255,255,255,.96), inset 0 -1px 0 rgba(110,134,119,.11), 0 4px 14px rgba(49,67,57,.13)'
  } as unknown as ViewStyle:{
   shadowColor:glassDesign.shadow,shadowOpacity:.16,shadowRadius:11,
   shadowOffset:{width:0,height:4},elevation:4
  }),
  borderRadius:radius
 };
 return <View {...props} style={[fallback,style]}>
  <View pointerEvents="none" style={{position:'absolute',top:1,left:1,right:1,bottom:1,
   borderRadius:Math.max(0,radius-1),borderWidth:.65,borderColor:glassDesign.innerRim}}/>
  <View pointerEvents="none" style={{position:'absolute',top:1,left:14,right:14,height:1.5,
   borderRadius:2,backgroundColor:'rgba(255,255,255,.96)'}}/>
  {children}
 </View>;
}

export function GlassControl({label,onPress,children,variant='floating',style,disabled=false,testID}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 variant?:GlassVariant;style?:ViewStyle;disabled?:boolean;testID?:string;
}){
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{disabled}} disabled={disabled} onPress={onPress}
  style={[{minWidth:44,minHeight:44,borderRadius:radii.button},style]}>
  <GlassSurface variant={variant} style={{flex:1,borderRadius:radii.button,
   alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
   {children}
  </GlassSurface>
 </Pressable>;
}
