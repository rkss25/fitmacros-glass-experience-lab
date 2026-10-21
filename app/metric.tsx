import React,{useMemo,useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Platform,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {ArrowLeft} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,widgetLabel} from '../src/domain/logic';
import {nutrientKeys,type WidgetMetric} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {dailyGoal,displayNumber,lastDays,metricDaily,metricUnit,shiftDate} from '../src/ui/metricMath';
import {NutrientIcon,visibleNutrients,type VisibleNutrient} from '../src/ui/NutrientIcons';
import {colors,macroColors} from '../src/ui/tokens';
import {TrendChart} from '../src/ui/TrendChart';
import {isDesktopExperience} from '../src/ui/platformLayout';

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
 const router=useRouter(),{state}=useDemo(),{width}=useWindowDimensions();
 const {metric,day}=useLocalSearchParams<{metric?:WidgetMetric;day?:string}>();
 const metricKey:WidgetMetric=metric&&validMetrics.has(metric)?metric:'calories';
 const today=dateKey(),anchor=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&day<=today?day:today;
 const [horizon,setHorizon]=useState<Horizon>('Weekly');
 const [selectedIndex,setSelectedIndex]=useState(-1);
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
 const longName=widgetLabel(metricKey);
 const canTrend=metricKey!=='weight';
 const chosen=selectedIndex<0||selectedIndex>=points.length?points.length-1:selectedIndex;
 const focused=points[chosen];
 return <Shell active="/metric">
  <View style={{flexDirection:'row',alignItems:'center',gap:11,marginBottom:18}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Back to previous screen" onPress={()=>router.back()}
    style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>
    <ArrowLeft size={22} color={colors.ink}/>
   </Pressable>
   <Text style={{fontSize:23,fontWeight:'600',color:colors.ink}}>{longName}</Text>
  </View>
  <View style={{flexDirection:'row',gap:8,marginBottom:15}}>
   {(['Weekly','Monthly','Yearly'] as Horizon[]).map(name=><Pressable key={name}
    accessibilityRole="button" accessibilityLabel={name+' view'} accessibilityState={{selected:horizon===name}}
    onPress={()=>{setHorizon(name);setSelectedIndex(-1);}} style={{flex:1,minHeight:45,borderRadius:23,backgroundColor:horizon===name?'#E3F5E9':'#FFFFFF',
     alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:13,fontWeight:'600',color:horizon===name?colors.accent:colors.muted}}>{name}</Text>
   </Pressable>)}
  </View>
  <View style={{borderRadius:25,padding:19,backgroundColor:'#FFFFFF',gap:13}}>
   <View style={{flexDirection:'row',gap:11,alignItems:'center'}}>
    {visibleNutrients.includes(metricKey as VisibleNutrient)?<NutrientIcon metric={metricKey as VisibleNutrient} size={35}/>:null}
    <View style={{gap:3}}>
     <Text style={{fontSize:12,color:colors.muted}}>{canTrend?'Average per day':'Current profile value'}</Text>
     <Text style={{fontSize:27,fontWeight:'600',color:colors.ink}}>{displayNumber(average)} {metricUnit(metricKey)}</Text>
    </View>
   </View>
   {target!=null&&<Text style={{fontSize:12,color:colors.muted}}>Daily goal at this date: {displayNumber(target)} {metricUnit(metricKey)}</Text>}
   {canTrend?<View style={{gap:12}}>
     <TrendChart points={points.map(p=>({label:p.label,value:p.value,known:p.known,partial:p.partial}))}
      color={color} target={target} height={isDesktopExperience(Platform.OS,width)?240:192} selectedIndex={chosen}
      onSelect={setSelectedIndex} unit={metricUnit(metricKey)}/>
     <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}>
      <Text style={{color:colors.muted,fontSize:12}}>{focused?.label??''}</Text>
      <Text style={{color:colors.ink,fontSize:15,fontWeight:'600'}}>
       {focused?.known?displayNumber(focused.value)+' '+metricUnit(metricKey):'No reported data'}
      </Text>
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
