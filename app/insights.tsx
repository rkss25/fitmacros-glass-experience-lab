import React,{useMemo,useState} from 'react';
import {Pressable,ScrollView,Text,TextInput,View,useWindowDimensions} from 'react-native';
import {ArrowDown,ArrowUp,Plus,Search,Trash2,X} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,widgetLabel} from '../src/domain/logic';
import {nutrientKeys,type WidgetMetric} from '../src/domain/types';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {Chip} from '../src/ui/kit';
import {MetricTile} from '../src/ui/MetricTile';
import {lastDays,metricDaily} from '../src/ui/metricMath';
import {colors} from '../src/ui/tokens';
const options:WidgetMetric[]=['streak','weight','entries',...nutrientKeys];
export default function Insights(){
 const {state,addWidget,moveWidget,removeWidget,setWidgetMetric}=useDemo();
 const {width}=useWindowDimensions(),wide=width>=800;
 const [adding,setAdding]=useState(false),[editing,setEditing]=useState<string|null>(null),[editMode,setEditMode]=useState(false),[search,setSearch]=useState('');
 const today=dateKey();
 const days=useMemo(()=>lastDays(today,7),[today]);
 const selectable=useMemo(()=>options.filter(m=>widgetLabel(m).toLowerCase().includes(search.toLowerCase())),[search]);
 return <Shell active="/insights">
  <ScreenHeader title="Insights" actions={['edit']} onEdit={()=>{setEditMode(v=>!v);setEditing(null);}}/>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:12,marginTop:-8}}>
   <Text style={{fontSize:12,color:colors.muted}}>Last 7 days · through today</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Add widget" testID="insight-add"
    onPress={()=>{setAdding(v=>!v);setSearch('');}}
    style={{minHeight:44,paddingHorizontal:10,flexDirection:'row',alignItems:'center',gap:5}}>
    <Plus color={colors.accent} size={19} strokeWidth={2.6}/>
    <Text style={{fontSize:13,fontWeight:'800',color:colors.accent}}>Add widget</Text>
   </Pressable>
  </View>
  {adding&&<View style={{backgroundColor:'#FFFFFF',borderRadius:24,padding:15,marginBottom:12,gap:10}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text style={{fontSize:16,fontWeight:'800',color:colors.ink}}>Add metric</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Close insight picker" onPress={()=>setAdding(false)}
     style={{width:44,height:44,borderRadius:22,backgroundColor:'#F0F2F0',justifyContent:'center',alignItems:'center'}}>
     <X color={colors.ink} size={21}/>
    </Pressable>
   </View>
   <View style={{flexDirection:'row',alignItems:'center',gap:8,backgroundColor:'#F1F3F2',
    paddingHorizontal:12,borderRadius:19}}>
    <Search size={19} color={colors.muted}/>
    <TextInput value={search} onChangeText={setSearch} accessibilityLabel="Search nutrients"
     placeholder="Search nutrients" style={{flex:1,height:48,fontSize:15,color:colors.ink}}/>
   </View>
   <ScrollView nestedScrollEnabled style={{maxHeight:200}} contentContainerStyle={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
    {selectable.map(metric=><Chip key={metric} label={widgetLabel(metric)} selected={false}
     onPress={()=>{addWidget(metric);setAdding(false);}}/>)}
   </ScrollView>
  </View>}
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>
   {state.widgets.map((widget,index)=>{
    const points=days.map(day=>metricDaily(state.entries,widget.metric,day,state.profile.weightKg));
    const known=points.filter(p=>p.known);
    const average=known.length?known.reduce((s,p)=>s+p.value,0)/known.length:null;
    const open=editing===widget.id,short=widgetLabel(widget.metric);
    return <View key={widget.id} style={{width:wide?'31.5%':'47.8%',flexGrow:1,gap:5}}>
     <MetricTile metric={widget.metric} mode="insights" value={average}
      history={widget.metric==='weight'?[]:points} partial={points.some(p=>p.partial)}/>
     <Pressable accessibilityRole="button" accessibilityLabel={'Configure '+short}
      onPress={()=>setEditing(open?null:widget.id)} style={{minHeight:editMode?44:0,display:editMode?'flex':'none',alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontSize:12,fontWeight:'700',color:colors.accent}}>{open?'Close':'Edit'}</Text>
     </Pressable>
     {open&&<View style={{padding:12,backgroundColor:'#FFFFFF',borderRadius:19,gap:11}}>
      <Text style={{fontSize:12,fontWeight:'800',color:colors.ink}}>Metric</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>
       {options.slice(0,8).map(metric=><Chip key={metric} label={widgetLabel(metric)}
        selected={metric===widget.metric} onPress={()=>setWidgetMetric(widget.id,metric)}/>)}
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Move widget up" disabled={index===0}
        onPress={()=>moveWidget(widget.id,-1)} style={{opacity:index===0?.35:1,minHeight:42,flexDirection:'row',alignItems:'center',gap:4}}>
        <ArrowUp size={16} color={colors.ink}/><Text style={{fontSize:11,color:colors.ink}}>Up</Text>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel="Move widget down" disabled={index===state.widgets.length-1}
        onPress={()=>moveWidget(widget.id,1)} style={{opacity:index===state.widgets.length-1?.35:1,minHeight:42,flexDirection:'row',alignItems:'center',gap:4}}>
        <ArrowDown size={16} color={colors.ink}/><Text style={{fontSize:11,color:colors.ink}}>Down</Text>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel="Remove widget" onPress={()=>{removeWidget(widget.id);setEditing(null);}}
        style={{minHeight:42,flexDirection:'row',alignItems:'center',gap:3}}>
        <Trash2 size={16} color={colors.danger}/><Text style={{fontSize:11,color:colors.danger}}>Remove</Text>
       </Pressable>
      </View>
     </View>}
    </View>;
   })}
  </View>
  {!state.widgets.length&&<View style={{backgroundColor:'#FFFFFF',borderRadius:23,padding:20,gap:5}}>
   <Text style={{fontSize:16,fontWeight:'700',color:colors.ink}}>Your insights</Text>
   <Text style={{fontSize:13,color:colors.muted}}>Add a nutrient to see its weekly average.</Text>
  </View>}
 </Shell>;
}
