import React,{useState} from 'react';
import {Pressable,Text,View,type DimensionValue} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {useDemo} from '../data/demo';
import {dateKey,widgetLabel} from '../domain/logic';
import type {Meal,NutrientKey} from '../domain/types';
import {OverlaySheet} from './NutritionFacts';
import {dailyGoal,displayNumber,metricUnit,shiftDate} from './metricMath';
import {colors,macroColors} from './tokens';

const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const mealColors=['#FF842D','#338BEA','#22A85D','#9166D6'];
const monday=(day:string)=>{const d=new Date(day+'T12:00:00'),offset=(d.getDay()+6)%7;return shiftDate(day,-offset);};
export function GoalWeekSheet({visible,onClose,metric,day}:{visible:boolean;onClose:()=>void;metric:NutrientKey|null;day:string}){
 if(!visible||!metric)return null;
 return <GoalWeekContents key={metric+'-'+day} onClose={onClose} metric={metric} day={day}/>;
}
function GoalWeekContents({onClose,metric,day}:{onClose:()=>void;metric:NutrientKey;day:string}){
 const {state}=useDemo(),[start,setStart]=useState(()=>monday(day)),[selected,setSelected]=useState(day);
 const currentWeek=monday(day),weekDays=Array.from({length:7},(_,i)=>shiftDate(start,i));
 const data=metric?weekDays.map(date=>{
  const future=date>dateKey();
  const parts=MEALS.map(meal=>{
   if(future)return 0;
   const vals=state.entries.filter(e=>e.date===date&&e.meal===meal);
   const known=vals.map(e=>e.nutrients[metric!]).filter((v):v is number=>v!==null);
   return known.reduce((sum,v)=>sum+v,0);
  });
  return {date,parts,total:parts.reduce((a,b)=>a+b,0),future};
 }):[];
 const max=Math.max(...data.map(v=>v.total),metric?dailyGoal(state.targets,metric,selected)??0:0,1);
 const active=data.find(v=>v.date===selected)??data[0];
 const color=metric?macroColors[metric as keyof typeof macroColors]??colors.accent:colors.accent;
 return <OverlaySheet visible onClose={onClose} title={metric?widgetLabel(metric):'Weekly breakdown'}>
  {metric&&<View style={{gap:15,paddingBottom:22}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Previous week" onPress={()=>{const next=shiftDate(start,-7);setStart(next);setSelected(next);}}
     style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',backgroundColor:'#FFFFFF'}}>
     <ChevronLeft size={21} color={colors.ink}/>
    </Pressable>
    <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>{new Date(start+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})} – {new Date(weekDays[6]+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Next week" disabled={start>=currentWeek} onPress={()=>{const next=shiftDate(start,7);setStart(next);setSelected(next<=day?day:next);}}
     style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',opacity:start>=currentWeek?.25:1,backgroundColor:'#FFFFFF'}}>
     <ChevronRight size={21} color={colors.ink}/>
    </Pressable>
   </View>
   <Text style={{fontSize:26,fontWeight:'600',color:color}}>{displayNumber(active?.total??0)} <Text style={{fontSize:12,fontWeight:'400',color:colors.muted}}>{metricUnit(metric)} · selected day</Text></Text>
   <View style={{height:186,flexDirection:'row',alignItems:'flex-end',gap:9,paddingVertical:5}}>
    {data.map(item=><Pressable key={item.date} accessibilityRole="button" accessibilityLabel={'View breakdown for '+item.date}
     onPress={()=>setSelected(item.date)}
     style={{flex:1,height:'100%',alignItems:'center',justifyContent:'flex-end',gap:4}}>
     <View style={{width:'100%',flex:1,justifyContent:'flex-end',alignItems:'center',
      backgroundColor:item.date===selected?'#F3F7F4':'transparent',borderRadius:12,paddingBottom:3}}>
      <View style={{width:'73%',height:item.future?0:Math.max(3,(item.total/max)*134),
       justifyContent:'flex-end',borderTopLeftRadius:5,borderTopRightRadius:5,overflow:'hidden'}}>
       {item.parts.map((amount,i)=>amount>0?<View key={MEALS[i]} style={{height:((amount/item.total*100)+'%') as DimensionValue,backgroundColor:mealColors[i]}}/>:null)}
      </View>
     </View>
     <Text style={{fontSize:11,fontWeight:item.date===selected?'600':'400',color:item.date===selected?colors.accent:colors.muted}}>
      {new Date(item.date+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'})}
     </Text>
    </Pressable>)}
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:12}}>
    {MEALS.map((meal,i)=><View key={meal} style={{flexDirection:'row',alignItems:'center',gap:5}}>
     <View style={{width:9,height:9,borderRadius:5,backgroundColor:mealColors[i]}}/>
     <Text style={{fontSize:12,color:colors.ink}}>{meal} {displayNumber(active?.parts[i]??0)}</Text>
    </View>)}
   </View>
   <Text style={{fontSize:12,color:colors.muted}}>Goal: {displayNumber(dailyGoal(state.targets,metric,selected))} {metricUnit(metric)} · Food values are based on reported nutrient data.</Text>
  </View>}
 </OverlaySheet>;
}
