import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {Camera,ScanBarcode} from 'lucide-react-native';
import type {CameraMode} from './CameraChrome';

/** Existing non-iOS visual fallback: no new animation or native glass imitation. */
export function CameraModeSelector({mode,onModeChange,onManualBarcode}:{
 mode:CameraMode;onModeChange:(next:CameraMode)=>void;onManualBarcode:()=>void;
}){
 return <View style={{flex:1,flexDirection:'row'}}>
  {(['barcode','photo'] as CameraMode[]).map(value=>{
   const active=value===mode;
   return <Pressable key={value} accessibilityRole="button"
    accessibilityLabel={value==='photo'?'Meal Scan':'Barcode'}
    accessibilityState={{selected:active}}
    accessibilityHint={value==='barcode'?'Touch and hold to enter a barcode manually':undefined}
    onPress={()=>onModeChange(value)}
    onLongPress={value==='barcode'?onManualBarcode:undefined}
    style={{flex:1,borderRadius:27,flexDirection:'row',alignItems:'center',
     justifyContent:'center',gap:7,backgroundColor:active?'#FFFFFF':'transparent'}}>
    {value==='photo'?<Camera size={17} color={active?'#151515':'#FFFFFF'}/>:
     <ScanBarcode size={18} color={active?'#151515':'#FFFFFF'}/>}
    <Text style={{fontSize:15,fontWeight:active?'600':'500',
     color:active?'#151515':'#FFFFFF'}}>{value==='photo'?'Meal Scan':'Barcode'}</Text>
   </Pressable>;
  })}
 </View>;
}
