import {useCallback,useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,AppState,Easing,Platform} from 'react-native';
import {cardFill,colors} from './tokens';

/** The only matte feedback controller: one fill, bounded tap dwell and guaranteed
 * recovery on cancellation, lost press-out, navigation and backgrounding.
 * Selection remains persistent only when the caller's selected state says so. */
export type MattePressMode='tap'|'selection';
export function useMattePress(minimumMs=150,restColor=cardFill,pressedColor=colors.cardPressed,
 mode:MattePressMode='tap',selected=false){
 const [tone]=useState(()=>new Animated.Value(0));
 const pressedAt=useRef(0),released=useRef(false);
 const releaseTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const orphanTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const reduced=useRef(false);
 const cancel=useCallback(()=>{
  if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
  if(orphanTimer.current){clearTimeout(orphanTimer.current);orphanTimer.current=null;}
  pressedAt.current=0;released.current=false;
  tone.stopAnimation();tone.setValue(0);
 },[tone]);
 useEffect(()=>{
  let active=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(active)reduced.current=v;}).catch(()=>{});
  const motionSub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{reduced.current=v;});
  const appSub=Platform.OS==='web'?null:AppState.addEventListener('change',state=>{
   if(state!=='active')cancel();
  });
  const recover=()=>cancel();
  const onHidden=()=>{if(document.visibilityState==='hidden')cancel();};
  if(Platform.OS==='web'&&typeof window!=='undefined'){
   window.addEventListener('blur',recover);
   document.addEventListener('visibilitychange',onHidden);
  }
  return ()=>{
   active=false;motionSub.remove();appSub?.remove();
   if(Platform.OS==='web'&&typeof window!=='undefined'){
    window.removeEventListener('blur',recover);
    document.removeEventListener('visibilitychange',onHidden);
   }
   if(releaseTimer.current)clearTimeout(releaseTimer.current);
   if(orphanTimer.current)clearTimeout(orphanTimer.current);
   tone.stopAnimation();
  };
 },[tone,cancel]);
 const fade=(value:number,duration:number)=>{
  tone.stopAnimation();
  Animated.timing(tone,{toValue:value,duration:reduced.current?0:duration,
   easing:Easing.out(Easing.cubic),useNativeDriver:false}).start();
 };
 const trigger=()=>{
  if(mode==='selection')return;
  if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
  if(orphanTimer.current)clearTimeout(orphanTimer.current);
  pressedAt.current=Date.now();released.current=false;
  fade(1,65);
  // Last-resort recovery when native navigation suppresses Pressable release.
  orphanTimer.current=setTimeout(()=>{orphanTimer.current=null;cancel();},2400);
 };
 // React Native matte rows share one dwell across platforms; SwiftUI menus are separate.
 const remaining=()=>reduced.current?0:Math.max(0,minimumMs-(Date.now()-pressedAt.current));
 const release=()=>{
  if(!pressedAt.current||released.current||mode==='selection')return;
  released.current=true;
  if(orphanTimer.current){clearTimeout(orphanTimer.current);orphanTimer.current=null;}
  const delay=remaining();
  if(releaseTimer.current){clearTimeout(releaseTimer.current);releaseTimer.current=null;}
  if(delay)releaseTimer.current=setTimeout(()=>{releaseTimer.current=null;fade(0,190);},delay);
  else fade(0,190);
 };
 const runAction=(callback:()=>void)=>{
  if(mode==='selection'){callback();return;}
  // Press feedback is transient; never delay the actual navigation or edit.
  if(!pressedAt.current)trigger();
  release();
  callback();
 };
 const color=selected?pressedColor:mode==='selection'?restColor:
  tone.interpolate({inputRange:[0,1],outputRange:[restColor,pressedColor]});
 return {color,tone,trigger,release,cancel,runAction};
}
