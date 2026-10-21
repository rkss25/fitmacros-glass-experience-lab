import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {useDemo} from '../data/demo';
import {dateKey,widgetLabel} from '../domain/logic';
import type {Meal,NutrientKey} from '../domain/types';
import {OverlaySheet} from './NutritionFacts';
import {dailyGoal,displayNumber,metricUnit,shiftDate} from './metricMath';
import {colors,mealColors,metricColor,spacing,radii} from './tokens';
import {startOfWeek} from './weekCalendar';
import {TrendChart} from './TrendChart';

const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const mealPalette=MEALS.map(meal=>mealColors[meal]);
export function GoalWeekSheet({visible,onClose,metric,day}:{visible:boolean;onClose:()=>void;metric:NutrientKey|null;day:string}){
 if(!visible||!metric)return null;
 return <GoalWeekContents key={metric+'-'+day} onClose={onClose} metric={metric} day={day}/>;
}
function GoalWeekContents({onClose,metric,day}:{onClose:()=>void;metric:NutrientKey;day:string}){
 const {state}=useDemo(),[start,setStart]=useState(()=>startOfWeek(day)),[selected,setSelected]=useState(day);
 const currentWeek=startOfWeek(dateKey()),weekDays=Array.from({length:7},(_,i)=>shiftDate(start,i));
 const data=weekDays.map(date=>{
  const future=date>dateKey();
  const entries=future?[]:state.entries.filter(e=>e.date===date);
  const parts=MEALS.map(meal=>entries.filter(e=>e.meal===meal)
   .reduce((total,entry)=>total+(entry.nutrients[metric]??0),0));
  return {date,parts,total:parts.reduce((a,b)=>a+b,0),future,
   known:entries.some(e=>e.nutrients[metric]!==null),
   partial:entries.some(e=>e.nutrients[metric]===null),
   hasEntries:entries.length>0};
 });
 const active=data.find(v=>v.date===selected)??data[0]!;
 const goal=dailyGoal(state.targets,metric,selected);
 const color=metricColor(metric),unit=metricUnit(metric);
 const weekLabel=new Date(start+'T12:00:00Z').toLocaleDateString(undefined,{month:'short',day:'numeric',timeZone:'UTC'})+
  ' – '+new Date(weekDays[6]+'T12:00:00Z').toLocaleDateString(undefined,{month:'short',day:'numeric',timeZone:'UTC'});
 const navigate=(delta:number)=>{
  setStart(shiftDate(start,delta*7));
  setSelected(shiftDate(selected,delta*7));
 };
 return <OverlaySheet visible onClose={onClose} presentation="floating" title={widgetLabel(metric)}>
  <View style={{gap:spacing.base,paddingBottom:spacing.md}}>
   <View testID="week-consumed-goal" style={{gap:2}}>
    <View style={{flexDirection:'row',alignItems:'baseline',gap:6}}>
     <Text style={{fontSize:27,fontWeight:'600',color,fontVariant:['tabular-nums']}}>
      {active.hasEntries&&!active.known?'—':displayNumber(active.total)}
     </Text>
     <Text style={{fontSize:16,color:colors.muted}}>
      {goal==null?' '+unit:' / '+displayNumber(goal)+' '+unit}
     </Text>
    </View>
    <Text style={{fontSize:13,color:colors.muted}}>
     {new Date(selected+'T12:00:00Z').toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'})}
     {goal!=null?' · Consumed / Goal':''}
    </Text>
   </View>
   <View style={{padding:spacing.base,backgroundColor:colors.paper,borderRadius:radii.card,gap:spacing.md}}>
    <View testID="week-meal-legend" style={{flexDirection:'row',flexWrap:'wrap',rowGap:spacing.md}}>
     {MEALS.map((meal,i)=><View key={meal} style={{width:'50%',gap:4,paddingRight:spacing.sm}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
       <View style={{width:10,height:10,borderRadius:5,backgroundColor:mealPalette[i]}}/>
       <Text style={{fontSize:13,fontWeight:'500',color:colors.ink}}>{meal}</Text>
      </View>
      <Text style={{fontSize:15,fontWeight:'600',color:colors.ink,paddingLeft:17,fontVariant:['tabular-nums']}}>
       {displayNumber(active.parts[i]??0)} {unit}
      </Text>
     </View>)}
    </View>
    <TrendChart points={data.map(item=>({label:new Date(item.date+'T12:00:00Z')
      .toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'}),value:item.total,
      known:item.known,partial:item.partial}))}
     stacks={data.map(item=>item.parts)} stackColors={mealPalette}
     color={color} period="Weekly" height={215} unit={unit}
     selectedIndex={data.findIndex(item=>item.date===selected)}
     onSelect={i=>setSelected(data[i]!.date)}/>
   </View>
   {active.partial&&<Text style={{fontSize:12,color:colors.muted}}>
    Partial nutrition: some foods have unreported values.
   </Text>}
   <View testID="week-navigation-pill" style={{height:52,borderRadius:28,
    backgroundColor:'rgba(255,255,255,.80)',flexDirection:'row',alignItems:'center',overflow:'hidden'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Previous week"
     onPress={()=>navigate(-1)} style={{width:52,height:52,alignItems:'center',justifyContent:'center'}}>
     <ChevronLeft size={22} color={colors.ink}/>
    </Pressable>
    <Text style={{flex:1,textAlign:'center',fontSize:16,fontWeight:'600',color:colors.ink}}>{weekLabel}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Next week"
     disabled={start>=currentWeek} onPress={()=>navigate(1)}
     style={{width:52,height:52,alignItems:'center',justifyContent:'center',
      opacity:start>=currentWeek?.3:1}}>
     <ChevronRight size={22} color={colors.ink}/>
    </Pressable>
   </View>
  </View>
 </OverlaySheet>;
}
