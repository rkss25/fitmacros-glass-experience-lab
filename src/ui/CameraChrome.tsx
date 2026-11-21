import React,{useState} from 'react';
import {Pressable,Text,View,type LayoutChangeEvent} from 'react-native';
import Svg,{Path} from 'react-native-svg';
import {Images,RefreshCw,X,Zap,ZapOff} from 'lucide-react-native';
import {GlassControl,GlassSurface} from './GlassSurface';
import {CameraModeSelector} from './CameraModeSelector';
import {barcodeOutsideDimPath} from './barcodeScanMaskGeometry';

export type CameraMode='photo'|'barcode';

type Props={
 mode:CameraMode;
 torch:boolean;
 captured:boolean;
 feedback?:string;
 onClose:()=>void;
 onModeChange:(mode:CameraMode)=>void;
 onTorch:()=>void;
 onGallery:()=>void;
 onFlip:()=>void;
 onCapture:()=>void;
 onSystemCamera:()=>void;
 onManualBarcode:()=>void;
};

/**
 * Camera-only chrome for the canonical immersive FixedModal.
 * All controls are layered ON the existing live preview, never in a second
 * fixed toolbar. The native sheet owns the outer shape and presentation.
 * No simulated AI credits, usage counters or barcode results.
 */
export function CameraChrome({mode,torch,captured,feedback,onClose,onModeChange,
 onTorch,onGallery,onFlip,onCapture,onSystemCamera,onManualBarcode}:Props){
 const photo=mode==='photo';
 const [viewport,setViewport]=useState({width:0,height:0});
 const onViewportLayout=(event:LayoutChangeEvent)=>{
  const {width,height}=event.nativeEvent.layout;
  setViewport(previous=>previous.width===width&&previous.height===height?previous:{width,height});
 };
 return <View pointerEvents="box-none" testID="camera-immersive-chrome"
  onLayout={onViewportLayout}
  style={{position:'absolute',left:0,right:0,top:0,bottom:0}}>
  {/* Noninteractive inverse mask behind the existing header and glass tabs. */}
  {!photo&&viewport.width>0&&viewport.height>0?
   <Svg testID="camera-barcode-guide" pointerEvents="none"
    width={viewport.width} height={viewport.height}
    style={{position:'absolute',left:0,top:0}}>
    <Path d={barcodeOutsideDimPath(viewport.width,viewport.height)}
     fill="#000000" fillOpacity={0.55} fillRule="evenodd"/>
   </Svg>:null}
  {/* The iOS sheet's native corners clip the preview; this chrome does not
      create a second card, fake edge, header sheet or backdrop. */}
  <View pointerEvents="box-none" style={{position:'absolute',top:12,left:14,right:14,
   flexDirection:'row',alignItems:'center',justifyContent:'space-between',height:48}}>
   <GlassControl label="Close camera" onPress={onClose} colorSchemeOverride="light"
    style={{width:46,height:46,borderRadius:23}}>
    <X size={24} strokeWidth={2.1} color="#151515"/>
   </GlassControl>
   <Text accessibilityRole="header" numberOfLines={1}
    style={{position:'absolute',left:60,right:60,textAlign:'center',color:'#FFFFFF',
     fontWeight:'600',fontSize:16,textShadowColor:'rgba(0,0,0,.4)',
     textShadowRadius:4,textShadowOffset:{width:0,height:1}}}>
    {photo?'Snap Your Meal':'Searching for Barcode...'}
   </Text>
   <GlassSurface colorSchemeOverride="light" variant="floating" interactive
    radius={23} style={{height:46,width:photo?100:46,borderRadius:23,overflow:'hidden'}}>
    <View style={{flex:1,flexDirection:'row',alignItems:'center'}}>
     <Pressable accessibilityRole="button" accessibilityLabel={torch?'Turn flash off':'Turn flash on'}
      onPress={onTorch} style={{width:46,height:46,alignItems:'center',justifyContent:'center'}}>
      {torch?<Zap size={23} color="#151515"/>:<ZapOff size={23} color="#151515"/>}
     </Pressable>
     {photo?<Pressable accessibilityRole="button" accessibilityLabel="Choose photo from gallery"
      accessibilityHint="Touch and hold to switch cameras" onPress={onGallery}
      onLongPress={onFlip} style={{width:50,height:46,alignItems:'center',justifyContent:'center'}}>
      <Images size={24} color="#151515"/>
     </Pressable>:null}
    </View>
   </GlassSurface>
  </View>
  {feedback?<View pointerEvents="none" accessibilityRole="alert"
   style={{position:'absolute',top:94,alignSelf:'center',maxWidth:'86%',
    backgroundColor:'rgba(0,0,0,.65)',paddingVertical:7,paddingHorizontal:14,borderRadius:24}}>
   <Text style={{fontSize:12,color:'#FFFFFF',textAlign:'center'}}>{feedback}</Text>
  </View>:null}
  {photo?
   <View style={{position:'absolute',bottom:122,alignSelf:'center'}}>
    <GlassControl testID="camera-meal-shutter" colorSchemeOverride="light"
     label={captured?'Retake photo':'Capture meal photo'}
     accessibilityHint="Touch and hold to use the iPhone system camera"
     onPress={onCapture} onLongPress={onSystemCamera}
     style={{width:80,height:80,borderRadius:40}}>
     {captured?<RefreshCw size={32} color="#FFFFFF"/>:
      <View style={{width:66,height:66,borderRadius:33,backgroundColor:'#FFFFFF'}}/>}
    </GlassControl>
   </View>:null}
  <GlassSurface colorSchemeOverride="dark" variant="floating" radius={30}
   testID="camera-mode-selector" style={{position:'absolute',bottom:30,alignSelf:'center',
    width:'70%',minWidth:250,maxWidth:360,height:50,borderRadius:30,padding:3,
    flexDirection:'row'}}>
   <CameraModeSelector mode={mode} onModeChange={onModeChange}
    onManualBarcode={onManualBarcode}/>
  </GlassSurface>
 </View>;
}
