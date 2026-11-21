import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import {Camera,ScanBarcode} from 'lucide-react-native';
import type {CameraMode} from './CameraChrome';

type NativeSelectionFillProps={
 selectedIndex:number;
 style:{flex:number};
};

const nativeFillAvailable=Boolean(requireOptionalNativeModule('FitmacrosCameraSelector'));
const NativeSelectionFill=nativeFillAvailable?
 requireNativeViewManager<NativeSelectionFillProps>('FitmacrosCameraSelector'):null;

/** Original Barcode / Meal Scan presentation, unchanged.
 * The background alone is animated by a local UIKit UIViewPropertyAnimator,
 * without JavaScript movement or replacing the original controls. Module absence
 * preserves the original stationary white selection instead of crashing.
 */
export function CameraModeSelector({mode,onModeChange,onManualBarcode}:{
 mode:CameraMode;onModeChange:(next:CameraMode)=>void;onManualBarcode:()=>void;
}){
 return <View testID="camera-mode-original-selector"
  style={{flex:1,flexDirection:'row'}}>
  {NativeSelectionFill?
   <View testID="camera-mode-native-fill-holder" pointerEvents="none"
    style={{position:'absolute',left:0,right:0,top:0,bottom:0}}>
    <NativeSelectionFill selectedIndex={mode==='photo'?1:0}
     style={{flex:1}}/>
   </View>:null}
  {(['barcode','photo'] as CameraMode[]).map(value=>{
   const active=value===mode;
   return <Pressable key={value} accessibilityRole="button"
    accessibilityLabel={value==='photo'?'Meal Scan':'Barcode'}
    accessibilityState={{selected:active}}
    accessibilityHint={value==='barcode'?'Touch and hold to enter a barcode manually':undefined}
    onPress={()=>{if(value!==mode)onModeChange(value);}}
    onLongPress={value==='barcode'?onManualBarcode:undefined}
    style={{flex:1,borderRadius:27,flexDirection:'row',alignItems:'center',
     justifyContent:'center',gap:7,backgroundColor:!NativeSelectionFill&&active?'#FFFFFF':'transparent'}}>
    {value==='photo'?<Camera size={17} color={active?'#151515':'#FFFFFF'}/>:
     <ScanBarcode size={18} color={active?'#151515':'#FFFFFF'}/>}
    <Text style={{fontSize:15,fontWeight:active?'600':'500',
     color:active?'#151515':'#FFFFFF'}}>{value==='photo'?'Meal Scan':'Barcode'}</Text>
   </Pressable>;
  })}
 </View>;
}
