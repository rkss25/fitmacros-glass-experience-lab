import React,{useState} from 'react';
import {Pressable,Text,View,useWindowDimensions} from 'react-native';
import {ArrowDown,ArrowUp,Plus,Trash2} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay,widgetLabel} from '../src/domain/logic';
import type {WidgetMetric} from '../src/domain/types';
import {Chip,Heading,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {colors,macroColors} from '../src/ui/tokens';
const metrics:WidgetMetric[]=['calories','protein','carbohydrates','total_fat','fiber','weight','entries'];
export default function Insights(){
 const {state,addWidget,removeWidget,moveWidget,setWidgetMetric}=useDemo();
 const [adding,setAdding]=useState(false),[editing,setEditing]=useState<string|null>(null);
 const {width}=useWindowDimensions();const wide=width>=800;
 const today=dateKey(),entries=state.entries.filter(e=>e.date===today),target=targetsForDay(state.targets,today);
 function value(metric:WidgetMetric){
  if(metric==='weight')return {text:state.profile.weightKg.toFixed(1),unit:'kg',note:'Current profile weight',progress:null as number|null};
  if(metric==='entries')return {text:String(entries.length),unit:'foods',note:'Foods logged today',progress:null as number|null};
  const data=sumNutrient(entries,metric),unit=metric==='calories'?'kcal':'g',
   t=metric==='fiber'?null:target[metric as 'calories'|'protein'|'carbohydrates'|'total_fat'];
  return {text:String(Math.round(data.value)),unit,note:!entries.length?'No foods logged':
   data.complete?t!==null?'of '+t+' '+unit+' daily target':'All values available':
    data.missing+' food(s) missing this nutrient',
   progress:t!==null?Math.min(100,100*data.value/Math.max(t,1)):null};
 }
 return <Shell active="/insights">
  <View style={{flexDirection:'row',alignItems:'flex-start',justifyContent:'space-between',gap:12}}>
   <View style={{flex:1}}><Heading eyebrow="Your perspective" title="Insights" subtitle="Make this space yours. Add and arrange the metrics that matter."/></View>
   <Pressable accessibilityRole="button" accessibilityLabel="Add widget" testID="insight-add" onPress={()=>setAdding(!adding)}
    style={{backgroundColor:colors.forest,borderRadius:13,minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
    <Plus size={22} color="white"/></Pressable>
  </View>
  {adding&&<Panel style={{marginBottom:17,gap:13}}>
   <Text style={{fontWeight:'700',color:colors.ink,fontSize:15}}>Add a metric</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
    {metrics.map(metric=><Chip key={metric} label={widgetLabel(metric)} selected={false}
     onPress={()=>{addWidget(metric);setAdding(false)}}/>)}
   </View>
  </Panel>}
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:wide?14:12}}>
   {state.widgets.map((widget,index)=>{
    const v=value(widget.metric);
    const c=macroColors[widget.metric as keyof typeof macroColors]||colors.forest;
    return <View key={widget.id} style={{width:wide?'48.9%':'100%'}}>
     <Panel style={{padding:22,marginBottom:2,gap:17}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
       <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
        <View style={{width:7,height:7,borderRadius:6,backgroundColor:c}}/>
        <Text style={{fontSize:14,fontWeight:'700',color:colors.ink}}>{widgetLabel(widget.metric)}</Text>
       </View>
       <Pressable accessibilityRole="button" accessibilityLabel={'Configure '+widgetLabel(widget.metric)}
        onPress={()=>setEditing(editing===widget.id?null:widget.id)} style={{padding:8}}>
        <Text style={{fontSize:13,fontWeight:'700',color:colors.forest}}>Edit</Text></Pressable>
      </View>
      <View style={{flexDirection:'row',alignItems:'baseline',gap:8}}>
       <Text style={{fontSize:34,letterSpacing:-1,fontWeight:'700',color:colors.ink}}>{v.text}</Text>
       <Text style={{fontSize:14,color:colors.muted}}>{v.unit}</Text>
      </View>
      {v.progress!==null&&<View style={{height:6,backgroundColor:colors.line,borderRadius:6,overflow:'hidden'}}>
       <View style={{height:'100%',width:(v.progress+'%') as `${number}%`,backgroundColor:c,borderRadius:6}}/>
      </View>}
      <Text style={{fontSize:12,color:colors.muted}}>{v.note}</Text>
      {editing===widget.id&&<View style={{borderTopWidth:1,borderColor:colors.line,paddingTop:14,gap:12}}>
       <Text style={{fontWeight:'700',fontSize:13,color:colors.ink}}>Display metric</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
        {metrics.map(metric=><Chip key={metric} label={widgetLabel(metric)}
         selected={metric===widget.metric} onPress={()=>setWidgetMetric(widget.id,metric)}/>)}
       </View>
       <View style={{flexDirection:'row',gap:13,flexWrap:'wrap',alignItems:'center'}}>
        <Pressable accessibilityRole="button" accessibilityLabel="Move widget up" disabled={index===0} onPress={()=>moveWidget(widget.id,-1)}
         style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center',opacity:index===0 ? .3 : 1}}>
         <ArrowUp color={colors.ink} size={16}/><Text style={{color:colors.ink,fontSize:13}}>Move up</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Move widget down" disabled={index===state.widgets.length-1}
         onPress={()=>moveWidget(widget.id,1)} style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center',opacity:index===state.widgets.length-1 ? .3 : 1}}>
         <ArrowDown color={colors.ink} size={16}/><Text style={{color:colors.ink,fontSize:13}}>Move down</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Remove widget" onPress={()=>{removeWidget(widget.id);setEditing(null)}}
         style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center'}}>
         <Trash2 size={16} color={colors.danger}/><Text style={{color:colors.danger,fontSize:13}}>Remove</Text></Pressable>
       </View>
      </View>}
     </Panel>
    </View>;
   })}
  </View>
  {state.widgets.length===0&&<Panel style={{gap:9}}>
   <Text style={{fontWeight:'700',color:colors.ink}}>Your space, your metrics.</Text>
   <Text style={{color:colors.muted}}>Add a widget to start tracking what matters.</Text>
  </Panel>}
  <Text style={{color:colors.quiet,fontSize:12,marginTop:23}}>All widgets read the same local food diary and targets. Your layout is saved on this device.</Text>
 </Shell>;
}
