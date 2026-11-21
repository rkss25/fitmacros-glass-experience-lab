import React,{useCallback,useEffect,useRef,useState} from 'react';
import {AppState,Image,Platform,Pressable,Text,TextInput,View} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {Camera,Flashlight,ImagePlus,RefreshCw} from 'lucide-react-native';
import {colors} from './tokens';
import {pressFeedback} from './interactionMotion';
import {SystemGlassAction} from './SystemGlassAction';
import {chooseFoodPhotoFromLibrary} from './foodPhotoPicker';
import {CameraChrome} from './CameraChrome';

type Mode='photo'|'barcode';
type Props={mode:Mode;onPhoto:(uri:string)=>void;onBarcode:(code:string)=>void;onMessage:(message:string)=>void;
 immersive?:boolean;onClose?:()=>void;onModeChange?:(mode:Mode)=>void;feedback?:string;
 barcode?:string;onBarcodeChange?:(value:string)=>void;onBarcodeLookup?:()=>void;};
export function CameraCapture({mode,onPhoto,onBarcode,onMessage,immersive=false,onClose,onModeChange,
 feedback='',barcode='',onBarcodeChange,onBarcodeLookup}:Props){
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
 const [manualEntryOpen,setManualEntryOpen]=useState(false);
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
  setManualEntryOpen(false);
 }
 const gallery=async()=>{
  if(Platform.OS==='ios'&&galleryPending.current)return;
  if(Platform.OS==='ios')galleryPending.current=true;
  const started=session.current;
  try{
   const uri=await chooseFoodPhotoFromLibrary();
   if(uri&&mounted.current&&session.current===started){
    setImage(uri);onPhoto(uri);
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
 const cameraPreview=<>
{image&&mode==='photo'?<Image source={{uri:image}} resizeMode={immersive?'cover':'contain'} style={{flex:1}}/>:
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
     {mode==='barcode'&&!immersive&&<View pointerEvents="none" style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <View style={{width:'70%',height:120,borderWidth:2,borderColor:'rgba(255,255,255,.9)',borderRadius:16}}/>
     </View>}
    </CameraView>}
 </>;
 if(immersive)return <View testID="camera-immersive-capture" style={{flex:1,backgroundColor:'#08090B'}}>
  <View style={{flex:1,minHeight:0}}>{cameraPreview}</View>
  <CameraChrome mode={mode} torch={torch} captured={!!image} feedback={feedback}
   onClose={onClose??(()=>{})} onModeChange={onModeChange??(()=>{})}
   onTorch={()=>setTorch(v=>!v)} onGallery={()=>void gallery()}
   onFlip={()=>{setReady(false);setScanned(false);setFacing(v=>v==='back'?'front':'back');}}
   onCapture={()=>{if(image){setImage(null);setReady(false);}else void take();}}
   onSystemCamera={()=>void openSystemCamera()}
   onManualBarcode={()=>setManualEntryOpen(true)}/>
  {mode==='barcode'&&manualEntryOpen&&onBarcodeChange&&onBarcodeLookup?
   <View testID="camera-manual-barcode" style={{position:'absolute',bottom:92,left:24,right:24,
    backgroundColor:'rgba(0,0,0,.82)',borderRadius:22,padding:11,flexDirection:'row',gap:8}}>
    <TextInput accessibilityLabel="Barcode number" placeholder="Enter UPC / EAN"
     placeholderTextColor="#B9B9B9" keyboardType="number-pad" value={barcode}
     onChangeText={onBarcodeChange} style={{flex:1,height:44,backgroundColor:'#303033',
      color:'#FFFFFF',paddingHorizontal:12,borderRadius:12}}/>
    <Pressable accessibilityRole="button" accessibilityLabel="Look up barcode"
     onPress={onBarcodeLookup} style={{height:44,paddingHorizontal:10,justifyContent:'center'}}>
     <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Look up</Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Close manual barcode entry"
     onPress={()=>setManualEntryOpen(false)} style={{height:44,justifyContent:'center'}}>
     <Text style={{color:'#FFFFFF'}}>✕</Text>
    </Pressable>
   </View>:null}
  {mode==='barcode'&&scanned&&!manualEntryOpen?
   <Pressable testID="camera-scan-again" accessibilityRole="button" accessibilityLabel="Scan another barcode"
    onPress={()=>setScanned(false)} style={{position:'absolute',bottom:96,alignSelf:'center',
     paddingHorizontal:18,minHeight:40,borderRadius:22,backgroundColor:'rgba(0,0,0,.72)',
     alignItems:'center',justifyContent:'center'}}>
    <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Scan Again</Text>
   </Pressable>:null}
 </View>;
 return <View style={{flex:1,gap:10}}>
  <View style={{flex:1,minHeight:180,borderRadius:23,overflow:'hidden',backgroundColor:'#111A16'}}>
   {cameraPreview}
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:9}}>
   {mode==='photo'?<SystemGlassAction label="Choose gallery photo" size={48} onPress={()=>void gallery()}>
    <ImagePlus size={22} color={colors.ink}/>
   </SystemGlassAction>:<SystemGlassAction label="Toggle barcode flash" size={48} onPress={()=>setTorch(v=>!v)}>
    <Flashlight size={22} color={torch?colors.accent:colors.ink}/>
   </SystemGlassAction>}
   {mode==='photo'?<SystemGlassAction accent size={64} label={image?'Retake photo':'Capture photo'}
    onPress={()=>{if(image){setImage(null);setReady(false);}else void take();}}>
    {image?<RefreshCw size={26} color="#FFFFFF"/>:<Camera size={29} color="#FFFFFF"/>}
   </SystemGlassAction>:<Text style={{fontSize:12,color:colors.muted,flex:1,textAlign:'center'}}>Aim at a UPC or EAN barcode</Text>}
   <SystemGlassAction label="Flip camera" size={48} onPress={()=>{setReady(false);setScanned(false);setFacing(v=>v==='back'?'front':'back');}}>
    <RefreshCw size={21} color={colors.ink}/>
   </SystemGlassAction>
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
