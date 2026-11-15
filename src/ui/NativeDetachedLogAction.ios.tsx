import React,{useEffect,useState} from 'react';
import {Keyboard,View} from 'react-native';
import {usePathname} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Plus} from 'lucide-react-native';
import {LiquidPlusAction} from './LiquidPlusAction';
import {useLogging} from './LoggingModal';
import {useBottomTaskTabHidden} from './modalChromeVisibility';

/** Exactly one independent Apple glass-prominent Log action.
 * Four routed NativeTabs remain OS-owned; never build a competing tab bar.
 * Positioning is a source candidate until verified on real iPhone sizes.
 */
export function NativeDetachedLogAction(){
 const pathname=usePathname(),logging=useLogging(),insets=useSafeAreaInsets();
 const taskPresented=useBottomTaskTabHidden();
 const [keyboardOpen,setKeyboardOpen]=useState(false);
 useEffect(()=>{
  const shown=Keyboard.addListener('keyboardDidShow',()=>setKeyboardOpen(true));
  const hidden=Keyboard.addListener('keyboardDidHide',()=>setKeyboardOpen(false));
  return ()=>{shown.remove();hidden.remove();};
 },[]);
 if(!['/today','/insights','/library','/outlook'].includes(pathname)||
  logging.isOpen||taskPresented||keyboardOpen)return null;
 return <View testID="native-detached-log-action" pointerEvents="box-none"
  style={{position:'absolute',right:12,bottom:Math.max(insets.bottom,8)+10,
   zIndex:20,elevation:20}}>
  <LiquidPlusAction testID="today-log-food" label="Log food" size={60}
   onPress={()=>logging.open()}>
   <Plus size={28} strokeWidth={2.5} color="#FFFFFF"/>
  </LiquidPlusAction>
 </View>;
}
