import React,{useEffect,useState} from 'react';
import {Keyboard,View} from 'react-native';
import {Plus} from 'lucide-react-native';
import {usePathname} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {LiquidPlusAction} from './LiquidPlusAction';
import {useLogging} from './LoggingModal';
import {spacing} from './tokens';

const destinations=new Set(['/today','/insights','/library','/simulator']);
const BUTTON_SIZE=64;
const BAR_CLEARANCE=82;

/** Independent iOS-only accent Liquid Glass FAB, not a native tab item.
 * Mount outside the native navigator in the existing persistent chrome layer.
 * Keep the entire UIKit four-tab bar unobstructed: the button floats ABOVE it.
 * A single bounded hit target prevents interception of tabs or the page.
 */
export function NativeDetachedLogAction(){
 const pathname=usePathname();
 const insets=useSafeAreaInsets();
 const logging=useLogging();
 const [keyboardVisible,setKeyboardVisible]=useState(false);
 useEffect(()=>{
  const shown=Keyboard.addListener('keyboardWillShow',()=>setKeyboardVisible(true));
  const hidden=Keyboard.addListener('keyboardWillHide',()=>setKeyboardVisible(false));
  return ()=>{shown.remove();hidden.remove();};
 },[]);
 if(!destinations.has(pathname)||logging.isOpen||keyboardVisible)return null;
 return <View pointerEvents="box-none" testID="ios-floating-log-food-host" style={{
  position:'absolute',right:spacing.screen,bottom:Math.max(insets.bottom,8)+BAR_CLEARANCE,
  width:BUTTON_SIZE,height:BUTTON_SIZE,zIndex:35,
  alignItems:'center',justifyContent:'center'}}>
  <LiquidPlusAction label="Log food" testID="today-log-food"
   size={BUTTON_SIZE} onPress={()=>logging.open()}>
   <Plus color="#FFFFFF" size={28} strokeWidth={3}/>
  </LiquidPlusAction>
 </View>;
}
