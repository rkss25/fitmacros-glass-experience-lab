import React from 'react';
import {ScrollView,Text,View} from 'react-native';
import {Mic,RefreshCw,X} from 'lucide-react-native';
import {colors,spacing} from './tokens';
import {GlassControl,GlassSurface} from './GlassSurface';
import {SystemGlassAction} from './SystemGlassAction';
import {FloatingModal} from './ModalPresentation';
/** One deliberately stable bottom-task size; content scrolls instead of growing the sheet. */
export const voiceSheetHeight=352;
type Props={visible:boolean;listening:boolean;transcript:string;error:string;
 onRestart:()=>void;onClose:()=>void;onUse:()=>void;onShown?:()=>void;onDismissComplete?:()=>void};
export function VoiceRecorderModal({visible,listening,transcript,error,onRestart,onClose,onUse,onShown,onDismissComplete}:Props){
 return <FloatingModal variant="bottomTask" fixedHeight={voiceSheetHeight} testID="voice-bottom-sheet"
  visible={visible} onClose={onClose} onShow={onShown} onDismissComplete={onDismissComplete} maxWidth={420}>
  <View style={{flex:1,gap:spacing.base}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <SystemGlassAction label="Close voice recording" onPress={onClose} size={44}>
     <X size={20} color={colors.ink}/>
    </SystemGlassAction>
    <Text accessibilityRole="header" style={{fontSize:18,fontWeight:'600',color:colors.ink}}>Voice Log</Text>
    <SystemGlassAction label="Retry voice recording" onPress={onRestart} size={44}>
     <RefreshCw size={20} color={colors.ink}/>
    </SystemGlassAction>
   </View>
   <View style={{flex:1,alignItems:'center',justifyContent:'center',gap:11,paddingVertical:spacing.xs}}>
    <GlassSurface variant="solidAccent" radius={37} interactive={false}
     style={{width:74,height:74,borderRadius:37,alignItems:'center',justifyContent:'center'}}>
     <Mic color="#FFFFFF" size={32}/>
    </GlassSurface>
    <Text style={{fontSize:14,color:colors.muted}}>{listening?'Listening…':'Microphone stopped'}</Text>
    <ScrollView style={{maxHeight:72,flexGrow:0,alignSelf:'stretch'}}
     contentContainerStyle={{alignItems:'center',paddingHorizontal:spacing.sm}}
     showsVerticalScrollIndicator={false} nestedScrollEnabled>
     <Text style={{fontSize:16,color:colors.ink,textAlign:'center',lineHeight:24}}>{transcript||'Tell us what you ate'}</Text>
     {!!error&&<Text accessibilityRole="alert" style={{fontSize:13,color:colors.danger,textAlign:'center'}}>{error}</Text>}
    </ScrollView>
   </View>
   <GlassControl label="Continue" variant="solidAccent" disabled={!transcript.trim()}
    onPress={onUse} style={{width:'100%',height:51,borderRadius:25}}>
    <Text style={{fontSize:15,color:'#FFFFFF',fontWeight:'600'}}>Continue</Text>
   </GlassControl>
  </View>
 </FloatingModal>;
}
