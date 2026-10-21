import React,{useMemo,useState} from 'react';
import {Animated,Modal,PanResponder,Pressable,Text,View} from 'react-native';
import {Mic,RefreshCw,X} from 'lucide-react-native';
import {colors,spacing,radii} from './tokens';
type Props={visible:boolean;listening:boolean;transcript:string;error:string;
 onRestart:()=>void;onClose:()=>void;onUse:()=>void};
export function VoiceRecorderModal({visible,listening,transcript,error,onRestart,onClose,onUse}:Props){
 const [drag]=useState(()=>new Animated.Value(0));
 const swipe=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>g.dy>12&&Math.abs(g.dy)>Math.abs(g.dx),
  onPanResponderMove:(_,g)=>drag.setValue(Math.max(0,g.dy)),
  onPanResponderRelease:(_,g)=>{
   if(g.dy>95||g.vy>1.1){onClose();drag.setValue(0);}
   else Animated.spring(drag,{toValue:0,useNativeDriver:true}).start();
  },
  onPanResponderTerminate:()=>Animated.spring(drag,{toValue:0,useNativeDriver:true}).start()
 }),[drag,onClose]);
 return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
  <View style={{flex:1,justifyContent:'center',alignItems:'center',padding:22,backgroundColor:'rgba(15,23,19,.36)'}}>
   <Animated.View {...swipe.panHandlers} style={{width:'100%',maxWidth:420,borderRadius:radii.sheet,padding:spacing.lg,gap:spacing.base,backgroundColor:colors.canvas,transform:[{translateY:drag}]}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Restart voice recording" onPress={onRestart}
      style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',justifyContent:'center',alignItems:'center'}}>
      <RefreshCw size={20} color={colors.ink}/>
     </Pressable>
     <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Voice Log</Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Close voice recording" onPress={onClose}
      style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',justifyContent:'center',alignItems:'center'}}>
      <X size={20} color={colors.ink}/>
     </Pressable>
    </View>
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
   </Animated.View>
  </View>
 </Modal>;
}
