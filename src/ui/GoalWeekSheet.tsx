import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {useDemo} from '../data/demo';
import {dateKey,widgetLabel} from '../domain/logic';
import type {Meal,NutrientKey} from '../domain/types';
import {FloatingModal} from './ModalPresentation';
import {dailyGoal,displayNumber,metricUnit,shiftDate} from './metricMath';
import {colors,mealColors,metricColor,radii,flatCardSurface} from './tokens';
import {startOfWeek} from './weekCalendar';
import {TrendChart} from './TrendChart';
import {PeriodNavPill} from './PeriodNavPill';
import {periodRangeLabel} from './periodNavigation';

const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const mealPalette=MEALS.map(meal=>mealColors[meal]);
export function GoalWeekSheet({visible,onClose,metric,day}:{visible:boolean;onClose:()=>void;metric:NutrientKey|null;day:string}){
 if(!visible||!metric)return null;
 return <GoalWeekContents key={metric+'-'+day} onClose={onClose} metric={metric} day={day}/>;
}
function GoalWeekContents({onClose,metric,day}:{onClose:()=>void;metric:NutrientKey;day:string}){
 const {state}=useDemo();
 const [selected,setSelected]=useState(day);
 const today=dateKey(),start=startOfWeek(selected),currentWeek=startOfWeek(today);
 const weekDays=Array.from({length:7},(_,i)=>shiftDate(start,i));
 const data=weekDays.map(date=>{
  const future=date>today;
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
 const navigate=(delta:number)=>setSelected(previous=>{
  const next=shiftDate(previous,delta*7);
  return next>today?today:next;
 });
 const total=active.total;
 const headline=active.hasEntries&&!active.known?'—':displayNumber(total);
 return <FloatingModal visible onClose={onClose} maxWidth={530} title={widgetLabel(metric)} testID="week-detail-floating">
  <View style={{gap:8,paddingBottom:0}}>
   <View testID="week-consumed-goal" style={{gap:3}}>
    <View style={{flexDirection:'row',alignItems:'baseline',gap:8}}>
     <Text style={{fontSize:25,fontWeight:'600',color,fontVariant:['tabular-nums']}}>{headline}</Text>
     <Text style={{fontSize:14,color:colors.muted}}>
      {goal==null?' '+unit:' / '+displayNumber(goal)+' '+unit}
     </Text>
    </View>
    <Text style={{fontSize:13,color:colors.muted}}>
     {new Date(selected+'T12:00:00Z').toLocaleDateString('en-US',{
      weekday:'long',month:'short',day:'numeric',timeZone:'UTC'})}
     {goal!=null?' · Consumed / Goal':''}
    </Text>
   </View>
   <View testID="week-meal-legend" style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:6}}>
    {MEALS.map((meal,i)=>{
     const amount=active.parts[i]??0;
     const share=total>0?Math.round(amount/total*100):0;
     return <View key={meal} style={{...flatCardSurface,width:'49%',minHeight:57,
      borderRadius:radii.card,paddingHorizontal:10,paddingVertical:7,justifyContent:'center',gap:3}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
       <View style={{width:10,height:10,borderRadius:6,backgroundColor:mealPalette[i]}}/>
       <Text style={{fontSize:12,color:colors.ink}}>{meal}</Text>
      </View>
      <View style={{flexDirection:'row',alignItems:'baseline',justifyContent:'space-between',gap:4}}>
       <Text numberOfLines={1} style={{flex:1,fontSize:14,fontWeight:'600',color:colors.ink,fontVariant:['tabular-nums']}}>
        {active.hasEntries&&!active.known?'—':displayNumber(amount)+' '+unit}
       </Text>
       <Text style={{width:36,textAlign:'right',fontSize:11,color:colors.muted}}>{active.hasEntries?share+'%':'—'}</Text>
      </View>
     </View>;
    })}
   </View>
   <View testID="week-chart-card" style={{...flatCardSurface,borderRadius:radii.card,padding:11,gap:5}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
     <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>{widgetLabel(metric)} by Meal</Text>
     {goal!=null&&<Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>
      {displayNumber(goal)} {unit} goal
     </Text>}
    </View>
    <TrendChart points={data.map(item=>({label:new Date(item.date+'T12:00:00Z')
      .toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}),value:item.total,
      known:item.known,partial:item.partial}))}
     stacks={data.map(item=>item.parts)} stackColors={mealPalette}
     color={color} target={goal} period="Weekly" height={150} unit={unit}
     selectedIndex={data.findIndex(item=>item.date===selected)}
     onSelect={i=>{if(!data[i]!.future)setSelected(data[i]!.date);}}/>
   </View>
   <PeriodNavPill testID="week-navigation-pill" previousLabel="Previous week" nextLabel="Next week"
    label={periodRangeLabel(selected,'Weekly')}
    onPrevious={()=>navigate(-1)} onNext={()=>navigate(1)} nextDisabled={start>=currentWeek}/>
   {active.partial&&<Text style={{fontSize:12,color:colors.muted}}>
    Partial nutrition: some foods have unreported values.
   </Text>}
  </View>
 </FloatingModal>;
}
