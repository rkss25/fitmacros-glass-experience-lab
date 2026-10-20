import React,{useMemo,useState} from 'react';
import {Animated,Modal,PanResponder,Pressable,ScrollView,Text,View} from 'react-native';
import {Check,GripVertical,Minus,Plus,X,ChevronUp,ChevronDown} from 'lucide-react-native';
import {useDemo,mandatoryGoals} from '../data/demo';
import {nutrientKeys,type NutrientKey,type WidgetMetric} from '../domain/types';
import {widgetLabel} from '../domain/logic';
import {colors} from './tokens';

type Kind='goals'|'insights';
function DragHandle({metric,onDrop}:{metric:WidgetMetric;onDrop:(delta:number)=>void}){
 const [offset]=useState(()=>new Animated.Value(0));
 const [dragging,setDragging]=useState(false);
 const handlers=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dy)>7,
  onPanResponderGrant:()=>setDragging(true),
  onPanResponderMove:(_,g)=>offset.setValue(g.dy),
  onPanResponderRelease:(_,g)=>{setDragging(false);offset.setValue(0);
   const positions=Math.round(g.dy/60);if(positions)onDrop(positions);},
  onPanResponderTerminate:()=>{setDragging(false);offset.setValue(0);},
 }),[offset,onDrop]);
 return <Animated.View {...handlers.panHandlers} style={{width:31,height:44,alignItems:'center',
  justifyContent:'center',zIndex:dragging?10:0,transform:[{translateY:offset}]}}>
  <GripVertical size={20} color={dragging?colors.accent:colors.muted}/>
 </Animated.View>;
}
const options:WidgetMetric[]=[...nutrientKeys,'weight','entries','streak'];
export function WidgetManager({kind,visible,onClose}:{kind:Kind;visible:boolean;onClose:()=>void}){
 return visible?<WidgetManagerContents kind={kind} onClose={onClose}/>:null;
}
function WidgetManagerContents({kind,onClose}:{kind:Kind;onClose:()=>void}){
 const {state,setGoalsWidgets,setInsightsWidgets}=useDemo();
 const [active,setActive]=useState<WidgetMetric[]>(()=>kind==='goals'?[...(state.goalsWidgets??mandatoryGoals)]:state.widgets.map(w=>w.metric));
 const move=(metric:WidgetMetric,offset:number)=>{
  setActive(current=>{const a=current.indexOf(metric),b=a+offset;if(a<0||b<0||b>=current.length)return current;
   const updated=[...current];[updated[a],updated[b]]=[updated[b]!,updated[a]!];return updated;});
 };
 const done=()=>{if(kind==='goals')setGoalsWidgets(active.filter((m):m is NutrientKey=>nutrientKeys.includes(m as NutrientKey)));else setInsightsWidgets(active);onClose();};
 return <Modal visible animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
  <View style={{flex:1,backgroundColor:colors.canvas,paddingTop:22,paddingHorizontal:19}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:17}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Close widget editor" onPress={onClose}
     style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>
     <X size={21} color={colors.ink}/>
    </Pressable>
    <Text style={{fontSize:19,fontWeight:'600',color:colors.ink}}>{kind==='goals'?'Edit Goals':'Edit Insights'}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Done editing widgets" onPress={done}
     style={{minWidth:68,height:44,borderRadius:22,backgroundColor:colors.accent,alignItems:'center',justifyContent:'center'}}>
     <Text style={{color:'#FFFFFF',fontSize:14,fontWeight:'600'}}>Done</Text>
    </Pressable>
   </View>
   <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:60,gap:9}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.ink,marginBottom:5}}>Active widgets</Text>
    {active.map((metric,index)=>{
     const required=kind==='goals'&&mandatoryGoals.includes(metric as NutrientKey);
     return <View key={metric} style={{backgroundColor:'#FFFFFF',borderRadius:18,
      minHeight:60,paddingHorizontal:11,flexDirection:'row',alignItems:'center',gap:9}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Remove '+widgetLabel(metric)}
       disabled={required} onPress={()=>setActive(a=>a.filter(m=>m!==metric))}
       style={{width:35,height:35,borderRadius:18,alignItems:'center',justifyContent:'center',
        backgroundColor:required?'#EAF8EE':'#FBE9E9'}}>
       {required?<Check size={17} color={colors.accent}/>:<Minus size={20} color={colors.danger}/>}
      </Pressable>
      <Text style={{fontSize:15,flex:1,color:colors.ink}}>{widgetLabel(metric)}</Text>
      {required&&<Text style={{fontSize:10,color:colors.muted}}>Required</Text>}
      <View style={{flexDirection:'row',alignItems:'center',gap:2}}>
       <Pressable accessibilityRole="button" accessibilityLabel={'Move '+widgetLabel(metric)+' up'}
        disabled={index===0} onPress={()=>move(metric,-1)}
        style={{width:35,height:44,alignItems:'center',justifyContent:'center',opacity:index===0?.3:1}}>
        <ChevronUp size={19} color={colors.ink}/>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel={'Move '+widgetLabel(metric)+' down'}
        disabled={index===active.length-1} onPress={()=>move(metric,1)}
        style={{width:35,height:44,alignItems:'center',justifyContent:'center',opacity:index===active.length-1?.3:1}}>
        <ChevronDown size={19} color={colors.ink}/>
       </Pressable>
       <DragHandle metric={metric} onDrop={delta=>move(metric,delta)}/>
      </View>
     </View>;
    })}
    <Text style={{fontSize:12,color:colors.muted}}>Use the move controls to reorder. Required goals remain visible.</Text>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.ink,marginTop:17,marginBottom:4}}>Available widgets</Text>
    {options.filter(m=>kind==='insights'||nutrientKeys.includes(m as NutrientKey))
     .filter(m=>!active.includes(m)).map(metric=>
     <Pressable key={metric} accessibilityRole="button" accessibilityLabel={'Add '+widgetLabel(metric)}
      onPress={()=>setActive(a=>[...a,metric])} style={{flexDirection:'row',alignItems:'center',
       minHeight:54,borderRadius:17,paddingHorizontal:12,backgroundColor:'#FFFFFF',gap:12}}>
      <View style={{width:33,height:33,borderRadius:17,backgroundColor:'#E4F7E8',alignItems:'center',justifyContent:'center'}}>
       <Plus size={19} color={colors.accent}/>
      </View>
      <Text style={{fontSize:14,flex:1,color:colors.ink}}>{widgetLabel(metric)}</Text>
     </Pressable>)}
   </ScrollView>
  </View>
 </Modal>;
}
