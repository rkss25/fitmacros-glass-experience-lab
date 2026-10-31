import React,{useEffect,useState} from 'react';
import {Keyboard,View,useWindowDimensions,type NativeSyntheticEvent} from 'react-native';
import {Plus} from 'lucide-react-native';
import {usePathname,useRouter} from 'expo-router';
import {requireNativeView,requireOptionalNativeModule} from 'expo';
import {LiquidPlusAction} from './LiquidPlusAction';
import {useLogging} from './LoggingModal';
import {colors,spacing} from './tokens';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const destinations=['/today','/insights','/library','/simulator'] as const;
const BUTTON_SIZE=64;
const BAR_CLEARANCE=82;
const nativeModule=requireOptionalNativeModule('FitmacrosBottomChrome');
/** Guard NativeTabs hiding until the new iOS binary actually contains the module. */
export const hasNativeCompactBottomChrome=!!nativeModule;
type Props={
 selectedIndex:number;accentHex:string;
 onSelect:(event:NativeSyntheticEvent<{index:number}>)=>void;
 onLogFood:()=>void;
 style:{width:string;height:number};
};
const NativeBottomChrome=hasNativeCompactBottomChrome?
 requireNativeView<Props>('FitmacrosBottomChrome','BottomChrome'):null;

/**
 * A single bottom-navigation ROW on iPhone: four UIKit UITabBar items at left
 * and a separate green UIKit prominentGlass UIButton at right. The existing
 * Expo Router NativeTabs still owns screen navigation, but its visual tab bar
 * is hidden only when this real native view is linked and width is compact.
 * Without rebuilt Pods, leave NativeTabs visible and use the previous safe FAB.
 */
export function NativeDetachedLogAction(){
 const pathname=usePathname();
 const router=useRouter();
 const {width}=useWindowDimensions();
 const insets=useSafeAreaInsets();
 const logging=useLogging();
 const [keyboardVisible,setKeyboardVisible]=useState(false);
 useEffect(()=>{
  const shown=Keyboard.addListener('keyboardWillShow',()=>setKeyboardVisible(true));
  const hidden=Keyboard.addListener('keyboardWillHide',()=>setKeyboardVisible(false));
  return ()=>{shown.remove();hidden.remove();};
 },[]);
 const selectedIndex=destinations.indexOf(pathname as typeof destinations[number]);
 if(selectedIndex<0||logging.isOpen||keyboardVisible)return null;
 if(hasNativeCompactBottomChrome&&width<600&&NativeBottomChrome){
  return <View testID="ios-bottom-chrome-host" pointerEvents="box-none" style={{
   position:'absolute',bottom:0,left:0,right:0,height:112,zIndex:35}}>
   <NativeBottomChrome style={{width:'100%',height:112}} selectedIndex={selectedIndex}
    accentHex={colors.accent}
    onSelect={event=>{
     const route=destinations[event.nativeEvent.index];
     if(route&&route!==pathname)router.replace(route);
    }}
    onLogFood={()=>logging.open()}/>
  </View>;
 }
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
