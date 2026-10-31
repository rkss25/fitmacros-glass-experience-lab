import React,{useEffect,useRef} from 'react';
import {useIsFocused,useRouter} from 'expo-router';
import {useLogging} from '../../src/ui/LoggingModal';
import {useLastMainRoute} from '../../src/ui/Shell';

/** The native Plus is a fifth system tab whose focused screen launches Log Food.
 * NativeTabs mounts inactive tabs eagerly, so mounting is NOT an activation.
 */
export default function LogActionRoute(){
 const router=useRouter();
 const isFocused=useIsFocused();
 const logging=useLogging();
 const lastRoute=useLastMainRoute();
 const handledThisFocus=useRef(false);
 useEffect(()=>{
  if(!isFocused){handledThisFocus.current=false;return;}
  if(handledThisFocus.current)return;
  handledThisFocus.current=true;
  router.replace(lastRoute);
  if(!logging.isOpen)logging.open();
 },[isFocused,router,lastRoute,logging]);
 return null;
}
