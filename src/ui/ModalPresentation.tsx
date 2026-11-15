import React,{useCallback,useRef,useState} from 'react';
import {KeyboardAvoidingView,Modal,Pressable,ScrollView,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Check,Eraser,Share as ShareIcon,X} from 'lucide-react-native';
import {SystemGlassAction} from './SystemGlassAction';
import {ConfirmationActions} from './ConfirmationActions';
import type {Rect} from './modalGeometry';
import {colors,spacing,radii} from './tokens';
import {useAppearance} from './appearance';

type FloatingProps={
 visible:boolean;title?:string;titleIcon?:React.ReactNode;onClose:()=>void;children:React.ReactNode;
 variant?:'default'|'calendar';onConfirm?:()=>void;confirmDisabled?:boolean;
 confirmLabel?:string;dismissLabel?:string;placement?:'center'|'anchored';
 anchorRef?:React.RefObject<View|null>;anchorRect?:Rect|null;
 maxWidth?:number;scrollContent?:boolean;testID?:string;
 titleAlign?:'left'|'center';estimatedHeight?:number;spotlight?:boolean;
 onDismissComplete?:()=>void;onShow?:()=>void;embedded?:boolean;
};
type FixedProps={
 visible:boolean;title:string;onClose:()=>void;onDismissComplete?:()=>void;
 onConfirm?:()=>void;children:React.ReactNode;dirty?:boolean;confirmDisabled?:boolean;
 scrollContent?:boolean;scrollToEndSignal?:number;testID?:string;
 contentHeightHint?:number;rightAction?:'check'|'share'|'none'|'erase';
 onShare?:()=>void;onErase?:()=>void;eraseDisabled?:boolean;
 dismissLabel?:string;confirmLabel?:string;floatingOverlay?:React.ReactNode;
};

/** Native completion must follow UIKit dismissal, never a JS timeout.
 * The visibility ref suppresses stale callbacks if a sheet reopens quickly.
 */
function useNativeDismiss(visible:boolean,onDismissComplete?:()=>void){
 const visibleRef=useRef(visible);
 const notified=useRef(!visible);
 visibleRef.current=visible;
 if(visible)notified.current=false;
 return useCallback(()=>{
  if(visibleRef.current||notified.current)return;
  notified.current=true;
  onDismissComplete?.();
 },[onDismissComplete]);
}

/** Keep original editing data alive until the native page sheet has closed.
 * This preserves Copy/Move, food, widget and Simulator draft lifecycles.
 */
export function useFixedModalRetention<T>(current:T|null){
 const [retained,setRetained]=useState<T|null>(current);
 if(current!==null&&retained!==current)setRetained(current);
 const onDismissComplete=useCallback(()=>{
  if(current===null)setRetained(null);
 },[current]);
 return {value:retained,visible:current!==null,onDismissComplete};
}
function HeaderButton({label,onPress,icon,disabled=false,accent=false,testID}:{
 label:string;onPress:()=>void;icon:'close'|'confirm'|'share'|'erase';
 disabled?:boolean;accent?:boolean;testID?:string;
}){
 const Icon=icon==='close'?X:icon==='confirm'?Check:icon==='erase'?Eraser:ShareIcon;
 return <SystemGlassAction label={label} onPress={onPress} size={44}
  disabled={disabled} accent={accent} testID={testID}>
  <Icon size={22} color={accent?'#FFFFFF':disabled?colors.quiet:colors.ink}/>
 </SystemGlassAction>;
}
function SheetHeader({title,onClose,closeLabel,confirm,confirmLabel,confirmDisabled,
 rightAction,onShare,onErase,eraseDisabled}:{
 title?:string;onClose:()=>void;closeLabel:string;
 confirm?:()=>void;confirmLabel:string;confirmDisabled:boolean;
 rightAction?:'check'|'share'|'none'|'erase';
 onShare?:()=>void;onErase?:()=>void;eraseDisabled?:boolean;
}){
 return <View testID="native-sheet-header" style={{minHeight:64,
  paddingHorizontal:spacing.screen,flexDirection:'row',alignItems:'center',
  justifyContent:'space-between',gap:10}}>
  <HeaderButton icon="close" label={closeLabel} onPress={onClose}/>
  <Text accessibilityRole="header" numberOfLines={1} style={{flex:1,
   fontSize:18,fontWeight:'600',color:colors.ink,textAlign:'center'}}>{title??''}</Text>
  {rightAction==='check'&&confirm?
   <HeaderButton testID="fixed-modal-confirm" icon="confirm" accent
    label={confirmLabel} onPress={confirm} disabled={confirmDisabled}/>:
   rightAction==='share'&&onShare?
    <HeaderButton icon="share" label="Share Nutrient Totals" onPress={onShare}/>:
   rightAction==='erase'&&onErase?
    <HeaderButton icon="erase" label="Clear Notifications" disabled={eraseDisabled}
     onPress={onErase}/>:
    <View style={{width:44,height:44}}/>}
 </View>;
}

