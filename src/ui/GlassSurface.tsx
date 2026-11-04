import React,{useEffect,useId,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Platform,Pressable,Text,View,type ViewProps,type ViewStyle} from 'react-native';
import {GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import Svg,{Defs,LinearGradient,Path,Stop} from 'react-native-svg';
import {colors,radii,flatSelectionColor,flatSelectionSolid,neutralSilverGlassTint,pressOverlayFill,isDarkPalette} from './tokens';
import {useAppearance} from './appearance';
import {glassRimPaths} from './glassRimGeometry';
import {usePressPop} from './usePressPop';
import {glassActionFeedbackMs} from './interactionMotion';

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
 accent:{fill:'rgba(230,242,255,.91)',solid:'#E6F2FF',tint:'#E6F2FF',blur:8},
 solidAccent:{fill:colors.accent,solid:colors.accent,tint:colors.accent,blur:0},
 destructive:{fill:'rgba(253,237,238,.95)',solid:'#FDEDEE',tint:'#FDEDEE',blur:8},
} as const;
const canNativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
export function useReduceTransparency(){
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
export const webGlassHalo='0 0 2.5px rgba(0,0,0,.17), 0 0 7px rgba(0,0,0,.06)';
export const darkWebGlassHalo='0 0 2.5px rgba(0,0,0,.38), 0 0 8px rgba(0,0,0,.18)';
export function glassHaloStyle():ViewStyle{
 return Platform.OS==='web'?({boxShadow:isDarkPalette?darkWebGlassHalo:webGlassHalo} as unknown as ViewStyle):
  {shadowColor:'#000000',shadowOpacity:isDarkPalette?.24:.10,shadowOffset:{width:0,height:0},shadowRadius:isDarkPalette?5:3,elevation:1};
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
 const paths=glassRimPaths(size.width,size.height,radius);
 const highlight=tone==='accent'?'#C7E4FF':'#FFFFFF';
 const contrast=tone==='accent'?'#0056B8':'#4D5B67';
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
     <Stop offset="100%" stopColor={highlight} stopOpacity={(tone==='accent'?.84:.98)*strength}/>
    </LinearGradient>
   </Defs>
   {tone==='accent'&&<Path d={paths.top} fill="none" stroke={contrast} strokeOpacity={.14*strength} strokeWidth={1.4}/>}
   <Path d={paths.top} fill="none" stroke={highlight} strokeOpacity={tone==='accent'?.98*strength:.98*strength} strokeWidth={.8}/>
   <Path d={paths.topLeft} fill="none" stroke={'url(#'+topId+')'} strokeWidth={.8}/>
   <Path d={paths.topRight} fill="none" stroke={'url(#'+topId+')'} strokeWidth={.8}/>
   {tone==='accent'&&<Path d={paths.bottom} fill="none" stroke={contrast} strokeOpacity={.12*strength} strokeWidth={1.3}/>}
   <Path d={paths.bottom} fill="none" stroke={highlight} strokeOpacity={tone==='accent'?.84*strength:.98*strength} strokeWidth={.7}/>
   <Path d={paths.bottomLeft} fill="none" stroke={'url(#'+bottomId+')'} strokeWidth={.7}/>
   <Path d={paths.bottomRight} fill="none" stroke={'url(#'+bottomId+')'} strokeWidth={.7}/>
  </Svg>}
 </View>;
}
/** One shared glass-material authority for floating chrome, dialogs and selections. */
export function GlassSurface({variant='floating',radius=radii.button,interactive=false,halo=true,shine,style,modalShell=false,children,...props}:ViewProps&{
 variant?:GlassVariant;radius?:number;interactive?:boolean;halo?:boolean;shine?:Animated.Value;modalShell?:boolean;children?:React.ReactNode;
}){
 const reduced=useReduceTransparency();
 const {isDark}=useAppearance();
 // Apple continuous corners belong to modal shells only. The default iOS
 // glass controls and every fallback/ordinary card retain circular corners.
 const curve=Platform.OS==='ios'?{borderCurve:modalShell?'continuous' as const:'circular' as const}:{};
 const base=variant==='solidAccent'?{...surface.solidAccent,fill:colors.accent,solid:colors.accent,tint:colors.accent}:surface[variant];
 const tone=isDark&&variant!=='solidAccent'&&variant!=='accent'?{
  ...base,fill:variant==='selection'||variant==='tabHighlight'?flatSelectionColor:'rgba(44,44,45,.92)',
  solid:variant==='selection'||variant==='tabHighlight'?flatSelectionSolid:colors.paper,
  tint:colors.paper,blur:base.blur
 }:base;
 // An opaque solid-accent button must remain opaque on native iOS.
 if(Platform.OS==='ios'&&variant==='solidAccent'&&(!canNativeGlass||reduced)){
  return <View {...props} style={[{backgroundColor:colors.accent,borderRadius:radius,overflow:'hidden'},style]}>
   {shine&&<Animated.View pointerEvents="none" style={{position:'absolute',top:0,bottom:0,left:0,right:0,
    borderRadius:radius,backgroundColor:'#FFFFFF',
    opacity:shine.interpolate({inputRange:[0,.88],outputRange:[0,.12],extrapolate:'clamp'})}}/>}
   {children}
   <ReflectiveRim radius={radius} strength={.72} tone="accent"/>
  </View>;
 }
 if(canNativeGlass&&!reduced){
  return <GlassView {...props} glassEffectStyle={variant==='selection'||variant==='tabHighlight'?'clear':'regular'}
   colorScheme={isDark?'dark':'light'} tintColor={variant==='solidAccent'||variant==='accent'?tone.tint:undefined} isInteractive={interactive}
   style={[{borderRadius:radius,...curve},style]}>{children}</GlassView>;
 }
 const fallback:ViewStyle={
  backgroundColor:reduced?tone.solid:tone.fill,
  borderWidth:0,borderRadius:radius,
  ...curve,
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
  {/* Luminous response shares this existing glass material; never an opaque matte press plane. */}
  {shine&&!reduced&&<Animated.View pointerEvents="none" style={{
   position:'absolute',top:1,bottom:1,left:1,right:1,borderRadius:Math.max(0,radius-1),
   opacity:shine,backgroundColor:pressOverlayFill
  }}/>}
  {children}
  {!reduced&&<ReflectiveRim radius={radius} strength={isDark&&variant!=='solidAccent'?rimStrength*.42:rimStrength} tone={variant==='solidAccent'?'accent':'neutral'}/>}
 </View>;
}


/** A content-only neutral selection: no nested glass, rim or halo. */
export function FlatSelectionFill({radius=radii.button,style,...props}:ViewProps&{radius?:number}){
 useAppearance();
 return <View {...props} style={[{backgroundColor:flatSelectionColor,borderRadius:radius,
  ...(Platform.OS==='ios'?{borderCurve:'circular' as const}:{}),borderWidth:0,shadowOpacity:0,elevation:0},style]}/>;
}
/** The same flat selector on every platform at rest. Supported iOS transitions
 * its native material between 'none' and the selected glass style on interaction;
 * never animate a GlassView ancestor to opacity zero (Expo SDK 57 limitation).
 * Web/PWA/Android keep one unchanged silver fill through their existing glide.
 */
export function SlidingSelectionFill({moving,persistent:_persistent=false,radius=radii.button,nativeMaterial='regular',transitionDuration=0.12,style,...props}:
 ViewProps&{moving:boolean;persistent?:boolean;radius?:number;nativeMaterial?:'regular'|'clear';transitionDuration?:number}){
 const reduced=useReduceTransparency();
 const {isDark}=useAppearance();
 // Only bottom-nav clear glass crossfades its pale-silver underlay. The
 // GlassView itself is never faded or wrapped in an animated-opacity ancestor.
 const isClear=nativeMaterial==='clear';
 const [baseOpacity]=useState(()=>new Animated.Value(1));
 useEffect(()=>{
  if(!isClear)return;
  Animated.timing(baseOpacity,{
   toValue:moving?0.14:1,duration:transitionDuration*1000,
   useNativeDriver:true
  }).start();
 },[baseOpacity,isClear,moving,transitionDuration]);
 if(canNativeGlass&&!reduced){
  return <View {...props} style={[{borderRadius:radius,...(Platform.OS==='ios'?{borderCurve:'circular' as const}:{})},style]}>
   {isClear?
    <Animated.View pointerEvents="none" style={{position:'absolute',left:0,right:0,top:0,bottom:0,
     opacity:baseOpacity}}>
     <FlatSelectionFill radius={radius} style={{flex:1}}/>
    </Animated.View>
    :!moving&&<FlatSelectionFill radius={radius}
      style={{position:'absolute',left:0,right:0,top:0,bottom:0}}/>}
   <GlassView pointerEvents="none" colorScheme={isDark?'dark':'light'}
    isInteractive={moving}
    tintColor={moving&&nativeMaterial==='clear'?neutralSilverGlassTint:undefined}
    glassEffectStyle={{style:moving?nativeMaterial:'none',animate:true,
     animationDuration:transitionDuration}}
    style={{position:'absolute',left:0,right:0,top:0,bottom:0,
     borderRadius:radius,...(Platform.OS==='ios'?{borderCurve:'circular' as const}:{})}}/>
  </View>;
 }
 return <FlatSelectionFill {...props} radius={radius} style={style}/>;
}
/** Feedback grows neutral glass around its center. Long Back holds expand into an informative pill. */
export function GlassControl({label,onPress,children,variant='floating',style,disabled=false,testID,holdLabel,holdPreview=true}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 variant?:GlassVariant;style?:ViewStyle;disabled?:boolean;testID?:string;holdLabel?:string;holdPreview?:boolean;
}){
 const reducedTransparency=useReduceTransparency();
 const [held,setHeld]=useState(false);
 const consumedHold=useRef(false);
 const [expansion]=useState(()=>new Animated.Value(0));
 // Supported native GlassView owns its own tactile response; React Native owns
 // the hit box and layout. Retain the existing spring only for fallback surfaces.
 const {scale,shine,trigger,release,cancel,runAction}=usePressPop({
  minimumMs:glassActionFeedbackMs,nativeImmediate:canNativeGlass&&!reducedTransparency,
  queueActions:true,nativeGrowth:!canNativeGlass||reducedTransparency,onRest:()=>{
   if(held){setHeld(false);expansion.stopAnimation();expansion.setValue(0);}
  }});
 const grow=(expanded:boolean)=>{
  setHeld(expanded);
  Animated.spring(expansion,{toValue:expanded?1:0,friction:expanded?12:10,
   tension:expanded?175:200,useNativeDriver:false}).start();
 };
 const controlWidth=style?.width??44;
 const controlRadius=typeof style?.borderRadius==='number'?style.borderRadius:
  typeof controlWidth==='number'&&typeof style?.height==='number'&&controlWidth===style.height?controlWidth/2:radii.button;
 const wide=controlWidth==='100%';
 // Only compact icon actions expand into a label. Full-width controls must never
 // shrink into a 44pt pill just because the user touches and holds them.
 const nativeLabel=holdPreview?(Platform.OS==='ios'?
  (variant!=='solidAccent'&&!wide&&(typeof controlWidth!=='number'||controlWidth<=64)?(holdLabel??label):undefined):holdLabel):undefined;
 const subtleScale=scale.interpolate({inputRange:[1,1.13],outputRange:[1,1.03],extrapolate:'clamp'});
 // A FixedModal check must stay in the same React Native 44pt layout slot as X.
 // Never substitute a SwiftUI Host (which can remeasure its intrinsic button)
 // here. GlassSurface itself mounts the real interactive native GlassView.
 const material=<GlassSurface variant={variant} radius={controlRadius} interactive={!disabled} shine={shine}
  style={{flex:1,borderRadius:controlRadius,alignItems:'center',justifyContent:'center'}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7}}>
    {Platform.OS==='ios'&&nativeLabel&&held?null:children}
    {nativeLabel&&held&&<Text numberOfLines={1} style={{color:colors.ink,fontSize:13,fontWeight:'600'}}>
     {nativeLabel}</Text>}
   </View>
  </GlassSurface>;
 const previewWidth=nativeLabel?expansion.interpolate({inputRange:[0,1],
  outputRange:[Platform.OS==='ios'?(typeof controlWidth==='number'?controlWidth:44):44,Math.min(190,72+nativeLabel.length*7)]}):controlWidth;
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityHint={nativeLabel?'Hold to preview: '+nativeLabel:undefined}
  accessibilityState={{disabled}} disabled={disabled}
  onPress={()=>{if(Platform.OS==='ios'&&consumedHold.current)return;runAction(onPress);}}
  onLongPress={nativeLabel?()=>{if(Platform.OS==='ios')consumedHold.current=true;grow(true);}:undefined}
  delayLongPress={Platform.OS==='ios'?360:450}
  onPressIn={()=>{consumedHold.current=false;trigger();}}
  onPressOut={()=>{release();if(held)grow(false);}}
  onTouchCancel={()=>{cancel();grow(false);consumedHold.current=false;}}
  style={[{minWidth:44,minHeight:44,borderRadius:controlRadius,overflow:'visible',zIndex:held?20:0},style]}>
  {/* Native iOS owns its system deformation. Every fallback platform shares
       the same whole-control growth; wide actions remain intentionally subtle. */}
  <Animated.View style={{width:previewWidth,height:'100%',minHeight:44,
   transform:canNativeGlass&&!reducedTransparency?undefined:[{scale:wide?subtleScale:scale}]}}>
   {material}
  </Animated.View>
 </Pressable>;
}
