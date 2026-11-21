import React from 'react';
import {Modal,Platform,Pressable,Text,TextInput,View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {X} from 'lucide-react-native';
import {CameraCapture} from './CameraCapture';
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
 const report=(value:string)=>{
  if(Platform.OS==='ios')setNativeNotice(value);
  onMessage(value);
 };
 React.useEffect(()=>{if(visible&&Platform.OS==='ios')setNativeNotice('');},[visible]);
 // The iOS camera is an immersive CONTENT variant of the SAME canonical
 // native FixedModal. It never presents a competing full-screen UIKit Modal.
 if(Platform.OS==='ios')return <FixedModal visible={visible} title="Camera"
  immersive scrollContent={false} testID="camera-fixed-modal"
  onClose={onClose} onDismissComplete={()=>{cameraRetention.onDismissComplete();onDismiss?.();}}>
  {cameraRetention.value?<CameraCapture mode={mode} immersive onClose={onClose} onModeChange={onModeChange}
   feedback={feedback||nativeNotice} barcode={barcode}
   onBarcodeChange={onBarcodeChange} onBarcodeLookup={onBarcodeLookup}
   onPhoto={uri=>{setNativeNotice('Photo captured. Automatic photo nutrition analysis is not connected in the Lab.');onPhoto(uri);}}
   onBarcode={onBarcode} onMessage={report}/>:null}
 </FixedModal>;
 return <Modal visible={visible} transparent={false} animationType={Platform.OS==='ios'?'none':'slide'}
  presentationStyle="fullScreen" onRequestClose={onClose} onDismiss={onDismiss}
  onShow={Platform.OS==='ios'?()=>setNativeNotice(''):undefined}>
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
    {visible&&<CameraCapture key={Platform.OS==='ios'?'persistent-native-camera':mode} mode={mode}
     onPhoto={uri=>{
      if(Platform.OS==='ios')setNativeNotice('Photo captured. Automatic photo nutrition analysis is not connected in the Lab.');
      onPhoto(uri);
     }} onBarcode={onBarcode} onMessage={report}/>}
   </View>
   {Platform.OS==='ios'&&!!(feedback||nativeNotice)&&<Text accessibilityRole="alert"
    style={{color:colors.ink,fontSize:13,textAlign:'center',paddingVertical:5}}>{feedback||nativeNotice}</Text>}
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