/** UIKit form sheet owns presentation and dismiss animation for a native
 * calendar, small confirmation, voice/dialog or other existing floating task.
 * Anchored non-iOS menu callers already gate their visibility off on iOS.
 */
export function FloatingModal({visible,title,onClose,children,onConfirm,
 confirmDisabled=false,confirmLabel='Confirm',dismissLabel='Cancel',
 maxWidth=570,scrollContent=false,testID,onDismissComplete,onShow,embedded=false}:FloatingProps){
 useAppearance();
 const complete=useNativeDismiss(visible,onDismissComplete);
 const insets=useSafeAreaInsets();
 if(embedded)return visible?<View testID={testID??'embedded-confirmation'}
  accessibilityViewIsModal style={{position:'absolute',top:0,bottom:0,left:0,right:0,zIndex:30,
   alignItems:'center',justifyContent:'center',padding:spacing.screen}}>
  <Pressable accessibilityLabel="Close confirmation" accessibilityRole="button"
   onPress={onClose} style={{position:'absolute',top:0,right:0,bottom:0,left:0,
    backgroundColor:'rgba(0,0,0,.35)'}}/>
  <View style={{width:'100%',maxWidth,maxHeight:'90%',backgroundColor:colors.paper,
   borderRadius:radii.panel,padding:spacing.lg,gap:spacing.base}}>
   {title&&<Text accessibilityRole="header" style={{
    fontSize:18,fontWeight:'600',color:colors.ink}}>{title}</Text>}
   {children}
  </View>
 </View>:null;
 return <Modal visible={visible} animationType="slide" presentationStyle="formSheet"
  allowSwipeDismissal onRequestClose={onClose}
  onDismiss={complete} onShow={onShow} accessibilityViewIsModal>
  <KeyboardAvoidingView behavior="padding" style={{flex:1,backgroundColor:colors.canvas}}>
   {title&&<SheetHeader title={title} onClose={onClose} closeLabel={dismissLabel}
    confirm={onConfirm} confirmLabel={confirmLabel} confirmDisabled={confirmDisabled}
    rightAction={onConfirm?'check':'none'}/>}
   <View testID={testID??'native-floating-sheet'}
    style={{flex:1,width:'100%',maxWidth,alignSelf:'center',
     paddingHorizontal:spacing.screen,paddingBottom:Math.max(insets.bottom,8)+spacing.sm}}>
    {scrollContent?<ScrollView keyboardShouldPersistTaps="handled"
     contentInsetAdjustmentBehavior="automatic" showsVerticalScrollIndicator={false}
     contentContainerStyle={{paddingTop:spacing.sm,paddingBottom:spacing.md}}>
     {children}
    </ScrollView>:
    <View style={{flex:1,paddingTop:spacing.sm}}>{children}</View>}
   </View>
  </KeyboardAvoidingView>
 </Modal>;
}

/** One UIKit page sheet replaces bespoke PanResponder, animated backdrop,
 * fixed position, keyboard subtraction and nested motion owners. Existing
 * task/editor content and dirty-confirmation state remain shared in React.
 */
