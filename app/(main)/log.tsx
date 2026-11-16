import {useEffect,useRef} from 'react';
import {View} from 'react-native';
import {useAppearance} from '../../src/ui/appearance';
import {useIsFocused,useRouter} from 'expo-router';
import {useLogging} from '../../src/ui/LoggingModal';
import {useLastMainRoute} from '../../src/ui/Shell';

/** The native Plus is a fifth system tab whose focused screen launches Log Food.
 * NativeTabs mounts inactive tabs eagerly, so mounting is NOT an activation.
 */
export default function LogActionRoute(){
 const router=useRouter();
 const {isDark}=useAppearance();
 const isFocused=useIsFocused();
 const logging=useLogging();
 const lastRoute=useLastMainRoute();
 const handledThisFocus=useRef(false);
 useEffect(()=>{
  if(!isFocused){handledThisFocus.current=false;return;}
  if(handledThisFocus.current)return;
  handledThisFocus.current=true;
  logging.openAfterTabReturn();
  router.replace(lastRoute);
 },[isFocused,router,lastRoute,logging]);
 // The native tab can briefly become selected before the editor opens.
 // Its first frame shares the theme so it cannot show a white surface.
 return <View style={{flex:1,backgroundColor:isDark?'#000000':'#F2F2F6'}}/>;
}
