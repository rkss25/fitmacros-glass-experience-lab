import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {Mic,RefreshCw} from 'lucide-react-native';
import {colors,spacing} from './tokens';
import {GlassControl} from './GlassSurface';
import {FloatingModal} from './ModalPresentation';
type Props={visible:boolean;listening:boolean;transcript:string;error:string;
 onRestart:()=>void;onClose:()=>void;onUse:()=>void};
export function VoiceRecorderModal({visible,listening,transcript,error,onRestart,onClose,onUse}:Props){
 return <FloatingModal visible={visible} title="Voice Log" onClose={onClose} maxWidth={420}>
  <View style={{gap:spacing.base}}>
   <GlassControl label="Restart voice recording" onPress={onRestart} style={{width:44,height:44}}>
    <RefreshCw size={20} color={colors.ink}/>
   </GlassControl>
   <View style={{alignItems:'center',gap:11,paddingVertical:12}}>
    <View style={{width:74,height:74,borderRadius:37,backgroundColor:colors.accent,
     justifyContent:'center',alignItems:'center'}}><Mic color="#FFFFFF" size={32}/></View>
    <Text style={{fontSize:14,color:colors.muted}}>{listening?'Listening…':'Microphone stopped'}</Text>
    <Text style={{fontSize:16,color:colors.ink,textAlign:'center',lineHeight:24}}>{transcript||'Tell us what you ate'}</Text>
    {!!error&&<Text accessibilityRole="alert" style={{fontSize:13,color:colors.danger,textAlign:'center'}}>{error}</Text>}
   </View>
   <Pressable accessibilityRole="button" accessibilityLabel="Use voice transcript" disabled={!transcript.trim()}
    onPress={onUse} style={{minHeight:49,borderRadius:24,alignItems:'center',justifyContent:'center',
     backgroundColor:transcript.trim()?colors.accent:'#AFBBB4'}}>
    <Text style={{fontSize:15,color:'#FFFFFF',fontWeight:'600'}}>Use Transcript</Text>
   </Pressable>
  </View>
 </FloatingModal>;
}
