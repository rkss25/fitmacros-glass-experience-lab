import React from 'react';
import {Host,Label,Picker} from '@expo/ui/swift-ui';
import {onLongPressGesture,pickerStyle,tag} from '@expo/ui/swift-ui/modifiers';
import type {CameraMode} from './CameraChrome';

/**
 * Camera-specific labels + native iOS segmented selection.
 * SwiftUI owns the selected-thumb movement, press feedback and Reduce Motion;
 * do not introduce another JS opacity, spring or sliding glass highlight.
 * The existing 50pt GlassSurface track owns size/material outside this Host.
 */
export function CameraModeSelector({mode,onModeChange,onManualBarcode}:{
 mode:CameraMode;onModeChange:(next:CameraMode)=>void;onManualBarcode:()=>void;
}){
 return <Host colorScheme="light" style={{width:'100%',height:44}}>
  <Picker label="Camera mode" selection={mode}
   onSelectionChange={next=>{
    if((next==='barcode'||next==='photo')&&next!==mode)onModeChange(next);
   }}
   modifiers={[pickerStyle('segmented'),
    onLongPressGesture(()=>{if(mode==='barcode')onManualBarcode();})]}>
   <Label title="Barcode" systemImage="barcode.viewfinder"
    modifiers={[tag('barcode')]}/>
   <Label title="Meal Scan" systemImage="camera.fill"
    modifiers={[tag('photo')]}/>
  </Picker>
 </Host>;
}
