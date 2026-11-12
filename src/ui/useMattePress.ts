import {useCallback,useEffect,useRef,useState} from 'react';
import {Animated,AppState,Easing,Platform} from 'react-native';
import {cardFill,colors} from './tokens';
import {useReducedMotion} from './motionPreference';

/** One matte feedback owner: immediate actions and short transient fill.
 * No dwell delays a menu dismissal, route, edit or selection. Cancellation
 * and app backgrounding guarantee reset of the pressed visual state.
 */
export type MattePressMode='tap'|'selection';
export function useMattePress(minimumMs=150,restColor=cardFill,pressedColor=colors.cardPressed,
 mode:MattePressMode='tap',selected=false,enabled=true){
 const [tone]=useState(()=>new Animated.Value(0));
 const pressed=useRef(false);
 const orphanTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const reduced=useReducedMotion();
 const cancel=useCallback(()=>{
  if(orphanTimer.current){clearTimeout(orphanTimer.current);orphanTimer.current=null;}
  pressed.current=false;
  tone.stopAnimation();tone.setValue(0);
 },[tone]);
 useEffect(()=>{
  if(!enabled)return;
  const background=Platform.OS==='web'?null:AppState.addEventListener('change',state=>{
   if(state!=='active')cancel();
  });
  const blur=()=>cancel();
  const hidden=()=>{if(document.visibilityState==='hidden')cancel();};
  if(Platform.OS==='web'&&typeof window!=='undefined'){
   window.addEventListener('blur',blur);
   document.addEventListener('visibilitychange',hidden);
  }
  return ()=>{
   background?.remove();
   if(Platform.OS==='web'&&typeof window!=='undefined'){
    window.removeEventListener('blur',blur);
    document.removeEventListener('visibilitychange',hidden);
   }
   cancel();
  };
 },[cancel,enabled]);
 const fade=(value:number,duration:number)=>{
  tone.stopAnimation();
  Animated.timing(tone,{toValue:value,duration:reduced?0:duration,
   easing:Easing.out(Easing.cubic),useNativeDriver:false}).start();
 };
 const trigger=()=>{
  if(mode==='selection'||!enabled)return;
  if(orphanTimer.current)clearTimeout(orphanTimer.current);
  pressed.current=true;
  fade(1,65);
  // Recover from a lost Pressable release; this never delays an action.
  orphanTimer.current=setTimeout(cancel,2400);
 };
 const release=()=>{
  if(!pressed.current||mode==='selection'||!enabled)return;
  pressed.current=false;
  if(orphanTimer.current){clearTimeout(orphanTimer.current);orphanTimer.current=null;}
  fade(0,Math.max(0,Math.min(160,minimumMs)));
 };
 const runAction=(callback:()=>void)=>{release();callback();};
 const color=selected?pressedColor:mode==='selection'||!enabled?restColor:
  tone.interpolate({inputRange:[0,1],outputRange:[restColor,pressedColor]});
 return {color,tone,trigger,release,cancel,runAction};
}
