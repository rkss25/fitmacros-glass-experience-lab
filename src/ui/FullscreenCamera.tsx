import React from 'react';
import {Modal,Platform,Pressable,Text,TextInput,View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {X} from 'lucide-react-native';
import {CameraCapture} from './CameraCapture';
import {GlassControl} from './GlassSurface';
import {colors,spacing,typography} from './tokens';
type Mode='photo'|'barcode';
/** Fullscreen media capture is not a configurable sheet or short-interaction popup. */
export function FullscreenCamera({visible,mode,onClose,onDismiss,onModeChange,onPhoto,onBarcode,onMessage,feedback='',barcode='',onBarcodeChange,onBarcodeLookup}:{
 visible:boolean;mode:Mode;onClose:()=>void;onDismiss?:()=>void;onModeChange:(mode:Mode)=>void;
 onPhoto:(uri:string)=>void;onBarcode:(code:string)=>void;onMessage:(message:string)=>void;
 feedback?:string;barcode?:string;onBarcodeChange?:(value:string)=>void;onBarcodeLookup?:()=>void;
}){
 const [nativeNotice,setNativeNotice]=React.useState('');
 const report=(value:string)=>{
  if(Platform.OS==='ios')setNativeNotice(value);
  onMessage(value);
 };
 return <Modal visible={visible} transparent={false} animationType={Platform.OS==='ios'?'none':'slide'}
  presentationStyle="fullScreen" onRequestClose={onClose} onDismiss={onDismiss}
  onShow={Platform.OS==='ios'?()=>setNativeNotice(''):undefined}>
  <SafeAreaView edges={['top','bottom']} style={{flex:1,backgroundColor:colors.canvas,
   paddingHorizontal:spacing.screen,paddingBottom:spacing.sm}}>
   <View style={{height:59,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text accessibilityRole="header" style={{fontSize:typography.section,fontWeight:'600',color:colors.ink}}>
     {mode==='barcode'?'Scan Barcode':'Photo Log'}
    </Text>
    <GlassControl label="Close camera" onPress={onClose} style={{width:44,height:44}}>
     <X size={22} color={colors.ink}/>
    </GlassControl>
   </View>
   <View style={{flex:1,minHeight:0}}>
    {visible&&<CameraCapture key={Platform.OS==='ios'?'persistent-native-camera':mode} mode={mode}
     onPhoto={uri=>{
      if(Platform.OS==='ios')setNativeNotice('Photo captured. Automatic photo nutrition analysis is not connected in the Lab.');
      onPhoto(uri);
     }} onBarcode={onBarcode} onMessage={report}/>}
   </View>
   {Platform.OS==='ios'&&!!(feedback||nativeNotice)&&<Text accessibilityRole="alert"
    style={{color:colors.ink,fontSize:typography.secondary,textAlign:'center',paddingVertical:5}}>{feedback||nativeNotice}</Text>}
   {mode==='barcode'&&onBarcodeChange&&onBarcodeLookup&&<View style={{flexDirection:'row',gap:spacing.sm,marginTop:10}}>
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
   <View style={{flexDirection:'row',gap:spacing.sm,marginTop:spacing.md}}>
    {(['photo','barcode'] as Mode[]).map(value=><Pressable key={value} accessibilityRole="button"
     accessibilityLabel={value==='photo'?'Photo capture':'Barcode scan'}
     accessibilityState={{selected:value===mode}} onPress={()=>onModeChange(value)}
     style={{flex:1,minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:22,
      backgroundColor:value===mode?'#DDF3E5':colors.paper}}>
     <Text style={{color:colors.ink,fontWeight:value===mode?'600':'400'}}>
      {value==='photo'?'Photo':'Barcode'}
     </Text>
    </Pressable>)}
   </View>
  </SafeAreaView>
 </Modal>;
}
