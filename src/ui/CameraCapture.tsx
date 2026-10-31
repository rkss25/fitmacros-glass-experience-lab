import React,{useCallback,useEffect,useRef,useState} from 'react';
import {AppState,Image,Platform,Pressable,Text,View} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {Camera,Flashlight,ImagePlus,RefreshCw} from 'lucide-react-native';
import {colors} from './tokens';
import {pressFeedback} from './interactionMotion';
import {GlassControl} from './GlassSurface';
import {NativeLiquidButton} from './NativeLiquidButton';
import {isGlassEffectAPIAvailable,isLiquidGlassAvailable} from 'expo-glass-effect';

// Only standalone camera actions use complete native Expo glass buttons.
// FixedModal 44pt X/Check retain their separately protected geometry.
const nativeCameraGlass=Platform.OS==='ios'&&isGlassEffectAPIAvailable()&&isLiquidGlassAvailable();
function CameraGlassAction({label,onPress,children,size,accent=false}:{
 label:string;onPress:()=>void;children:React.ReactNode;size:number;accent?:boolean;
}){
 if(nativeCameraGlass)return <NativeLiquidButton label={label} onPress={onPress}
  size={size} accent={accent} suppressLongPress>{children}</NativeLiquidButton>;
 return <GlassControl label={label} onPress={onPress}
  variant={accent?'solidAccent':'floating'} style={{width:size,height:size,borderRadius:size/2}}>{children}</GlassControl>;
}

