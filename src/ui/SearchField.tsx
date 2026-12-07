import React,{useEffect,useRef,useState} from 'react';
import {Animated,Easing,Keyboard,TextInput,View} from 'react-native';
import {Search,X} from 'lucide-react-native';
import {FlatIconAction} from './FlatIconAction';
import {GlassInteractionGroup,GlassSurface} from './GlassSurface';
import {SystemGlassAction} from './SystemGlassAction';
import {useReducedMotion} from './motionPreference';
import {motion} from './interactionMotion';
import {colors,controlSizes,searchFieldFill,radii,spacing} from './tokens';
import {quickSearchEditorMetrics,quickSearchInputMinHeight,searchGlassMergeDistance} from './taskDockGeometry';

/** Canonical local-query field. Library uses compact glass; legacy direct
 * food search keeps its ordinary field. Query ownership stays with callers. */
export function SearchField({value,onChangeText,placeholder,label='Search',testID,presentation='standard'}:{
 value:string;onChangeText:(value:string)=>void;placeholder:string;label?:string;testID?:string;
 presentation?:'standard'|'glass';
}){
 const glass=presentation==='glass';
 const [activated,setActivated]=useState(false);
 const active=glass&&(activated||value.length>0);
 const [showClose,setShowClose]=useState(active);
 const [closeSlot]=useState(()=>new Animated.Value(active?controlSizes.confirmation+spacing.sm:0));
 const inputRef=useRef<TextInput>(null);
 const reduced=useReducedMotion();
 useEffect(()=>{
  if(!glass)return;
  if(active)setShowClose(true);
  // Animate only the horizontal space allocated to the close action. The
  // field, outer row and native glass remain mounted; never fade glass.
  const transition=Animated.timing(closeSlot,{toValue:active?controlSizes.confirmation+spacing.sm:0,
   duration:reduced?0:motion.pressRelease,easing:Easing.out(Easing.cubic),useNativeDriver:false});
  transition.start(({finished})=>{if(finished&&!active)setShowClose(false);});
  return ()=>transition.stop();
 },[active,closeSlot,glass,reduced]);
 const close=()=>{
  inputRef.current?.blur();Keyboard.dismiss();onChangeText('');setActivated(false);
 };
 const input=<TextInput ref={inputRef} accessibilityLabel={label} testID={testID} value={value}
  onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.muted}
  onFocus={glass?()=>setActivated(true):undefined} autoCapitalize="none" returnKeyType="search"
  hitSlop={glass?{top:(controlSizes.confirmation-quickSearchInputMinHeight)/2,bottom:(controlSizes.confirmation-quickSearchInputMinHeight)/2}:undefined}
  style={{flex:1,minWidth:0,color:colors.ink,
   fontSize:glass?quickSearchEditorMetrics.fontSize:16,
   ...(glass?{height:quickSearchInputMinHeight,alignSelf:'center',paddingVertical:0,
    lineHeight:quickSearchEditorMetrics.lineHeight}:{minHeight:52})}}/>;
 if(glass)return <GlassInteractionGroup spacing={searchGlassMergeDistance} testID="library-search-glass-group"
  style={{width:'100%',flexDirection:'row',alignItems:'center',minHeight:controlSizes.confirmation}}>
  <GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive
   style={{flex:1,minWidth:0,minHeight:controlSizes.confirmation,paddingHorizontal:spacing.md,
    flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
   <Search size={20} color={colors.muted}/>
   {input}
  </GlassSurface>
  <Animated.View pointerEvents={active?'auto':'none'} accessibilityElementsHidden={!active}
   importantForAccessibility={active?'auto':'no-hide-descendants'}
   style={{width:closeSlot,overflow:'hidden',alignItems:'flex-end'}}>
   {showClose&&<SystemGlassAction size={controlSizes.confirmation} label="Close search"
    onPress={close} testID="library-search-close"><X size={21} color={colors.ink}/></SystemGlassAction>}
  </Animated.View>
 </GlassInteractionGroup>;
 return <View style={{backgroundColor:searchFieldFill,borderRadius:controlSizes.field/2,
  paddingHorizontal:12,minHeight:controlSizes.field,flexDirection:'row',alignItems:'center',gap:9}}>
  <Search size={20} color={colors.muted}/>
  {input}
  {value.length>0?<FlatIconAction label="Clear search" onPress={()=>onChangeText('')}
   style={{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:radii.button}}>
   <X color={colors.muted} size={19}/>
  </FlatIconAction>:null}
 </View>;
}
