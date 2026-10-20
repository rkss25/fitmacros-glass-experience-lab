import React,{useMemo,useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Pressable,Text,View} from 'react-native';
import {ArrowLeft} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,widgetLabel} from '../src/domain/logic';
import {nutrientKeys,type WidgetMetric} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {dailyGoal,displayNumber,lastDays,metricDaily,metricUnit,shiftDate} from '../src/ui/metricMath';
import {NutrientIcon,visibleNutrients,type VisibleNutrient} from '../src/ui/NutrientIcons';
import {colors,macroColors} from '../src/ui/tokens';

type Horizon='Weekly'|'Monthly'|'Yearly';
const validMetrics:Set<string>=new Set(['weight','entries','streak',...nutrientKeys]);
function range(anchor:string,horizon:Horizon){
 if(horizon==='Weekly')return lastDays(anchor,7).map(date=>({date,label:new Date(date+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'})}));
 if(horizon==='Monthly')return lastDays(anchor,30).map(date=>({date,label:new Date(date+'T12:00:00').getDate().toString()}));
 return Array.from({length:12},(_,i)=>{
  const d=new Date(anchor+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+i-11);
  const dateKeyMonth=dateKey(d);
  return {date:dateKeyMonth,label:d.toLocaleDateString(undefined,{month:'short'})};
 });
}
export default function MetricDetail(){
 const router=useRouter(),{state}=useDemo();
 const {metric,day}=useLocalSearchParams<{metric?:WidgetMetric;day?:string}>();
 const metricKey:WidgetMetric=metric&&validMetrics.has(metric)?metric:'calories';
 const today=dateKey(),anchor=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&day<=today?day:today;
 const [horizon,setHorizon]=useState<Horizon>('Weekly');
 const points=useMemo(()=>{
  const periods=range(anchor,horizon);
  return periods.map(({date,label})=>{
   if(horizon!=='Yearly')return {...metricDaily(state.entries,metricKey,date,state.profile.weightKg),date,label};
   const month=date.slice(0,7);
   const until=month===anchor.slice(0,7)?anchor:shiftDate(shiftDate(date,32).slice(0,7)+'-01',-1);
   const days=lastDays(until,Number(until.slice(8)));
   const daily=days.filter(d=>d.startsWith(month)).map(d=>metricDaily(state.entries,metricKey,d,state.profile.weightKg));
   const known=daily.filter(p=>p.known);
   return {value:known.length?known.reduce((s,p)=>s+p.value,0)/known.length:0,
    known:known.length>0,partial:daily.some(p=>p.partial),date,label};
  });
 },[anchor,horizon,metricKey,state.entries,state.profile.weightKg]);
 const relevant=points.filter(p=>p.known);
 const average=relevant.length?relevant.reduce((s,p)=>s+p.value,0)/relevant.length:null;
 const target=dailyGoal(state.targets,metricKey,anchor);
 const color=macroColors[metricKey as keyof typeof macroColors]??colors.accent;
 const max=Math.max(...points.map(p=>p.value),target??0,1);
 const longName=widgetLabel(metricKey);
 const canTrend=metricKey!=='weight';
 return <Shell active="/metric">
  <View style={{flexDirection:'row',alignItems:'center',gap:11,marginBottom:18}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Back to previous screen" onPress={()=>router.back()}
    style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>
    <ArrowLeft size={22} color={colors.ink}/>
   </Pressable>
   <Text style={{fontSize:23,fontWeight:'800',color:colors.ink}}>{longName}</Text>
  </View>
  <View style={{flexDirection:'row',gap:8,marginBottom:15}}>
   {(['Weekly','Monthly','Yearly'] as Horizon[]).map(name=><Pressable key={name}
    accessibilityRole="button" accessibilityLabel={name+' view'} accessibilityState={{selected:horizon===name}}
    onPress={()=>setHorizon(name)} style={{flex:1,minHeight:45,borderRadius:23,backgroundColor:horizon===name?'#FFE5D6':'#FFFFFF',
     alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:13,fontWeight:'700',color:horizon===name?colors.accent:colors.muted}}>{name}</Text>
   </Pressable>)}
  </View>
  <View style={{borderRadius:25,padding:19,backgroundColor:'#FFFFFF',gap:13}}>
   <View style={{flexDirection:'row',gap:11,alignItems:'center'}}>
    {visibleNutrients.includes(metricKey as VisibleNutrient)?<NutrientIcon metric={metricKey as VisibleNutrient} size={35}/>:null}
    <View style={{gap:3}}>
     <Text style={{fontSize:12,color:colors.muted}}>{canTrend?'Average per day':'Current profile value'}</Text>
     <Text style={{fontSize:27,fontWeight:'800',color:colors.ink}}>{displayNumber(average)} {metricUnit(metricKey)}</Text>
    </View>
   </View>
   {target!=null&&<Text style={{fontSize:12,color:colors.muted}}>Daily goal at this date: {displayNumber(target)} {metricUnit(metricKey)}</Text>}
   {canTrend?<View style={{gap:8}}>
    <View style={{height:165,flexDirection:'row',gap:horizon==='Monthly'?2:5,alignItems:'flex-end'}}>
     {points.map((p,i)=><View key={p.date} style={{flex:1,alignItems:'center',justifyContent:'flex-end',height:'100%'}}>
      <View style={{height:p.known?Math.max(5,140*p.value/max):5,width:'90%',
       borderTopLeftRadius:5,borderTopRightRadius:5,backgroundColor:p.known?color:'#DEE4DF',
       opacity:i===points.length-1?1:.72}}/>
     </View>)}
    </View>
    <View style={{flexDirection:'row',gap:horizon==='Monthly'?2:5}}>
     {points.map((p,i)=><View key={p.date} style={{flex:1,alignItems:'center'}}>
      {(horizon==='Monthly'?i%5===0:true)&&<Text numberOfLines={1} style={{fontSize:horizon==='Monthly'?8:10,color:colors.muted}}>{p.label}</Text>}
     </View>)}
    </View>
   </View>:<Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>
    Historical weight observations are not available in the current demo. The displayed value is your current profile weight, not an invented history.
   </Text>}
   {points.some(p=>p.partial)&&<Text style={{fontSize:12,color:colors.muted}}>Some foods have unreported nutrient values. Averages include reported data only.</Text>}
   <Text style={{fontSize:12,color:colors.muted}}>
    {horizon==='Weekly'?'Last 7 days':horizon==='Monthly'?'Last 30 days':'Last 12 calendar months'}, ending no later than {anchor}.
   </Text>
  </View>
 </Shell>;
}
