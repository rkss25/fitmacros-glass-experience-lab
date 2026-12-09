import React,{forwardRef,useEffect,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {AccessibilityInfo,ActivityIndicator,Animated,Keyboard,Platform,Text,TextInput,useWindowDimensions,View} from 'react-native';
import {Mic,Search,ScanBarcode,Sparkles,Square,X} from 'lucide-react-native';
import {FlatIconAction} from './FlatIconAction';
import {GlassInteractionGroup,GlassSurface} from './GlassSurface';
import {GlassSearchInput} from './GlassSearchInput';
import {MatteAction} from './MatteAction';
import {SystemGlassAction} from './SystemGlassAction';
import {BottomTaskDockTransition} from './BottomTaskDockTransition';
import {useInlineSpeechSearch} from './useInlineSpeechSearch';
import {useQuickSearchKeyboardPhase} from './quickSearchKeyboard';
import {useAppearance} from './appearance';
import {colors,controlSizes,spacing} from './tokens';
import {quickSearchCompactTextWidth,quickSearchComposerInset,quickSearchEditorMetrics,
 quickSearchExpandedTextWidth,quickSearchInputGeometry,quickSearchInputMinHeight,
 quickSearchLeadingActionWidth,quickSearchNeedsExpandedComposer,searchGlassMergeDistance,
 taskDockContentClearance} from './taskDockGeometry';

type BaseProps={
 value:string;onChangeText:(value:string)=>void;placeholder:string;label:string;testID:string;
 sessionOpen:boolean;onActivate:()=>void;onClose:()=>void;rootBottomInset:number;
 enabled?:boolean;voiceEnabled?:boolean;placement:'inline'|'overlay';
 onContentClearanceChange?:(clearance:number)=>void;
};
type Props=BaseProps&(
 {mode:'search';leadingAction?:never;onAsk?:never;onScan?:never}|
 {mode:'search-and-ask';leadingAction:React.ReactNode;onAsk:()=>void;onScan:()=>void}
);
export type QuickSearchHandle={cancelSpeech:()=>void};
type Lines=readonly {width:number;height:number}[];
type ComposerGeometry={stacked:boolean;height:number;scrollEnabled:boolean};
const compactGeometry:ComposerGeometry={stacked:false,height:quickSearchInputMinHeight,scrollEnabled:false};

/** Shared 32pt visual badge, inside the same 44pt flat action, for cancel,
 * clear and stop. The action row and input are never keyed or replaced. */
function InnerAction({label,testID,onPress,stop=false,disabled=false}:{
 label:string;testID:string;onPress:()=>void;stop?:boolean;disabled?:boolean;
}){
 return <FlatIconAction label={label} testID={testID} immediate onPress={onPress} disabled={disabled}>
  <View style={{width:32,height:32,borderRadius:16,backgroundColor:colors.line,
   alignItems:'center',justifyContent:'center'}}>
   {stop?<Square size={13} color={colors.ink} fill={colors.ink}/>:<X size={20} color={colors.ink}/>}
  </View>
 </FlatIconAction>;
}

/** The only floating search composer. Consumers supply content semantics and
 * explicit activation/reset callbacks, not renderers or keyboard policies. */
export const QuickSearch=forwardRef<QuickSearchHandle,Props>(function QuickSearch(props,ref){
 const {mode,value,onChangeText,placeholder,label,testID,sessionOpen,onActivate,onClose,
  rootBottomInset,placement,enabled=true,voiceEnabled=true,onContentClearanceChange}=props;
 useAppearance();
 const {fontScale}=useWindowDimensions();
 const inputRef=useRef<TextInput>(null);
 const [focused,setFocused]=useState(false);
 const [composerWidth,setComposerWidth]=useState(0);
 const [measuredTrailing,setMeasuredTrailing]=useState<{key:string;width:number}|null>(null);
 const [geometry,setGeometry]=useState<ComposerGeometry>(compactGeometry);
 const keyboardPhase=useQuickSearchKeyboardPhase();
 const keyboardPresented=keyboardPhase==='showing'||keyboardPhase==='shown';
 const priorKeyboardPhase=useRef(keyboardPhase);
 // Suppress focus-driven geometry as soon as native dismissal starts.
 // Clear the focus latch during the same transition; final hide only
 // releases a remaining native first responder, not the dock geometry.
 useLayoutEffect(()=>{
  const prior=priorKeyboardPhase.current;
  priorKeyboardPhase.current=keyboardPhase;
  const didHide=keyboardPhase==='hidden'&&prior!=='hidden';
  if(!enabled||keyboardPhase==='hiding'||didHide)setFocused(false);
  if(!enabled||didHide)inputRef.current?.blur();
 },[enabled,keyboardPhase]);
 const changeText=(text:string)=>{
  const next=mode==='search'?text.replace(/[\r\n]+/g,' '):text;
  if(!next.length)setGeometry(compactGeometry);
  onChangeText(next);
 };
 const voice=useInlineSpeechSearch({enabled:enabled&&voiceEnabled,onTranscript:changeText});
 useImperativeHandle(ref,()=>({cancelSpeech:voice.cancel}),[voice.cancel]);
 useEffect(()=>{
  if(Platform.OS==='ios'&&voice.phase==='recording')AccessibilityInfo.announceForAccessibility('Listening');
  if(Platform.OS==='ios'&&voice.phase==='transcribing')AccessibilityInfo.announceForAccessibility('Transcribing');
 },[voice.phase]);
 const hasText=value.length>0;
 const hasAsk=mode==='search-and-ask'&&!!value.trim();
 // Search content/page ownership is deliberately separate from dock geometry.
 // Only typing uses the wider gutter. Voice keeps the resting group
 // width and bottom position; a visible keyboard retains its existing
 // geometry until WillHide targets the resting bounds.
 const active=enabled&&(keyboardPresented||(!voice.busy&&focused&&keyboardPhase!=='hiding'));
 const hasClose=sessionOpen||hasText||active||voice.busy;
 const hasOuter=hasClose||mode==='search-and-ask';
 const trailingKey=String(fontScale)+':'+(voice.busy?'speech':hasAsk?'ask':hasText?'clear':'mic');
 // Before the trailing row's first measurement, reserve both actual hitboxes
 // and the Ask glyph/label/padding. The measured width replaces this estimate.
 const trailingWidth=measuredTrailing?.key===trailingKey?measuredTrailing.width:
  hasAsk&&!voice.busy?44+spacing.xs+14+5+Math.ceil(24*fontScale)+24+4:44;
 const compactHeight=Math.max(quickSearchInputMinHeight,
  Math.ceil(quickSearchEditorMetrics.lineHeight*fontScale)+4);
 const askHeight=Math.max(34,Math.ceil(13*fontScale)+12);
 const actionRowHeight=Math.max(quickSearchLeadingActionWidth,hasAsk&&!voice.busy?askHeight:0);
 const pillMinHeight=Math.max(controlSizes.confirmation,compactHeight+2*quickSearchEditorMetrics.compactVerticalInset,
  actionRowHeight+2*quickSearchEditorMetrics.compactVerticalInset);
 const compactWidth=quickSearchCompactTextWidth(composerWidth,trailingWidth);
 const expandedWidth=quickSearchExpandedTextWidth(composerWidth);
 const stacked=hasText&&!voice.busy&&geometry.stacked;
 const inputHeight=stacked?Math.max(compactHeight,geometry.height):compactHeight;
 const clearance=taskDockContentClearance(inputHeight,stacked,actionRowHeight)+(stacked?0:pillMinHeight-controlSizes.confirmation);
 useLayoutEffect(()=>{onContentClearanceChange?.(clearance);},[clearance,onContentClearanceChange]);

 // Both passive native measurements use the same font/line height as the input.
 // Collect both results for one committed measurement epoch. Old text, widths,
 // action variants and presentation changes cannot apply an obsolete result.
 const measurementKey=JSON.stringify([value,compactWidth,expandedWidth,fontScale,trailingKey,active,hasOuter,enabled,voice.busy]);
 const measurement=useMemo(()=>({key:measurementKey,compact:null as Lines|null,expanded:null as Lines|null}),[measurementKey]);
 const currentMeasurement=useRef<typeof measurement|null>(null);
 useLayoutEffect(()=>{
  currentMeasurement.current=measurement;
  return ()=>{if(currentMeasurement.current===measurement)currentMeasurement.current=null;};
 },[measurement]);
 const applyMeasurement=(kind:'compact'|'expanded',lines:Lines)=>{
  if(currentMeasurement.current!==measurement||!hasText||voice.busy||!enabled)return;
  measurement[kind]=lines;
  if(!measurement.compact)return;
  const wraps=quickSearchNeedsExpandedComposer(value,measurement.compact,compactWidth);
  if(wraps&&!measurement.expanded)return;
  const next=wraps?{stacked:true,...quickSearchInputGeometry(measurement.expanded!)}:compactGeometry;
  setGeometry(previous=>previous.stacked===next.stacked&&previous.height===next.height&&
   previous.scrollEnabled===next.scrollEnabled?previous:next);
 };
 const layoutEpoch=useMemo(()=>({active,enabled,hasOuter,trailingKey}),[active,enabled,hasOuter,trailingKey]);
 const currentLayout=useRef<typeof layoutEpoch|null>(null);
 useLayoutEffect(()=>{
  currentLayout.current=layoutEpoch;
  return ()=>{if(currentLayout.current===layoutEpoch)currentLayout.current=null;};
 },[layoutEpoch]);
 const activate=()=>{if(enabled&&!sessionOpen)onActivate();};
 const focus=()=>{if(enabled&&!voice.busy){setFocused(true);activate();}};
 const blur=()=>setFocused(false);
 const startVoice=()=>{
  if(!enabled||!voiceEnabled||voice.busy)return;
  activate();setFocused(false);inputRef.current?.blur();Keyboard.dismiss();voice.begin();
 };
 const close=()=>{
  if(!enabled)return;
  voice.cancel();setFocused(false);inputRef.current?.blur();Keyboard.dismiss();
  setGeometry(compactGeometry);onChangeText('');onClose();
 };
 return <BottomTaskDockTransition placement={placement} keyboardPresented={enabled&&keyboardPresented}
  active={active} rootBottomInset={rootBottomInset}>
  <GlassInteractionGroup spacing={searchGlassMergeDistance} testID="quick-search-glass-group"
   style={{width:'100%',flexDirection:'row',alignItems:'flex-end',minHeight:controlSizes.confirmation,gap:spacing.sm}}>
   <GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive testID="quick-search-pill"
    onLayout={event=>{
     if(currentLayout.current!==layoutEpoch)return;
     const width=Math.round(event.nativeEvent.layout.width);
     setComposerWidth(previous=>previous===width?previous:width);
    }}
    style={{flex:1,minWidth:0,minHeight:pillMinHeight,borderRadius:controlSizes.confirmation/2,
     paddingHorizontal:quickSearchComposerInset,justifyContent:stacked?'flex-start':'center',
     paddingTop:stacked?quickSearchEditorMetrics.expandedTopInset:quickSearchEditorMetrics.compactVerticalInset,
     paddingBottom:stacked?quickSearchEditorMetrics.expandedBottomInset:quickSearchEditorMetrics.compactVerticalInset}}>
    {hasText&&!voice.busy&&compactWidth>0&&expandedWidth>0&&enabled?
     <View key={measurement.key} pointerEvents="none" accessible={false} accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{position:'absolute',top:0,left:0,opacity:0}}>
      <Text onTextLayout={event=>applyMeasurement('compact',event.nativeEvent.lines)}
       style={{width:compactWidth,fontSize:quickSearchEditorMetrics.fontSize,lineHeight:quickSearchEditorMetrics.lineHeight}}>
       {value}
      </Text>
      <Text onTextLayout={event=>applyMeasurement('expanded',event.nativeEvent.lines)}
       style={{width:expandedWidth,fontSize:quickSearchEditorMetrics.fontSize,lineHeight:quickSearchEditorMetrics.lineHeight}}>
       {value.endsWith('\n')?value+'\u200b':value}
      </Text>
     </View>:null}
    <View pointerEvents={voice.busy?'none':'auto'} accessibilityElementsHidden={voice.busy}
     importantForAccessibility={voice.busy?'no-hide-descendants':'auto'}>
     <GlassSearchInput ref={inputRef} testID={testID} accessibilityLabel={label} placeholder={placeholder}
      value={value} editable={enabled&&!voice.busy} onFocus={focus} onBlur={blur} onChangeText={changeText}
      scrollEnabled={stacked&&geometry.scrollEnabled}
      style={{height:inputHeight,opacity:voice.busy?0:1,
       paddingLeft:stacked?quickSearchEditorMetrics.expandedHorizontalInset:quickSearchLeadingActionWidth+quickSearchComposerInset,
       paddingRight:stacked?quickSearchEditorMetrics.expandedHorizontalInset:trailingWidth+quickSearchComposerInset,
       marginBottom:stacked?quickSearchEditorMetrics.expandedActionGap:0}}/>
    </View>
    {voice.busy&&<View testID="quick-search-voice-content" pointerEvents="none"
     style={{position:'absolute',left:quickSearchLeadingActionWidth+2*quickSearchComposerInset,
      right:quickSearchLeadingActionWidth+2*quickSearchComposerInset,top:0,bottom:0,
      flexDirection:'row',alignItems:'center',justifyContent:'center',gap:spacing.sm}}>
     {voice.phase==='recording'?<View testID="quick-search-waveform" accessible accessibilityLabel="Listening"
      style={{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:3,height:30}}>
      {voice.bars.map((bar,index)=><Animated.View key={index} style={{flex:1,maxWidth:3,height:26,
       borderRadius:2,backgroundColor:colors.muted,transform:[{scaleY:bar}]}}/>)}
     </View>:<>
      <Text accessibilityRole="text" numberOfLines={1}
       style={{color:colors.muted,fontSize:15,flexShrink:1}}>
       {voice.phase==='requesting'?'Starting…':'Transcribing'}
      </Text>
      <ActivityIndicator size="small" color={colors.muted}/>
     </>}
    </View>}
    <View pointerEvents={enabled?"box-none":"none"} accessibilityElementsHidden={!enabled}
     importantForAccessibility={enabled?"auto":"no-hide-descendants"} testID="quick-search-action-row"
     style={{height:actionRowHeight,flexDirection:'row',alignItems:'center',justifyContent:'space-between',
      ...(stacked?{}:{position:'absolute',left:quickSearchComposerInset,right:quickSearchComposerInset,
       bottom:(pillMinHeight-actionRowHeight)/2})}}>
     {voice.busy?<InnerAction label="Cancel recording" testID="quick-search-voice-cancel" onPress={voice.cancel}/>:
      mode==='search-and-ask'?props.leadingAction:
      <View pointerEvents="none" accessible={false} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
       <Search size={20} color={colors.ink} accessible={false}/>
      </View>}
     <View key={trailingKey} pointerEvents="box-none" onLayout={event=>{
      if(currentLayout.current!==layoutEpoch)return;
      const width=Math.ceil(event.nativeEvent.layout.width);
      setMeasuredTrailing(previous=>previous?.key===trailingKey&&previous.width===width?previous:{key:trailingKey,width});
     }} style={{height:actionRowHeight,flexDirection:'row',alignItems:'center',gap:spacing.xs}}>
      {voice.busy?<InnerAction label="Stop recording" testID="quick-search-voice-stop" stop
       disabled={voice.phase!=='recording'} onPress={voice.complete}/>:
       hasText?<InnerAction label="Clear search text" testID="quick-search-clear-text" onPress={()=>changeText('')}/>:
       <FlatIconAction label="Voice search" immediate testID="quick-search-mic" disabled={!enabled||!voiceEnabled} onPress={startVoice}>
        <Mic size={21} color={colors.ink}/>
       </FlatIconAction>}
      {!voice.busy&&hasAsk&&mode==='search-and-ask'&&
       <MatteAction testID="food-quick-ask" kind="accent" feedback="darken" immediate
        label="Ask to interpret locally" onPress={props.onAsk} disabled={!enabled}
        hitSlop={{top:Math.max(0,(actionRowHeight-askHeight)/2),bottom:Math.max(0,(actionRowHeight-askHeight)/2)}}
        style={{borderRadius:askHeight/2,paddingHorizontal:12,minHeight:askHeight,
         justifyContent:'center',flexDirection:'row',alignItems:'center',gap:5,marginRight:4}}>
        <Sparkles size={14} color="#FFFFFF"/>
        <Text style={{fontSize:13,fontWeight:'600',color:'#FFFFFF'}}>Ask</Text>
       </MatteAction>}
     </View>
    </View>
   </GlassSurface>
   {hasClose?<SystemGlassAction size={controlSizes.confirmation} label="Close search"
    testID="quick-search-close" disabled={!enabled} onPress={close}><X size={21} color={colors.ink}/></SystemGlassAction>:
    mode==='search-and-ask'?<SystemGlassAction size={controlSizes.confirmation} label="Scan barcode"
     testID="quick-search-scan" disabled={!enabled} onPress={props.onScan}><ScanBarcode size={22} color={colors.ink}/></SystemGlassAction>:null}
  </GlassInteractionGroup>
 </BottomTaskDockTransition>;
});
