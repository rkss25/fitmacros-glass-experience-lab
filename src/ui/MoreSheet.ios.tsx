import React,{useCallback,useEffect,useRef} from 'react';
import {ScrollView,Text,View} from 'react-native';
import {BottomSheet,Host,RNHostView} from '@expo/ui';
import {X} from 'lucide-react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {MoreSheetContent,type MoreDestination} from './MoreSheetContent';
import {SystemGlassAction} from './SystemGlassAction';
import {colors,fixedModalFill,spacing} from './tokens';
import {IOS_FIXED_MODAL_HEADER_HEIGHT} from './headerMaterialMath';
import {useAppearance} from './appearance';
export type {MoreDestination} from './MoreSheetContent';

/** Apple owns the More sheet's gestures, detent, material and dismissal.
 * This one-level, non-editable sheet has no dirty confirmation, nested
 * picker, keyboard or camera transition. The complex FixedModal remains
 * protected until native presentation has physical iPhone lifecycle evidence.
 */
export function MoreSheet({visible,onClose,onDismissComplete,onNavigate}:{visible:boolean;onClose:()=>void;onDismissComplete?:()=>void;onNavigate:(route:MoreDestination)=>void}){
 useAppearance();
 const insets=useSafeAreaInsets();
 // SwiftUI can send multiple dismissal signals during interrupted gestures.
 // Forward only one completion for each actual presentation.
 const dismissed=useRef(false);
 useEffect(()=>{if(visible)dismissed.current=false;},[visible]);
 const finish=useCallback(()=>{
  if(dismissed.current)return;
  dismissed.current=true;
  // A swipe dismissal must clear the parent's open state. Intentional closes
  // already did so; in either case forward the native onDismiss only AFTER
  // the sheet has detached, so More -> detail navigation cannot race UIKit.
  if(visible)onClose();
  onDismissComplete?.();
 },[visible,onClose,onDismissComplete]);
 return <Host style={{position:'absolute',width:1,height:1}}><BottomSheet isPresented={visible} onDismiss={finish} showDragIndicator={false}
  snapPoints={[{fraction:0.90}]} containerColor={fixedModalFill} testID="more-fixed-modal">
  <RNHostView>
  <View style={{flex:1,backgroundColor:fixedModalFill,paddingBottom:Math.max(insets.bottom,8)}}>
   <View style={{height:IOS_FIXED_MODAL_HEADER_HEIGHT,flexDirection:'row',
    alignItems:'center',justifyContent:'space-between',paddingHorizontal:spacing.screen,gap:10}}>
    <SystemGlassAction label="Close More" onPress={onClose} size={44}>
     <X color={colors.ink} size={21}/>
    </SystemGlassAction>
    <Text accessibilityRole="header" numberOfLines={1} style={{
     flex:1,textAlign:'center',fontSize:19,fontWeight:'600',color:colors.ink}}>More</Text>
    <View style={{width:44,height:44}}/>
   </View>
   <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
    contentContainerStyle={{paddingHorizontal:spacing.screen,paddingTop:16,
     paddingBottom:spacing.lg}}>
    <MoreSheetContent onNavigate={onNavigate}/>
   </ScrollView>
  </View>
 </RNHostView>
 </BottomSheet></Host>;
}
