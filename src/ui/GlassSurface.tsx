import React,{useEffect,useState} from 'react';
import {AccessibilityInfo,Platform,Pressable,View,type ViewProps,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {radii} from './tokens';

/**
 * Native-iOS-first material vocabulary for the *functional* chrome only.
 * iOS gets Apple's own interactive UIVisualEffectView; it needs no handmade rim
 * and must not have an ancestor animated to opacity zero.
 * Web/PWA/Android use a restrained, shared approximation. Ordinary cards are
 * always owned by flatCardSurface in tokens.ts instead.
 */
export type GlassVariant='floating'|'quiet'|'selection'|'popup'|'accent'|'destructive';
const surface={
 floating:{fill:'rgba(255,255,255,.78)',solid:'#FFFFFF',tint:'#FFFFFF',blur:21},
 quiet:{fill:'rgba(250,251,252,.76)',solid:'#FAFBFC',tint:'#FFFFFF',blur:14},
 selection:{fill:'rgba(157,162,171,.19)',solid:'#E3E5E7',tint:'#D1D4D8',blur:0},
 popup:{fill:'rgba(250,251,252,.85)',solid:'#FAFBFC',tint:'#FFFFFF',blur:26},
 accent:{fill:'rgba(229,247,235,.91)',solid:'#E5F7EB',tint:'#E5F7EB',blur:8},
 destructive:{fill:'rgba(253,237,238,.95)',solid:'#FDEDEE',tint:'#FDEDEE',blur:8},
} as const;
const canNativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
function useReduceTransparency(){
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{
  if(Platform.OS!=='ios')return;
  let active=true;
  AccessibilityInfo.isReduceTransparencyEnabled().then(value=>{if(active)setReduced(value);}).catch(()=>{});
  const listener=AccessibilityInfo.addEventListener('reduceTransparencyChanged',setReduced);
  return ()=>{active=false;listener.remove();};
 },[]);
 return reduced;
}
/** A single upper curved catchlight works on solid accent as well as fallback glass. */
export function ReflectiveRim({radius=22}:{radius?:number}){
 return <View pointerEvents="none" style={{position:'absolute',left:1,right:1,top:1,
  height:Math.min(radius+3,35),borderTopWidth:.85,borderTopColor:'rgba(255,255,255,.63)',
  borderTopLeftRadius:radius,borderTopRightRadius:radius}}/>;
}
/** No shadows, continuous outlined rims, inner rings, or tinted/blurred icon layers. */
export function GlassSurface({variant='floating',radius=radii.button,interactive=false,style,children,...props}:ViewProps&{
 variant?:GlassVariant;radius?:number;interactive?:boolean;children?:React.ReactNode;
}){
 const reduced=useReduceTransparency();
 const tone=surface[variant];
 if(canNativeGlass&&!reduced){
  return <GlassView {...props} glassEffectStyle={variant==='selection'?'clear':'regular'}
   colorScheme="light" tintColor={tone.tint} isInteractive={interactive}
   style={[{borderRadius:radius},style]}>{children}</GlassView>;
 }
 const fallback:ViewStyle={
  backgroundColor:reduced?tone.solid:tone.fill,
  borderWidth:0,borderRadius:radius,shadowOpacity:0,elevation:0,
  ...(Platform.OS==='web'&&!reduced&&tone.blur>0?({
   backdropFilter:'blur('+tone.blur+'px) saturate(118%)',
   WebkitBackdropFilter:'blur('+tone.blur+'px) saturate(118%)',
  } as unknown as ViewStyle):{}),
 };
 return <View {...props} style={[fallback,style]}>
  {variant!=='selection'&&<ReflectiveRim radius={radius}/>}
  {children}
 </View>;
}

/** Touch target remains distinct from the material; iOS glass handles optical touch motion. */
export function GlassControl({label,onPress,children,variant='floating',style,disabled=false,testID}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 variant?:GlassVariant;style?:ViewStyle;disabled?:boolean;testID?:string;
}){
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{disabled}} disabled={disabled} onPress={onPress}
  style={({pressed})=>[
   {minWidth:44,minHeight:44,borderRadius:radii.button},style,
   Platform.OS==='ios'?null:{transform:[{scale:pressed?.985:1}]},
   Platform.OS==='web'?({transition:'transform 150ms ease-out'} as unknown as ViewStyle):null
  ]}>
  <GlassSurface variant={variant} interactive={!disabled}
   style={{flex:1,borderRadius:radii.button,alignItems:'center',justifyContent:'center'}}>
   {children}
  </GlassSurface>
 </Pressable>;
}
