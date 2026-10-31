import React,{useEffect,useRef} from 'react';
import {useRouter} from 'expo-router';
import {View} from 'react-native';
import {useLogging} from '../../src/ui/LoggingModal';
import {useLastMainRoute} from '../../src/ui/Shell';

/** A true fifth tab route. Present once; restore the last destination when
 * the existing Log Food modal closes. Never intercept or disable tab presses.
 */
export default function LogRoute(){
 const logging=useLogging();
 const router=useRouter();
 const returnRoute=useLastMainRoute();
 const launched=useRef(false);
 const sawOpen=useRef(false);
 useEffect(()=>{
  if(launched.current)return;
  launched.current=true;
  logging.open();
 },[logging]);
 useEffect(()=>{
  if(logging.isOpen){sawOpen.current=true;return;}
  if(sawOpen.current){
   sawOpen.current=false;
   router.replace(returnRoute);
  }
 },[logging.isOpen,router,returnRoute]);
 return <View style={{flex:1}} accessibilityLabel="Opening Log Food"/>;
}
