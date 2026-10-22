import React,{useRef,useState} from 'react';
import {Image,Pressable,Text,View} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {Camera,Flashlight,ImagePlus,RefreshCw} from 'lucide-react-native';
import {colors} from './tokens';
import {pressFeedback} from './interactionMotion';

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
    </View>:<CameraView ref={camera} style={{flex:1}} facing={facing} enableTorch={torch}
     onCameraReady={()=>setReady(true)}
     onBarcodeScanned={mode==='barcode'&&!scanned?({data})=>{setScanned(true);onBarcode(data);}:undefined}
     barcodeScannerSettings={{barcodeTypes:['ean13','ean8','upc_a','upc_e']}}>
     {mode==='barcode'&&<View pointerEvents="none" style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <View style={{width:'70%',height:120,borderWidth:2,borderColor:'rgba(255,255,255,.9)',borderRadius:16}}/>
     </View>}
    </CameraView>}
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:9}}>
   {mode==='photo'?<Pressable accessibilityRole="button" accessibilityLabel="Choose gallery photo" onPress={()=>void gallery()}
    style={({pressed})=>[{width:48,height:48,backgroundColor:'#FFFFFF',borderRadius:24,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
    <ImagePlus size={22} color={colors.ink}/>
   </Pressable>:<Pressable accessibilityRole="button" accessibilityLabel="Toggle barcode flash" onPress={()=>setTorch(v=>!v)}
    style={({pressed})=>[{width:48,height:48,backgroundColor:'#FFFFFF',borderRadius:24,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
    <Flashlight size={22} color={torch?colors.accent:colors.ink}/>
   </Pressable>}
   {mode==='photo'?<Pressable accessibilityRole="button" accessibilityLabel={image?'Retake photo':'Capture photo'}
    onPress={()=>{if(image){setImage(null);setReady(false);}else void take();}}
    style={({pressed})=>[{width:64,height:64,backgroundColor:colors.accent,borderRadius:32,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'control')]}>
    {image?<RefreshCw size={26} color="#FFFFFF"/>:<Camera size={29} color="#FFFFFF"/>}
   </Pressable>:<Text style={{fontSize:12,color:colors.muted,flex:1,textAlign:'center'}}>Aim at a UPC or EAN barcode</Text>}
   <Pressable accessibilityRole="button" accessibilityLabel="Flip camera" onPress={()=>{setReady(false);setScanned(false);setFacing(v=>v==='back'?'front':'back');}}
    style={({pressed})=>[{width:48,height:48,backgroundColor:'#FFFFFF',borderRadius:24,justifyContent:'center',alignItems:'center'},pressFeedback(pressed,'icon')]}>
    <RefreshCw size={21} color={colors.ink}/>
   </Pressable>
  </View>
  {mode==='barcode'&&scanned&&<Pressable accessibilityRole="button" onPress={()=>setScanned(false)}
   style={({pressed})=>[{minHeight:44,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'control')]}>
   <Text style={{color:colors.accent,fontWeight:'600'}}>Scan another barcode</Text>
  </Pressable>}
 </View>;
}
