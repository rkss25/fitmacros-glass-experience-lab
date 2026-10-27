import React,{useRef,useState} from 'react';
import {Image,Platform,Pressable,Text,View} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {Camera,Flashlight,ImagePlus,RefreshCw} from 'lucide-react-native';
import {colors} from './tokens';
import {pressFeedback} from './interactionMotion';
import {GlassControl} from './GlassSurface';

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
 // iOS keeps its CameraView mounted. Guarded render-time mode synchronization avoids
 // a post-render reset effect and clears barcode/photo state before the new mode paints.
 const [lastMode,setLastMode]=useState(mode);
 if(Platform.OS==='ios'&&lastMode!==mode){
  setLastMode(mode);
  setScanned(false);
  setImage(null);
 }
 const gallery=async()=>{
  try{
   const picked=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.85});
   if(!picked.canceled&&picked.assets[0]){
    setImage(picked.assets[0].uri);onPhoto(picked.assets[0].uri);
   }
  }catch{onMessage('Unable to open the photo library. Check device permissions.');}
 };
 const take=async()=>{
  if(!ready||!camera.current){onMessage('Camera preview is not ready yet.');return;}
  try{
   const picture=await camera.current.takePictureAsync({quality:.82});
   if(picture?.uri){setImage(picture.uri);onPhoto(picture.uri);}
  }catch{onMessage('Camera capture failed. You can choose a photo from your gallery.');}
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
    </View>:Platform.OS==='ios'&&cameraError?<View style={{flex:1,justifyContent:'center',alignItems:'center',padding:20,gap:12}}>
     <Text accessibilityRole="alert" style={{color:'#FFFFFF',textAlign:'center'}}>Camera preview could not start.</Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Retry camera preview"
      onPress={()=>{setCameraError('');setReady(false);}}
      style={{minHeight:44,justifyContent:'center',paddingHorizontal:20,borderRadius:22,backgroundColor:colors.accent}}>
      <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Retry Camera</Text>
     </Pressable>
    </View>:<CameraView ref={camera} style={{flex:1}} facing={facing} enableTorch={torch}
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
   {mode==='photo'?<GlassControl label="Choose gallery photo" onPress={()=>void gallery()}
    style={{width:48,height:48,borderRadius:24}}>
    <ImagePlus size={22} color={colors.ink}/>
   </GlassControl>:<GlassControl label="Toggle barcode flash" onPress={()=>setTorch(v=>!v)}
    style={{width:48,height:48,borderRadius:24}}>
    <Flashlight size={22} color={torch?colors.accent:colors.ink}/>
   </GlassControl>}
   {mode==='photo'?<GlassControl variant="solidAccent" label={image?'Retake photo':'Capture photo'}
    onPress={()=>{if(image){setImage(null);setReady(false);}else void take();}}
    style={{width:64,height:64,borderRadius:32}}>
    {image?<RefreshCw size={26} color="#FFFFFF"/>:<Camera size={29} color="#FFFFFF"/>}
   </GlassControl>:<Text style={{fontSize:12,color:colors.muted,flex:1,textAlign:'center'}}>Aim at a UPC or EAN barcode</Text>}
   <GlassControl label="Flip camera" onPress={()=>{setReady(false);setScanned(false);setFacing(v=>v==='back'?'front':'back');}}
    style={{width:48,height:48,borderRadius:24}}>
    <RefreshCw size={21} color={colors.ink}/>
   </GlassControl>
  </View>
  {mode==='barcode'&&scanned&&<Pressable accessibilityRole="button" onPress={()=>setScanned(false)}
   style={({pressed})=>[{minHeight:44,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'control')]}>
   <Text style={{color:colors.accent,fontWeight:'600'}}>Scan another barcode</Text>
  </Pressable>}
 </View>;
}
