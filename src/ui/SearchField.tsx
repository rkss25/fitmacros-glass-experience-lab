import React,{useRef,useState} from 'react';
import {Keyboard,TextInput,View} from 'react-native';
import {Search,X} from 'lucide-react-native';
import {FlatIconAction} from './FlatIconAction';
import {GlassInteractionGroup,GlassSurface} from './GlassSurface';
import {GlassSearchInput} from './GlassSearchInput';
import {SystemGlassAction} from './SystemGlassAction';
import {BottomTaskDockTransition} from './BottomTaskDockTransition';
import {colors,controlSizes,searchFieldFill,radii,spacing} from './tokens';
import {quickSearchComposerInset,quickSearchEditorMetrics,quickSearchInputMinHeight,quickSearchLeadingActionWidth,searchGlassMergeDistance} from './taskDockGeometry';

/** Canonical local-query field. Library uses compact glass; legacy direct
 * food search keeps its ordinary field. Query ownership stays with callers. */
export function SearchField({value,onChangeText,placeholder,label='Search',testID,presentation='standard',rootBottomInset=0}:{
 value:string;onChangeText:(value:string)=>void;placeholder:string;label?:string;testID?:string;
 presentation?:'standard'|'glass';rootBottomInset?:number;
}){
 const glass=presentation==='glass';
 const [activated,setActivated]=useState(false);
 const [keyboardFocused,setKeyboardFocused]=useState(false);
 const active=glass&&(activated||value.length>0);
 const inputRef=useRef<TextInput>(null);
 const close=()=>{
  inputRef.current?.blur();Keyboard.dismiss();onChangeText('');setActivated(false);setKeyboardFocused(false);
 };
 if(glass)return <BottomTaskDockTransition placement="inline" keyboardFocused={keyboardFocused} active={active} rootBottomInset={rootBottomInset}>
 <GlassInteractionGroup spacing={searchGlassMergeDistance} testID="library-search-glass-group"
  style={{width:'100%',flexDirection:'row',alignItems:'center',minHeight:controlSizes.confirmation,gap:spacing.sm}}>
  <GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive
   style={{flex:1,minWidth:0,minHeight:controlSizes.confirmation,
    borderRadius:controlSizes.confirmation/2,paddingHorizontal:quickSearchComposerInset,
    justifyContent:'center',paddingTop:quickSearchEditorMetrics.compactVerticalInset,
    paddingBottom:quickSearchEditorMetrics.compactVerticalInset}}>
   <GlassSearchInput ref={inputRef} accessibilityLabel={label} testID={testID} value={value}
    onChangeText={text=>onChangeText(text.replace(/[\r\n]+/g,' '))} placeholder={placeholder}
    onFocus={()=>{setActivated(true);setKeyboardFocused(true);}}
    onBlur={()=>setKeyboardFocused(false)} scrollEnabled
    hitSlop={{top:(controlSizes.confirmation-quickSearchInputMinHeight)/2,
     bottom:(controlSizes.confirmation-quickSearchInputMinHeight)/2}}
    style={{height:quickSearchInputMinHeight,
     paddingLeft:quickSearchLeadingActionWidth+quickSearchComposerInset,
     paddingRight:spacing.md}}/>
   <View pointerEvents="none" accessible={false} accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    style={{position:'absolute',left:quickSearchComposerInset,bottom:quickSearchEditorMetrics.compactVerticalInset,
     width:quickSearchLeadingActionWidth,height:quickSearchLeadingActionWidth,alignItems:'center',justifyContent:'center'}}>
    <Search size={20} color={colors.muted}/>
   </View>
  </GlassSurface>
  {/* Match Quick Search: direct native glass sibling, no clipped/animated
      wrapper. The actual layout gap is independent of glass merge spacing. */}
  {active&&<SystemGlassAction size={controlSizes.confirmation} label="Close search"
    onPress={close} testID="library-search-close"><X size={21} color={colors.ink}/></SystemGlassAction>}
 </GlassInteractionGroup>
 </BottomTaskDockTransition>;
 return <View style={{backgroundColor:searchFieldFill,borderRadius:controlSizes.field/2,
  paddingHorizontal:12,minHeight:controlSizes.field,flexDirection:'row',alignItems:'center',gap:9}}>
  <Search size={20} color={colors.muted}/>
  <TextInput ref={inputRef} accessibilityLabel={label} testID={testID} value={value}
   onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.muted}
   autoCapitalize="none" returnKeyType="search"
   style={{minHeight:52,flex:1,minWidth:0,color:colors.ink,fontSize:16}}/>
  {value.length>0?<FlatIconAction label="Clear search" onPress={()=>onChangeText('')}
   style={{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:radii.button}}>
   <X color={colors.muted} size={19}/>
  </FlatIconAction>:null}
 </View>;
}
