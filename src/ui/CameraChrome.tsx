import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {Camera,Images,RefreshCw,ScanBarcode,X,Zap,ZapOff} from 'lucide-react-native';
import {GlassSurface} from './GlassSurface';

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
 return <View pointerEvents="box-none" testID="camera-immersive-chrome"
  style={{position:'absolute',left:0,right:0,top:0,bottom:0}}>
  {/* The iOS sheet's native corners clip the preview; this chrome does not
      create a second card, fake edge, header sheet or backdrop. */}
  <View pointerEvents="box-none" style={{position:'absolute',top:12,left:14,right:14,
   flexDirection:'row',alignItems:'center',justifyContent:'space-between',height:48}}>
   <GlassSurface colorSchemeOverride="light" variant="floating" interactive radius={23}
    style={{width:46,height:46,borderRadius:23,overflow:'hidden'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Close camera"
     onPress={onClose} style={{flex:1,alignItems:'center',justifyContent:'center'}}>
     <X size={24} strokeWidth={2.1} color="#151515"/>
    </Pressable>
   </GlassSurface>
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
   <Pressable testID="camera-meal-shutter" accessibilityRole="button"
    accessibilityLabel={captured?'Retake photo':'Capture meal photo'}
    accessibilityHint="Touch and hold to use the iPhone system camera"
    onPress={onCapture} onLongPress={onSystemCamera}
    style={{position:'absolute',bottom:122,alignSelf:'center',
     width:80,height:80,borderRadius:40,borderWidth:3,
     borderColor:'rgba(255,255,255,.85)',
     backgroundColor:'rgba(220,219,214,.35)',alignItems:'center',justifyContent:'center'}}>
    {captured?<RefreshCw size={32} color="#FFFFFF"/>:
     <View style={{width:66,height:66,borderRadius:33,backgroundColor:'#FFFFFF'}}/>}
   </Pressable>:
   <View testID="camera-barcode-guide" pointerEvents="none"
    style={{position:'absolute',width:'76%',height:'26%',top:'35%',alignSelf:'center',
     borderRadius:26,backgroundColor:'rgba(255,255,255,.26)'}}/>}
  <GlassSurface colorSchemeOverride="dark" variant="floating" radius={30}
   testID="camera-mode-selector" style={{position:'absolute',bottom:30,alignSelf:'center',
    width:'70%',minWidth:250,maxWidth:360,height:50,borderRadius:30,padding:3,
    flexDirection:'row'}}>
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
  </GlassSurface>
 </View>;
}