export function FixedModal({visible,title,onClose,onDismissComplete,onConfirm,children,
 dirty=false,confirmDisabled=false,scrollContent=true,scrollToEndSignal=0,
 testID,rightAction,onShare,onErase,eraseDisabled=false,dismissLabel='Cancel changes',
 confirmLabel='Save changes',floatingOverlay,contentHeightHint}:FixedProps){
 useAppearance();
 const insets=useSafeAreaInsets();
 const [discard,setDiscard]=useState(false),[lastVisible,setLastVisible]=useState(visible);
 if(lastVisible!==visible){
  setLastVisible(visible);
  if(visible)setDiscard(false);
 }
 const complete=useNativeDismiss(visible,onDismissComplete);
 const scrollRef=useRef<ScrollView>(null);
 const lastScrollSignal=useRef(0);
 const onContentSizeChange=()=>{
  if(scrollToEndSignal<=lastScrollSignal.current)return;
  lastScrollSignal.current=scrollToEndSignal;
  scrollRef.current?.scrollToEnd({animated:true});
 };
 const dismiss=()=>{if(dirty){setDiscard(true);return;}onClose();};
 const action=rightAction??(onConfirm?'check':'none');
 return <Modal visible={visible} animationType="slide"
  presentationStyle={contentHeightHint!==undefined?'formSheet':'pageSheet'}
  allowSwipeDismissal={!dirty} onRequestClose={dismiss}
  onDismiss={complete} accessibilityViewIsModal>
  <KeyboardAvoidingView behavior="padding" style={{flex:1,backgroundColor:colors.canvas}}>
   <SheetHeader title={title} onClose={dismiss} closeLabel={dismissLabel}
    confirm={onConfirm} confirmLabel={confirmLabel} confirmDisabled={confirmDisabled}
    rightAction={action} onShare={onShare} onErase={onErase} eraseDisabled={eraseDisabled}/>
   {scrollContent?
    <ScrollView ref={scrollRef} testID={testID??'native-fixed-sheet'}
     keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
     contentInsetAdjustmentBehavior="automatic"
     onContentSizeChange={onContentSizeChange}
     contentContainerStyle={{paddingHorizontal:spacing.screen,paddingTop:spacing.sm,
      paddingBottom:Math.max(insets.bottom,8)+spacing.lg,
      ...(contentHeightHint===undefined?{flexGrow:1}:{})}}>
     {children}
    </ScrollView>:
    <View testID={testID??'native-fixed-sheet'} style={{flex:1,
     paddingHorizontal:spacing.screen,paddingTop:spacing.sm,
     paddingBottom:Math.max(insets.bottom,8)+spacing.sm}}>
     {children}
    </View>}
   {floatingOverlay}
   {discard&&visible&&<View testID="native-inline-discard-confirmation"
    accessibilityViewIsModal style={{position:'absolute',top:0,bottom:0,left:0,right:0,
     zIndex:40,justifyContent:'center',paddingHorizontal:spacing.screen}}>
    <Pressable accessibilityLabel="Keep editing" accessibilityRole="button"
     onPress={()=>setDiscard(false)}
     style={{position:'absolute',left:0,top:0,right:0,bottom:0,
      backgroundColor:'rgba(0,0,0,.45)'}}/>
    <View style={{padding:spacing.lg,backgroundColor:colors.paper,
     borderRadius:radii.panel,gap:spacing.base}}>
     <Text accessibilityRole="header" style={{
      fontSize:18,fontWeight:'600',color:colors.ink}}>Discard changes?</Text>
     <ConfirmationActions visible={discard&&visible}
      message="Your unsaved changes will be lost."
      cancelLabel="Keep Editing" confirmLabel="Discard"
      onCancel={()=>setDiscard(false)}
      onConfirm={()=>{setDiscard(false);onClose();}}/>
    </View>
   </View>}
  </KeyboardAvoidingView>
 </Modal>;
}
