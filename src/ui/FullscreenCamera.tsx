import React from 'react';
import {Modal,Platform,Pressable,Text,TextInput,View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {X} from 'lucide-react-native';
import {CameraCapture} from './CameraCapture';
import {createCameraDeliveryGate} from './cameraDeliveryGate';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {SystemGlassAction} from './SystemGlassAction';
import {colors,flatSelectionColor,spacing} from './tokens';
type Mode='photo'|'barcode';
/** One camera entry point: native iOS immersive FixedModal, existing legacy full-screen fallback. */
export function FullscreenCamera({visible,mode,onClose,onDismiss,onModeChange,onPhoto,onBarcode,onMessage,feedback='',barcode='',onBarcodeChange,onBarcodeLookup}:{
 visible:boolean;mode:Mode;onClose:()=>void;onDismiss?:()=>void;onModeChange:(mode:Mode)=>void;
 onPhoto:(uri:string)=>void;onBarcode:(code:string)=>void;onMessage:(message:string)=>void;
 feedback?:string;barcode?:string;onBarcodeChange?:(value:string)=>void;onBarcodeLookup?:()=>void;
}){
 const [nativeNotice,setNativeNotice]=React.useState('');
 const cameraRetention=useFixedModalRetention(visible?'camera':null);
 const [deliveryGate]=React.useState(createCameraDeliveryGate);
 const presentation=React.useMemo(()=>visible?Symbol('camera-presentation'):null,[visible]);
 React.useLayoutEffect(()=>{
  deliveryGate.open(presentation);
  return ()=>{deliveryGate.close(presentation);};
 },[deliveryGate,presentation]);
 const closeNative=()=>{
  // Both the chrome X and native sheet gesture close before retention ends.
  if(!deliveryGate.close(presentation))return;
  onClose();
 };
 const relay=<Args extends unknown[],>(callback:(...args:Args)=>void)=>(...args:Args)=>{
  if(deliveryGate.accepts(presentation))callback(...args);
 };
 const report=relay((value:string)=>{
  setNativeNotice(value);
  onMessage(value);
 });
 // The iOS camera is an immersive CONTENT variant of the SAME canonical
 // native FixedModal. It never presents a competing full-screen UIKit Modal.
 if(Platform.OS==='ios')return <FixedModal visible={visible} title="Camera"
  immersive scrollContent={false} testID="camera-fixed-modal"
  onClose={closeNative} onDismissComplete={()=>{setNativeNotice('');cameraRetention.onDismissComplete();onDismiss?.();}}>
  {cameraRetention.value?<CameraCapture mode={mode} immersive onClose={closeNative} onModeChange={relay(onModeChange)}
   feedback={feedback||nativeNotice} barcode={barcode}
   onBarcodeChange={onBarcodeChange?relay(onBarcodeChange):undefined}
   onBarcodeLookup={onBarcodeLookup?relay(onBarcodeLookup):undefined}
   onPhoto={relay((uri:string)=>{setNativeNotice('Photo captured. Automatic photo nutrition analysis is not connected in the Lab.');onPhoto(uri);})}
   onBarcode={relay(onBarcode)} onMessage={report}/>:null}
 </FixedModal>;
 return <Modal visible={visible} transparent={false} animationType="slide"
  presentationStyle="fullScreen" onRequestClose={onClose} onDismiss={onDismiss}>
  <SafeAreaView edges={['top','bottom']} style={{flex:1,backgroundColor:colors.canvas,
   paddingHorizontal:spacing.screen,paddingBottom:spacing.sm}}>
   <View style={{height:59,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text accessibilityRole="header" style={{fontSize:20,fontWeight:'600',color:colors.ink}}>
     {mode==='barcode'?'Scan Barcode':'Photo Log'}
    </Text>
    <SystemGlassAction label="Close camera" onPress={onClose} size={44}>
     <X size={22} color={colors.ink}/>
    </SystemGlassAction>
   </View>
   <View style={{flex:1,minHeight:0}}>
    {visible&&<CameraCapture key={mode} mode={mode}
     onPhoto={onPhoto} onBarcode={onBarcode} onMessage={onMessage}/>}
   </View>
   {mode==='barcode'&&onBarcodeChange&&onBarcodeLookup&&<View style={{flexDirection:'row',gap:8,marginTop:10}}>
    <TextInput accessibilityLabel="Barcode number" placeholder="Enter UPC / EAN"
     value={barcode} onChangeText={onBarcodeChange} keyboardType="number-pad"
     style={{flex:1,minHeight:46,backgroundColor:colors.paper,borderRadius:18,
      paddingHorizontal:14,color:colors.ink}}/>
    <Pressable accessibilityRole="button" accessibilityLabel="Look up barcode" onPress={onBarcodeLookup}
     style={{minHeight:46,paddingHorizontal:14,borderRadius:20,backgroundColor:colors.accent,
      justifyContent:'center'}}>
     <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Look up</Text>
    </Pressable>
   </View>}
   <View style={{flexDirection:'row',gap:8,marginTop:12}}>
    {(['photo','barcode'] as Mode[]).map(value=><Pressable key={value} accessibilityRole="button"
     accessibilityLabel={value==='photo'?'Photo capture':'Barcode scan'}
     accessibilityState={{selected:value===mode}} onPress={()=>onModeChange(value)}
     style={{flex:1,minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:22,
      backgroundColor:value===mode?flatSelectionColor:colors.paper}}>
     <Text style={{color:colors.ink,fontWeight:value===mode?'600':'400'}}>
      {value==='photo'?'Photo':'Barcode'}
     </Text>
    </Pressable>)}
   </View>
  </SafeAreaView>
 </Modal>;
}
