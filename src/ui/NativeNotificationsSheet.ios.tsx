import React,{useCallback,useEffect,useRef} from 'react';
import {ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {BottomSheet,Host,RNHostView} from '@expo/ui';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {X,Eraser} from 'lucide-react-native';
import {SystemGlassAction} from './SystemGlassAction';
import {useAppearance} from './appearance';
import {colors,fixedModalFill,spacing} from './tokens';

/** Non-editable notifications use a real Apple-owned presentation and
 * dismissal lifecycle; complex task sheets retain their specialized RN
 * geometry and dirty-state semantics.
 */
export function NativeNotificationsSheet({visible,onClose,onDismissComplete,onErase,eraseDisabled,notificationCount,children}:{
 visible:boolean;onClose:()=>void;onDismissComplete?:()=>void;
 onErase:()=>void;eraseDisabled:boolean;notificationCount:number;children:React.ReactNode;
}){
 useAppearance();
 const insets=useSafeAreaInsets();
 const {height}=useWindowDimensions();
 // Use a content-driven detent rather than a 90%-screen empty panel.
 const sheetHeight=Math.min(height*0.83,Math.max(notificationCount===0?330:290,
  120+notificationCount*125+insets.bottom));
 const dismissed=useRef(false);
 useEffect(()=>{if(visible)dismissed.current=false;},[visible]);
 const finish=useCallback(()=>{
  if(dismissed.current)return;
  dismissed.current=true;
  if(visible)onClose();
  onDismissComplete?.();
 },[visible,onClose,onDismissComplete]);
 return <Host style={{position:'absolute',width:1,height:1}}>
  <BottomSheet isPresented={visible} onDismiss={finish} showDragIndicator={false}
   snapPoints={[{height:sheetHeight}]} containerColor={fixedModalFill}
   testID="native-notifications-sheet">
   <RNHostView>
    <View style={{height:sheetHeight,backgroundColor:fixedModalFill,paddingBottom:Math.max(insets.bottom,8)}}>
     <View style={{height:78,flexDirection:'row',alignItems:'center',
      justifyContent:'space-between',paddingHorizontal:spacing.screen,gap:10}}>
      <SystemGlassAction label="Close Notifications" onPress={onClose} size={44}>
       <X size={21} color={colors.ink}/>
      </SystemGlassAction>
      <Text accessibilityRole="header" numberOfLines={1}
       style={{flex:1,textAlign:'center',fontSize:19,fontWeight:'600',color:colors.ink}}>Notifications</Text>
      <SystemGlassAction label="Clear Notifications" onPress={onErase}
       disabled={eraseDisabled} size={44}>
       <Eraser size={22} color={eraseDisabled?colors.quiet:colors.ink}/>
      </SystemGlassAction>
     </View>
     <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingHorizontal:spacing.screen,paddingTop:16,paddingBottom:spacing.lg}}>
      {children}
     </ScrollView>
    </View>
   </RNHostView>
  </BottomSheet>
 </Host>;
}
