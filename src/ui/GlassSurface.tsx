import React,{useEffect,useState} from 'react';
import {Animated,Platform,Pressable,View,type ViewProps,type ViewStyle} from 'react-native';
import {useReduceTransparency} from './transparencyPreference';
import {GlassContainer,GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';
import {colors,radii,flatSelectionColor,flatSelectionSolid,neutralSilverGlassTint} from './tokens';
import {useAppearance} from './appearance';
import {usePressPop} from './usePressPop';
import {motion} from './interactionMotion';

export {useReduceTransparency} from './transparencyPreference';

/**
 * Native-iOS-first material vocabulary for the *functional* chrome only.
 * iOS gets Apple's own interactive UIVisualEffectView; it needs no handmade rim
 * and must not have an ancestor animated to opacity zero.
 * Web/PWA/Android use solid premium surfaces and ordinary elevation,
 * not simulated Apple refraction, glass rims or blur. Ordinary cards stay flat.
 */
export type GlassVariant='floating'|'navigation'|'quiet'|'selection'|'popup'|'accent'|'solidAccent'|'tabHighlight'|'dateLens'|'destructive';
/** Ordinary fallback materials, deliberately distinct from Apple's Liquid Glass.
 * These roles own opaque surfaces and conventional elevation, never optics.
 */
const fallbackFinishes:Record<GlassVariant,{light:string;dark:string;raised:boolean}>={
 floating:{light:'#FFFFFF',dark:'#242426',raised:true},
 navigation:{light:'#FDFDFE',dark:'#232426',raised:true},
 quiet:{light:'#FCFCFD',dark:'#242426',raised:true},
 selection:{light:'',dark:'',raised:false},
 tabHighlight:{light:'',dark:'',raised:false},
 dateLens:{light:'',dark:'',raised:false},
 popup:{light:'#FFFFFF',dark:'#29292C',raised:true},
 accent:{light:'#E6F2FF',dark:'#20374C',raised:false},
 solidAccent:{light:'',dark:'',raised:false},
 destructive:{light:'#FDEDEE',dark:'#47282C',raised:false}
};
const canNativeGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
/** One shared glass-material authority for floating chrome, dialogs and selections. */
export function GlassSurface({variant='floating',radius=radii.button,interactive=false,elevated,style,modalShell=false,colorSchemeOverride,children,...props}:ViewProps&{
 variant?:GlassVariant;radius?:number;interactive?:boolean;elevated?:boolean;modalShell?:boolean;colorSchemeOverride?:'light'|'dark';children?:React.ReactNode;
}){
 const reduced=useReduceTransparency();
 const {isDark}=useAppearance();
 // Apple continuous corners belong to modal shells only. The default iOS
 // glass controls and every fallback/ordinary card retain circular corners.
 const curve=Platform.OS==='ios'?{borderCurve:modalShell?'continuous' as const:'circular' as const}:{};
 const nativeTint=variant==='solidAccent'||variant==='dateLens'?colors.accent:variant==='accent'?'#E6F2FF':undefined;
 // An opaque solid-accent button must remain opaque on native iOS.
 if(Platform.OS==='ios'&&variant==='solidAccent'&&(!canNativeGlass||reduced)){
  return <View {...props} style={[{backgroundColor:colors.accent,borderRadius:radius,overflow:'hidden'},style]}>
   {children}
  </View>;
 }
 if(canNativeGlass&&!reduced){
  return <GlassView {...props} glassEffectStyle={variant==='selection'||variant==='tabHighlight'?'clear':'regular'}
   colorScheme={colorSchemeOverride??(isDark?'dark':'light')} tintColor={nativeTint} isInteractive={interactive}
   style={[{borderRadius:radius,...curve},style]}>{children}</GlassView>;
 }
 // Web/PWA/Android and Reduce Transparency: opaque role-specific chrome.
 // Traditional offset depth communicates layering, without a halo or fake rim.
 const finish=fallbackFinishes[variant];
 const lifted=elevated??finish.raised;
 const rest=variant==='solidAccent'||variant==='dateLens'?colors.accent:
  variant==='selection'||variant==='tabHighlight'?flatSelectionSolid:
  isDark?finish.dark:finish.light;
 const fallback:ViewStyle={
  backgroundColor:rest,borderRadius:radius,...curve,
  borderWidth:variant==='solidAccent'||variant==='selection'||variant==='tabHighlight'||variant==='dateLens'?0:0.5,
  borderColor:colors.line,
  ...(lifted?(Platform.OS==='web'?({
   boxShadow:isDark?'0 8px 20px rgba(0,0,0,.23)':'0 8px 20px rgba(18,28,40,.11)'
  } as unknown as ViewStyle):{
   shadowColor:'#101828',shadowOffset:{width:0,height:5},
   shadowOpacity:isDark?.24:.11,shadowRadius:12,elevation:3
  }):{shadowOpacity:0,elevation:0})
 };
 return <View {...props} style={[fallback,style]}>{children}</View>;
}


/** Group existing sibling GlassViews so iOS can optically merge them.
 * This component does NOT supply a surface, layout styling or animation:
 * the caller's original ViewProps (including gap, flex and hitboxes) are
 * forwarded unchanged. Only native glass availability changes the host.
 */
export function GlassInteractionGroup({spacing:mergeDistance,children,...props}:
 ViewProps&{spacing:number;children?:React.ReactNode}){
 const reduced=useReduceTransparency();
 return canNativeGlass&&!reduced?
  <GlassContainer {...props} spacing={mergeDistance}>{children}</GlassContainer>:
  <View {...props}>{children}</View>;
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
/** Shared 44pt action: native glass press on iOS, ordinary matte response elsewhere. */
/** Canonical independent glass-action family: neutral, accented icon and pill.
 * UIKit native GlassView owns visual feedback on iOS, and no long-press
 * label substitution or competing React Native animation may hide its glyph.
 */
export function GlassControl({label,onPress,onLongPress,accessibilityHint,colorSchemeOverride,children,variant='floating',style,disabled=false,testID}:{
 label:string;onPress:()=>void;children:React.ReactNode;
 onLongPress?:()=>void;accessibilityHint?:string;colorSchemeOverride?:'light'|'dark';
 variant?:GlassVariant;style?:ViewStyle;disabled?:boolean;testID?:string;
 /** Kept for existing consumers; not used for iOS icon replacement. */
 holdLabel?:string;holdPreview?:boolean;
}){
 const reducedTransparency=useReduceTransparency();
 const native=canNativeGlass&&!reducedTransparency;
 const {scale,trigger,release,cancel,runAction}=usePressPop({
  minimumMs:motion.pressRelease,nativeImmediate:native,
  queueActions:true,nativeGrowth:!native
 });
 const controlWidth=style?.width??44;
 const controlRadius=typeof style?.borderRadius==='number'?style.borderRadius:
  typeof controlWidth==='number'&&typeof style?.height==='number'&&controlWidth===style.height?
   controlWidth/2:radii.button;
 const surface=<GlassSurface variant={variant} radius={controlRadius} interactive={!disabled}
  colorSchemeOverride={colorSchemeOverride}
  pointerEvents={native?'auto':'none'}
  style={{flex:1,borderRadius:controlRadius,alignItems:'center',justifyContent:'center'}}>
  {children}
 </GlassSurface>;
 return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label}
  accessibilityHint={accessibilityHint} accessibilityState={{disabled}} disabled={disabled}
  onLongPress={onLongPress}
  onPressIn={native?undefined:trigger} onPressOut={native?undefined:release}
  onTouchCancel={native?undefined:cancel}
  onPress={()=>native?onPress():runAction(onPress)}
  style={[{minWidth:44,minHeight:44,borderRadius:controlRadius},style]}>
  {native?surface:<Animated.View style={{flex:1,transform:[{scale}]}}>{surface}</Animated.View>}
 </Pressable>;
}
