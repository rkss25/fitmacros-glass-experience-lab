import React,{useEffect,useState} from 'react';
import {Animated,Easing,Pressable,Text,View} from 'react-native';
import {Camera,ScanBarcode} from 'lucide-react-native';
import {motion} from './interactionMotion';
import {useReducedMotion} from './motionPreference';
import type {CameraMode} from './CameraChrome';

/**
 * Preserve the original Barcode | Meal Scan UI exactly: one native-glass
 * track owns the material, and its two original Lucide-labelled Pressables
 * retain the same selected styling, hitboxes and manual barcode hold.
 * Only the WHITE selection fill slides. There is no second glass surface,
 * native system picker, new spring or screen transition.
 */
export function CameraModeSelector({mode,onModeChange,onManualBarcode}:{
 mode:CameraMode;onModeChange:(next:CameraMode)=>void;onManualBarcode:()=>void;
}){
 const reducedMotion=useReducedMotion();
 const [width,setWidth]=useState(0);
 const [slide]=useState(()=>new Animated.Value(mode==='photo'?1:0));
 const segmentWidth=width/2;
 useEffect(()=>{
  const selected=mode==='photo'?1:0;
  if(reducedMotion){
   slide.stopAnimation();
   slide.setValue(selected);
   return;
  }
  Animated.timing(slide,{
   toValue:selected,duration:motion.selection,
   easing:Easing.inOut(Easing.cubic),useNativeDriver:true
  }).start();
  return ()=>slide.stopAnimation();
 },[mode,reducedMotion,slide]);
 return <View testID="camera-mode-original-selector"
  onLayout={event=>{
   const next=event.nativeEvent.layout.width;
   setWidth(previous=>previous===next?previous:next);
  }}
  style={{flex:1,flexDirection:'row'}}>
  {segmentWidth>0?
   <Animated.View testID="camera-mode-sliding-white-fill" pointerEvents="none"
    style={{position:'absolute',left:0,top:0,bottom:0,
     width:segmentWidth,borderRadius:27,backgroundColor:'#FFFFFF',
     transform:[{translateX:slide.interpolate({
      inputRange:[0,1],outputRange:[0,segmentWidth],extrapolate:'clamp'
     })}]}}/>:null}
  {(['barcode','photo'] as CameraMode[]).map(value=>{
   const active=value===mode;
   return <Pressable key={value} accessibilityRole="button"
    accessibilityLabel={value==='photo'?'Meal Scan':'Barcode'}
    accessibilityState={{selected:active}}
    accessibilityHint={value==='barcode'?'Touch and hold to enter a barcode manually':undefined}
    onPress={()=>onModeChange(value)}
    onLongPress={value==='barcode'?onManualBarcode:undefined}
    style={{flex:1,borderRadius:27,flexDirection:'row',alignItems:'center',
     justifyContent:'center',gap:7,backgroundColor:segmentWidth===0&&active?'#FFFFFF':'transparent'}}>
    {value==='photo'?<Camera size={17} color={active?'#151515':'#FFFFFF'}/>:
     <ScanBarcode size={18} color={active?'#151515':'#FFFFFF'}/>}
    <Text style={{fontSize:15,fontWeight:active?'600':'500',
     color:active?'#151515':'#FFFFFF'}}>{value==='photo'?'Meal Scan':'Barcode'}</Text>
   </Pressable>;
  })}
 </View>;
}
