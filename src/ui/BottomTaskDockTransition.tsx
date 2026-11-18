import React,{useCallback,useEffect,useRef} from 'react';
import {Animated,Easing,Platform} from 'react-native';
import {usePathname} from 'expo-router';
import {useReducedMotion} from './motionPreference';
import {transitions} from './interactionMotion';

/** One shared dock reveal for full-screen tasks entered from native tabs.
 * NativeTabs owns the system selection/hide, including safe-area re-layout.
 * React Native 0.88 REMOVED InteractionManager: schedule only via supported
 * requestIdleCallback + requestAnimationFrame, and restart after onLayout
 * changes so the dock does not reveal while its parent is still resizing.
 * Never translate or animate dock size/vertical padding. The direct root
 * Stack /log-entry route keeps its existing immediate presentation.
 */
export function BottomTaskDockTransition({children}:{children:React.ReactNode}){
 const pathname=usePathname();
 const reducedMotion=useReducedMotion();
 const fromNativeSearchTab=Platform.OS==='ios'&&pathname==='/log';
 const opacity=useRef(new Animated.Value(fromNativeSearchTab?0:1)).current;
 const revealed=useRef(!fromNativeSearchTab);
 const idle=useRef<number|null>(null);
 const frame=useRef<number|null>(null);
 const cancelPending=useCallback(()=>{
  if(idle.current!==null){cancelIdleCallback(idle.current);idle.current=null;}
  if(frame.current!==null){cancelAnimationFrame(frame.current);frame.current=null;}
 },[]);
 const scheduleReveal=useCallback(()=>{
  if(!fromNativeSearchTab||reducedMotion||revealed.current)return;
  cancelPending();
  idle.current=requestIdleCallback(()=>{
   idle.current=null;
   frame.current=requestAnimationFrame(()=>{
    frame.current=null;
    if(revealed.current)return;
    revealed.current=true;
    Animated.timing(opacity,{
     toValue:1,duration:transitions.taskDock.revealMs,
     easing:Easing.out(Easing.cubic),useNativeDriver:true
    }).start();
   });
  });
 },[fromNativeSearchTab,reducedMotion,cancelPending,opacity]);
 useEffect(()=>{
  if(!fromNativeSearchTab||reducedMotion){
   cancelPending();opacity.stopAnimation();opacity.setValue(1);
   revealed.current=true;
   return;
  }
  if(!revealed.current){opacity.setValue(0);scheduleReveal();}
  return ()=>{cancelPending();opacity.stopAnimation();};
 },[fromNativeSearchTab,reducedMotion,opacity,cancelPending,scheduleReveal]);
 return <Animated.View testID="bottom-task-dock-transition"
  onLayout={scheduleReveal} style={{opacity}}>
  {children}
 </Animated.View>;
}
