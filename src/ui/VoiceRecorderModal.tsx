import React from 'react';
import {Text,View} from 'react-native';
import {Mic,RefreshCw,X} from 'lucide-react-native';
import {colors,spacing,typography} from './tokens';
import {GlassControl,GlassSurface} from './GlassSurface';
import {FloatingModal} from './ModalPresentation';
type Props={visible:boolean;listening:boolean;transcript:string;error:string;
 onRestart:()=>void;onClose:()=>void;onUse:()=>void;onShown?:()=>void;onDismissComplete?:()=>void};
export function VoiceRecorderModal({visible,listening,transcript,error,onRestart,onClose,onUse,onShown,onDismissComplete}:Props){
 return <FloatingModal visible={visible} onClose={onClose} onShow={onShown} onDismissComplete={onDismissComplete} maxWidth={420}>
  <View style={{gap:spacing.base}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <GlassControl label="Close voice recording" onPress={onClose} style={{width:44,height:44}}>
     <X size={20} color={colors.ink}/>
    </GlassControl>
    <Text accessibilityRole="header" style={{fontSize:typography.section,fontWeight:'600',color:colors.ink}}>Voice Log</Text>
    <GlassControl label="Retry voice recording" onPress={onRestart} style={{width:44,height:44}}>
     <RefreshCw size={20} color={colors.ink}/>
    </GlassControl>
   </View>
   <View style={{alignItems:'center',gap:11,paddingVertical:spacing.md}}>
    <GlassSurface variant="solidAccent" radius={37} interactive={false}
     style={{width:74,height:74,borderRadius:37,alignItems:'center',justifyContent:'center'}}>
     <Mic color="#FFFFFF" size={32}/>
    </GlassSurface>
    <Text style={{fontSize:typography.secondary,color:colors.muted}}>{listening?'Listening…':'Microphone stopped'}</Text>
    <Text style={{fontSize:typography.body,color:colors.ink,textAlign:'center',lineHeight:24}}>{transcript||'Tell us what you ate'}</Text>
    {!!error&&<Text accessibilityRole="alert" style={{fontSize:typography.secondary,color:colors.danger,textAlign:'center'}}>{error}</Text>}
   </View>
   <GlassControl label="Continue" variant="solidAccent" disabled={!transcript.trim()}
    onPress={onUse} style={{width:'100%',height:51,borderRadius:25}}>
    <Text style={{fontSize:typography.body,color:'#FFFFFF',fontWeight:'600'}}>Continue</Text>
   </GlassControl>
  </View>
 </FloatingModal>;
}
