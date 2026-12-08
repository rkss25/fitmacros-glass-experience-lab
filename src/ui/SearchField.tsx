import React,{useRef,useState} from 'react';
import {ActivityIndicator,Animated,Keyboard,Text,TextInput,View} from 'react-native';
import {Mic,Search,Square,X} from 'lucide-react-native';
import {FlatIconAction} from './FlatIconAction';
import {GlassInteractionGroup,GlassSurface} from './GlassSurface';
import {GlassSearchInput} from './GlassSearchInput';
import {SystemGlassAction} from './SystemGlassAction';
import {BottomTaskDockTransition} from './BottomTaskDockTransition';
import {useInlineSpeechSearch} from './useInlineSpeechSearch';
import {colors,controlSizes,searchFieldFill,radii,spacing} from './tokens';
import {quickSearchComposerInset,quickSearchEditorMetrics,quickSearchInputMinHeight,quickSearchLeadingActionWidth,searchGlassMergeDistance} from './taskDockGeometry';

/** Both inner X actions share the same visible circular badge and 44pt action. */
function InnerSearchClearAction({label,testID,onPress}:{label:string;testID:string;onPress:()=>void}){
 return <FlatIconAction label={label} immediate testID={testID} onPress={onPress}>
  <View style={{width:32,height:32,borderRadius:16,backgroundColor:colors.line,alignItems:'center',justifyContent:'center'}}>
   <X size={20} color={colors.ink}/>
  </View>
 </FlatIconAction>;
}

/** Canonical local-query field. Library uses compact glass; legacy direct
 * food search keeps its ordinary field. Query ownership stays with callers. */
export function SearchField({value,onChangeText,placeholder,label='Search',testID,presentation='standard',rootBottomInset=0,voiceEnabled=true}:{
 value:string;onChangeText:(value:string)=>void;placeholder:string;label?:string;testID?:string;
 presentation?:'standard'|'glass';rootBottomInset?:number;voiceEnabled?:boolean;
}){
 const glass=presentation==='glass';
 const [activated,setActivated]=useState(false);
 const [keyboardFocused,setKeyboardFocused]=useState(false);
 const inputRef=useRef<TextInput>(null);
 // Only explicit keyboard activation changes the dock layout. Voice and its
 // final query inherit the existing layout, including an idle-origin result.
 const voice=useInlineSpeechSearch({enabled:glass&&voiceEnabled,onTranscript:onChangeText});
 const active=glass&&activated;
 const startVoice=()=>{inputRef.current?.blur();Keyboard.dismiss();setKeyboardFocused(false);voice.begin();};
 const close=()=>{
  voice.cancel();inputRef.current?.blur();Keyboard.dismiss();onChangeText('');setActivated(false);setKeyboardFocused(false);
 };
 if(glass)return <BottomTaskDockTransition placement="inline" keyboardFocused={keyboardFocused} active={active} rootBottomInset={rootBottomInset}>
 <GlassInteractionGroup spacing={searchGlassMergeDistance} testID="library-search-glass-group"
  style={{width:'100%',flexDirection:'row',alignItems:'center',minHeight:controlSizes.confirmation,gap:spacing.sm}}>
  <GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive testID="library-search-pill"
   style={{flex:1,minWidth:0,height:controlSizes.confirmation,
    borderRadius:controlSizes.confirmation/2,paddingHorizontal:quickSearchComposerInset,
    justifyContent:'center',paddingTop:quickSearchEditorMetrics.compactVerticalInset,
    paddingBottom:quickSearchEditorMetrics.compactVerticalInset}}>
   {voice.busy?
    <View testID="library-voice-search-content" style={{height:quickSearchInputMinHeight,
     marginHorizontal:quickSearchLeadingActionWidth+quickSearchComposerInset,
     flexDirection:'row',alignItems:'center',justifyContent:'center',gap:spacing.sm}}>
     {voice.phase==='recording'?<View testID="library-voice-waveform" accessible accessibilityLabel="Listening"
      style={{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:3,height:30}}>
      {voice.bars.map((bar,index)=><Animated.View key={index} style={{flex:1,maxWidth:3,height:26,
       borderRadius:2,backgroundColor:colors.muted,transform:[{scaleY:bar}]}}/>)}
     </View>:<>
      <Text accessibilityRole="text" numberOfLines={1} style={{color:colors.muted,fontSize:15,flexShrink:1}}>
       {voice.phase==='requesting'?'Starting…':'Transcribing'}
      </Text>
      <ActivityIndicator size="small" color={colors.muted}/>
     </>}
    </View>:
    <GlassSearchInput ref={inputRef} accessibilityLabel={label} testID={testID} value={value}
     onChangeText={text=>onChangeText(text.replace(/[\r\n]+/g,' '))} placeholder={placeholder}
     onFocus={()=>{setActivated(true);setKeyboardFocused(true);}}
     onBlur={()=>setKeyboardFocused(false)} scrollEnabled
     hitSlop={{top:(controlSizes.confirmation-quickSearchInputMinHeight)/2,
      bottom:(controlSizes.confirmation-quickSearchInputMinHeight)/2}}
     style={{height:quickSearchInputMinHeight,
      paddingLeft:quickSearchLeadingActionWidth+quickSearchComposerInset,
      paddingRight:quickSearchLeadingActionWidth+quickSearchComposerInset}}/>}
   <View pointerEvents={voice.busy?'auto':'none'}
    accessible={false}
    style={{position:'absolute',left:quickSearchComposerInset,bottom:quickSearchEditorMetrics.compactVerticalInset,
     width:quickSearchLeadingActionWidth,height:quickSearchLeadingActionWidth,alignItems:'center',justifyContent:'center'}}>
    {voice.busy?<InnerSearchClearAction label="Cancel recording" testID="library-voice-cancel" onPress={voice.cancel}/>:<Search size={20} color={colors.ink} accessible={false}/>}
   </View>
   <View style={{position:'absolute',right:quickSearchComposerInset,bottom:quickSearchEditorMetrics.compactVerticalInset,
    width:quickSearchLeadingActionWidth,height:quickSearchLeadingActionWidth,alignItems:'center',justifyContent:'center'}}>
    {voice.busy?
     <FlatIconAction label="Stop recording" testID="library-voice-stop" immediate
      disabled={voice.phase!=='recording'} onPress={voice.complete}>
      <View style={{width:32,height:32,borderRadius:16,backgroundColor:colors.line,alignItems:'center',justifyContent:'center'}}>
       <Square size={13} color={colors.ink} fill={colors.ink}/>
      </View>
     </FlatIconAction>:value.length>0?
     <InnerSearchClearAction label="Clear search text" testID="library-search-clear-text" onPress={()=>onChangeText('')}/>:
     <FlatIconAction label="Voice search" immediate testID="library-search-mic" disabled={!voiceEnabled} onPress={startVoice}>
      <Mic size={21} color={colors.ink}/>
     </FlatIconAction>}
   </View>
  </GlassSurface>
  {/* Keep the direct glass sibling in normal expanded search. During voice,
      replace only its occupied slot with an inert layout spacer; idle has no slot. */}
  {active&&(voice.busy?<View pointerEvents="none" accessible={false} accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants" style={{width:controlSizes.confirmation,height:controlSizes.confirmation,flexShrink:0}}/>:
    <SystemGlassAction size={controlSizes.confirmation} label="Close search"
     onPress={close} testID="library-search-close"><X size={21} color={colors.ink}/></SystemGlassAction>)}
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