type Mode='photo'|'barcode';
type Props={mode:Mode;onPhoto:(uri:string)=>void;onBarcode:(code:string)=>void;onMessage:(message:string)=>void};
export function CameraCapture({mode,onPhoto,onBarcode,onMessage}:Props){
 const [permission,requestPermission]=useCameraPermissions();
 const camera=useRef<CameraView>(null);
 const [ready,setReady]=useState(false);
 const [torch,setTorch]=useState(false);
 const [facing,setFacing]=useState<'front'|'back'>('back');
 const [image,setImage]=useState<string|null>(null);
 const [scanned,setScanned]=useState(false);
 const [cameraError,setCameraError]=useState('');
 const [previewGeneration,setPreviewGeneration]=useState(0);
 const [usingSystemCamera,setUsingSystemCamera]=useState(false);
 // Physical iPhone buttons can be tapped again before React commits a busy state.
 // Only the native capture actions need these synchronous invocation guards.
 const capturePending=useRef(false),galleryPending=useRef(false),systemCameraPending=useRef(false);
 const previousAppState=useRef(AppState.currentState);
 const invalidateSession=useCallback(()=>{session.current++;},[]);
 const mounted=useRef(true),session=useRef(0);
 useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;invalidateSession();};},[invalidateSession]);
 // A mode change invalidates every pending capture or picker result from the old mode.
 useEffect(()=>{if(Platform.OS==='ios')invalidateSession();},[mode,invalidateSession]);
 useEffect(()=>{
  if(Platform.OS!=='ios')return;
  const sub=AppState.addEventListener('change',next=>{
   const wasAway=previousAppState.current==='inactive'||previousAppState.current==='background';
   previousAppState.current=next;
   if(wasAway&&next==='active'&&!systemCameraPending.current&&!galleryPending.current){
    invalidateSession();
    setReady(false);setPreviewGeneration(n=>n+1);
   }
  });
  return ()=>sub.remove();
 },[invalidateSession]);
 const retryPreview=()=>{
  invalidateSession();
  setReady(false);setCameraError('');setPreviewGeneration(value=>value+1);
 };
 const openSystemCamera=async()=>{
  if(usingSystemCamera||systemCameraPending.current)return;
  systemCameraPending.current=true;
  const started=session.current;
  try{
   const access=await ImagePicker.requestCameraPermissionsAsync();
   if(!mounted.current||session.current!==started)return;
   if(!access.granted){onMessage('Camera permission is required. Allow access in iOS Settings.');return;}
   setUsingSystemCamera(true);
   const result=await ImagePicker.launchCameraAsync({mediaTypes:['images'],quality:.82});
   if(!result.canceled&&result.assets[0]&&mounted.current&&session.current===started){
    setImage(result.assets[0].uri);
    onPhoto(result.assets[0].uri);
   }
  }catch{if(mounted.current&&session.current===started)
   onMessage('iPhone camera could not open. Try the photo library or retry the live preview.');}
  finally{
   systemCameraPending.current=false;
   if(mounted.current&&session.current===started){setUsingSystemCamera(false);retryPreview();}
  }
 };
 // iOS keeps its CameraView mounted. Guarded render-time mode synchronization avoids
 // a post-render reset effect and clears barcode/photo state before the new mode paints.
 const [lastMode,setLastMode]=useState(mode);
 if(Platform.OS==='ios'&&lastMode!==mode){
  setLastMode(mode);
  setScanned(false);
  setImage(null);
 }
 const gallery=async()=>{
  if(Platform.OS==='ios'&&galleryPending.current)return;
  if(Platform.OS==='ios')galleryPending.current=true;
  const started=session.current;
  try{
   const picked=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.85});
   if(!picked.canceled&&picked.assets[0]&&mounted.current&&session.current===started){
    setImage(picked.assets[0].uri);onPhoto(picked.assets[0].uri);
   }
  }catch{if(mounted.current&&session.current===started)
   onMessage('Unable to open the photo library. Check device permissions.');}
  finally{galleryPending.current=false;}
 };
 const take=async()=>{
  if(Platform.OS==='ios'&&capturePending.current)return;
  if(!ready||!camera.current){onMessage('Camera preview is not ready yet.');return;}
  if(Platform.OS==='ios')capturePending.current=true;
  const started=session.current;
  try{
   const picture=await camera.current.takePictureAsync({quality:.82});
   if(picture?.uri&&mounted.current&&session.current===started){
    setImage(picture.uri);onPhoto(picture.uri);
   }
  }catch{if(mounted.current&&session.current===started)
   onMessage('Camera capture failed. You can choose a photo from your gallery.');}
  finally{capturePending.current=false;}
 };
 return <View style={{flex:1,gap:10}}>
  <View style={{flex:1,minHeight:180,borderRadius:23,overflow:'hidden',backgroundColor:'#111A16'}}>
   {image&&mode==='photo'?<Image source={{uri:image}} resizeMode="contain" style={{flex:1}}/>:
    !permission?<Text style={{color:'#FFFFFF',padding:20}}>Checking camera permissions…</Text>:
    !permission.granted?<View style={{flex:1,justifyContent:'center',alignItems:'center',padding:20,gap:15}}>
     <Text style={{color:'#FFFFFF',textAlign:'center',fontSize:14}}>
      Allow camera access to take food photos and scan barcodes.
     </Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Allow camera" onPress={()=>void requestPermission()}
      style={({pressed})=>[{minHeight:44,backgroundColor:colors.accent,paddingHorizontal:21,borderRadius:22,justifyContent:'center'},pressFeedback(pressed,'control')]}>
      <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Allow Camera</Text>
     </Pressable>
    </View>:Platform.OS==='ios'&&usingSystemCamera?<View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
     <Text style={{color:'#FFFFFF'}}>iPhone Camera is open…</Text>
    </View>:Platform.OS==='ios'&&cameraError?<View style={{flex:1,justifyContent:'center',alignItems:'center',padding:20,gap:12}}>
     <Text accessibilityRole="alert" style={{color:'#FFFFFF',textAlign:'center'}}>Camera preview could not start.</Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Retry camera preview"
      onPress={retryPreview}
      style={{minHeight:44,justifyContent:'center',paddingHorizontal:20,borderRadius:22,backgroundColor:colors.accent}}>
      <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Retry Camera</Text>
     </Pressable>
    </View>:<CameraView key={Platform.OS==='ios'?previewGeneration:undefined} ref={camera} style={{flex:1}} facing={facing} enableTorch={torch}
     onMountError={Platform.OS==='ios'?event=>{setReady(false);setCameraError(event.message);onMessage('Camera: '+event.message);}:undefined}
     onCameraReady={()=>{setReady(true);setCameraError('');}}
     onBarcodeScanned={mode==='barcode'&&!scanned?({data})=>{setScanned(true);onBarcode(data);}:undefined}
     barcodeScannerSettings={{barcodeTypes:['ean13','ean8','upc_a','upc_e']}}>
     {mode==='barcode'&&<View pointerEvents="none" style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <View style={{width:'70%',height:120,borderWidth:2,borderColor:'rgba(255,255,255,.9)',borderRadius:16}}/>
     </View>}
    </CameraView>}
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:9}}>
   {mode==='photo'?<CameraGlassAction label="Choose gallery photo" size={48} onPress={()=>void gallery()}>
    <ImagePlus size={22} color={colors.ink}/>
   </CameraGlassAction>:<CameraGlassAction label="Toggle barcode flash" size={48} onPress={()=>setTorch(v=>!v)}>
    <Flashlight size={22} color={torch?colors.accent:colors.ink}/>
   </CameraGlassAction>}
   {mode==='photo'?<CameraGlassAction accent size={64} label={image?'Retake photo':'Capture photo'}
    onPress={()=>{if(image){setImage(null);setReady(false);}else void take();}}>
    {image?<RefreshCw size={26} color="#FFFFFF"/>:<Camera size={29} color="#FFFFFF"/>}
   </CameraGlassAction>:<Text style={{fontSize:12,color:colors.muted,flex:1,textAlign:'center'}}>Aim at a UPC or EAN barcode</Text>}
   <CameraGlassAction label="Flip camera" size={48} onPress={()=>{setReady(false);setScanned(false);setFacing(v=>v==='back'?'front':'back');}}>
    <RefreshCw size={21} color={colors.ink}/>
   </CameraGlassAction>
  </View>
  {Platform.OS==='ios'&&<View style={{flexDirection:'row',gap:12,justifyContent:'center',alignItems:'center'}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Restart camera preview"
    onPress={retryPreview} style={{minHeight:44,justifyContent:'center',paddingHorizontal:8}}>
    <Text style={{fontSize:13,color:colors.ink}}>Restart Preview</Text>
   </Pressable>
   {mode==='photo'&&<Pressable accessibilityRole="button" accessibilityLabel="Use iPhone system camera"
    onPress={()=>void openSystemCamera()} disabled={usingSystemCamera}
    style={{minHeight:44,justifyContent:'center',paddingHorizontal:10}}>
    <Text style={{fontSize:13,fontWeight:'600',color:colors.accent}}>Use iPhone Camera</Text>
   </Pressable>}
  </View>}
  {mode==='barcode'&&scanned&&<Pressable accessibilityRole="button" onPress={()=>setScanned(false)}
   style={({pressed})=>[{minHeight:44,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'control')]}>
   <Text style={{color:colors.accent,fontWeight:'600'}}>Scan another barcode</Text>
  </Pressable>}
 </View>;
}
