import React,{useEffect,useId,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,View,type ViewProps,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import Svg,{Defs,LinearGradient,Path,Stop} from 'react-native-svg';
import {colors,radii} from './tokens';
import {glassRimPaths} from './glassRimGeometry';
import {pressFeedback} from './interactionMotion';
import {usePressPop} from './usePressPop';

/**
 * Native-iOS-first material vocabulary for the *functional* chrome only.
 * iOS gets Apple's own interactive UIVisualEffectView; it needs no handmade rim
 * and must not have an ancestor animated to opacity zero.
 * Web/PWA/Android use a restrained, shared approximation. Ordinary cards are
 * always owned by flatCardSurface in tokens.ts instead.
 */
export type GlassVariant='floating'|'navigation'|'quiet'|'selection'|'popup'|'accent'|'solidAccent'|'tabHighlight'|'destructive';
const surface={
 floating:{fill:'rgba(255,255,255,.83)',solid:'#FFFFFF',tint:'#FFFFFF',blur:19},
 navigation:{fill:'rgba(255,255,255,.78)',solid:'#FFFFFF',tint:'#FFFFFF',blur:19},
 quiet:{fill:'rgba(252,253,254,.78)',solid:'#FCFDFE',tint:'#FFFFFF',blur:13},
 selection:{fill:'rgba(157,162,171,.19)',solid:'#E3E5E7',tint:'#D1D4D8',blur:0},
 tabHighlight:{fill:'rgba(255,255,255,.64)',solid:'#F8F9FA',tint:'#F8F9FA',blur:14},
 popup:{fill:'rgba(251,252,253,.73)',solid:'#FBFCFD',tint:'#FFFFFF',blur:18},
 accent:{fill:'rgba(229,247,235,.91)',solid:'#E5F7EB',tint:'#E5F7EB',blur:8},
 solidAccent:{fill:colors.accent,solid:colors.accent,tint:colors.accent,blur:0},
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
/** A symmetrical, low-energy penumbra around the whole silhouette, never a bottom drop shadow. */
export const webGlassHalo='0 0 2.5px rgba(31,43,53,.15), 0 0 7px rgba(31,43,53,.04)';
export function glassHaloStyle():ViewStyle{
 return Platform.OS==='web'?({boxShadow:webGlassHalo} as unknown as ViewStyle):
  {shadowColor:'#1F2B35',shadowOpacity:.085,shadowOffset:{width:0,height:0},shadowRadius:3,elevation:1};
}

/**
 * Hairline speculars run across both horizontal rims, then lose intensity halfway
 * along each rounded corner. Six short SVG paths, not a full outlined border.
 * Real iOS Liquid Glass draws its own native optics and never mounts this overlay.
 */
export function ReflectiveRim({radius=22,strength=1,tone='neutral'}:{radius?:number;strength?:number;tone?:'neutral'|'accent'}){
 const [size,setSize]=useState({width:0,height:0});
 const unique=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const topId='glass-rim-top-'+unique,bottomId='glass-rim-bottom-'+unique;
 const topEdgeId='glass-neutral-top-'+unique,bottomEdgeId='glass-neutral-bottom-'+unique;
 const paths=glassRimPaths(size.width,size.height,radius);
 const highlight=tone==='accent'?'#C8F8D7':'#FFFFFF';
 const contrast=tone==='accent'?'#086D30':'#4D5B67';
 return <View pointerEvents="none" testID="glass-specular-rim"
  accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
  onLayout={e=>{
   const {width,height}=e.nativeEvent.layout;
   setSize(old=>old.width===width&&old.height===height?old:{width,height});
  }}
  style={{position:'absolute',left:0,right:0,top:0,bottom:0}}>
  {paths&&<Svg width={size.width} height={size.height}
   accessible={false} style={{position:'absolute',top:0,left:0}}>
   <Defs>
    <LinearGradient id={topId} x1="0%" y1="0%" x2="0%" y2="100%">
     <Stop offset="0%" stopColor={highlight} stopOpacity={.98*strength}/>
     <Stop offset="38%" stopColor={highlight} stopOpacity={.28*strength}/>
     <Stop offset="58%" stopColor={highlight} stopOpacity={0}/>
     <Stop offset="100%" stopColor={highlight} stopOpacity={0}/>
    </LinearGradient>
    <LinearGradient id={bottomId} x1="0%" y1="0%" x2="0%" y2="100%">
     <Stop offset="0%" stopColor={highlight} stopOpacity={0}/>
     <Stop offset="42%" stopColor={highlight} stopOpacity={0}/>
     <Stop offset="63%" stopColor={highlight} stopOpacity={.24*strength}/>
     <Stop offset="100%" stopColor={highlight} stopOpacity={.84*strength}/>
    </LinearGradient>
    <LinearGradient id={topEdgeId} x1="0%" y1="0%" x2="100%" y2="0%">
     <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={.12*strength}/>
     <Stop offset="22%" stopColor="#FFFFFF" stopOpacity={.87*strength}/>
     <Stop offset="48%" stopColor="#FFFFFF" stopOpacity={.98*strength}/>
     <Stop offset="79%" stopColor="#ECF8FF" stopOpacity={.72*strength}/>
     <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={.1*strength}/>
    </LinearGradient>
    <LinearGradient id={bottomEdgeId} x1="0%" y1="0%" x2="100%" y2="0%">
     <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={.07*strength}/>
     <Stop offset="24%" stopColor="#FFFFFF" stopOpacity={.48*strength}/>
     <Stop offset="50%" stopColor="#FFFFFF" stopOpacity={.8*strength}/>
     <Stop offset="78%" stopColor="#EEF8FF" stopOpacity={.44*strength}/>
     <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={.06*strength}/>
    </LinearGradient>
   </Defs>
   {tone==='accent'&&<Path d={paths.top} fill="none" stroke={contrast} strokeOpacity={.14*strength} strokeWidth={1.4}/>}
   <Path d={paths.top} fill="none" stroke={tone==='accent'?highlight:'url(#'+topEdgeId+')'} strokeOpacity={tone==='accent'?.98*strength:1} strokeWidth={tone==='accent'?.8:1}/>
   <Path d={paths.topLeft} fill="none" stroke={'url(#'+topId+')'} strokeWidth={.8}/>
   <Path d={paths.topRight} fill="none" stroke={'url(#'+topId+')'} strokeWidth={.8}/>
   {tone==='accent'&&<Path d={paths.bottom} fill="none" stroke={contrast} strokeOpacity={.12*strength} strokeWidth={1.3}/>}
   <Path d={paths.bottom} fill="none" stroke={tone==='accent'?highlight:'url(#'+bottomEdgeId+')'} strokeOpacity={tone==='accent'?.84*strength:1} strokeWidth={tone==='accent'?.7:.9}/>
   <Path d={paths.bottomLeft} fill="none" stroke={'url(#'+bottomId+')'} strokeWidth={.7}/>
   <Path d={paths.bottomRight} fill="none" stroke={'url(#'+bottomId+')'} strokeWidth={.7}/>
  </Svg>}
 </View>;
}
/** One shared glass-material authority for floating chrome, dialogs and selections. */
export function GlassSurface({variant='floating',radius=radii.button,interactive=false,halo=true,style,children,...props}:ViewProps&{
 variant?:GlassVariant;radius?:number;interactive?:boolean;halo?:boolean;children?:React.ReactNode;
}){
 const reduced=useReduceTransparency();
 const tone=surface[variant];
 if(canNativeGlass&&!reduced){
  return <GlassView {...props} glassEffectStyle={variant==='selection'||variant==='tabHighlight'?'clear':'regular'}
   colorScheme="light" tintColor={tone.tint} isInteractive={interactive}
   style={[{borderRadius:radius},style]}>{children}</GlassView>;
 }
 const fallback:ViewStyle={
  backgroundColor:reduced?tone.solid:tone.fill,
  borderWidth:0,borderRadius:radius,
  ...(reduced||!halo?{}:glassHaloStyle()),
  ...(Platform.OS==='web'&&!reduced&&tone.blur>0?({
   backdropFilter:'blur('+tone.blur+'px) saturate(104%)',
   WebkitBackdropFilter:'blur('+tone.blur+'px) saturate(104%)',
  } as unknown as ViewStyle):{}),
 };
 // Keep even the selection material optically related to the navigation shell,
 // but less intense than translucent popup material.
 const rimStrength=variant==='selection'||variant==='tabHighlight'?0.78:
  variant==='accent'||variant==='destructive'?0.82:1;
 return <View {...props} style={[fallback,style]}>
  {children}
  {!reduced&&<ReflectiveRim radius={radius} strength={rimStrength} tone={variant==='solidAccent'?'accent':'neutral'}/>}
 </View>;
}


/** A content-only neutral selection: no nested glass, rim or halo. */
export function FlatSelectionFill({radius=radii.button,style,...props}:ViewProps&{radius?:number}){
 return <View {...props} style={[{backgroundColor:surface.selection.fill,borderRadius:radius,
  borderWidth:0,shadowOpacity:0,elevation:0},style]}/>;
}
/** Supported native iOS shows true system glass ONLY while sliding; all other states stay flat. */
export function SlidingSelectionFill({moving,radius=radii.button,style,...props}:ViewProps&{moving:boolean;radius?:number}){
 const reduced=useReduceTransparency();
 if(canNativeGlass&&!reduced&&moving){
  return <GlassView {...props} glassEffectStyle="clear" colorScheme="light"
   tintColor="#D1D4D8" isInteractive={false} style={[{borderRadius:radius},style]}/>;
 }
 return <FlatSelectionFill {...props} radius={radius} style={style}/>;
}
/** Touch target remains distinct from the material; iOS glass handles optical touch motion. */
export function GlassControl({label,onPress,children,variant='floating',style,disabled=false,testID}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 variant?:GlassVariant;style?:ViewStyle;disabled?:boolean;testID?:string;
}){
 const {lift,trigger,release}=usePressPop();
 const material=<GlassSurface variant={variant} interactive={!disabled}
  style={{flex:1,borderRadius:radii.button,alignItems:'center',justifyContent:'center'}}>{children}</GlassSurface>;
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityState={{disabled}} disabled={disabled} onPress={onPress}
  onPressIn={trigger} onPressOut={release}
  style={({pressed})=>[
   {minWidth:44,minHeight:44,borderRadius:radii.button},style,
   Platform.OS==='ios'?null:pressFeedback(pressed,'icon')
  ]}>
  {canNativeGlass?material:
   <Animated.View style={{flex:1,minWidth:44,minHeight:44,transform:[{translateY:lift}]}}>
    {material}
   </Animated.View>}
 </Pressable>;
}
