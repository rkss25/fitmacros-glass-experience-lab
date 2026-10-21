import React,{useState} from 'react';
import {Pressable,Text,View,type DimensionValue} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {useDemo} from '../data/demo';
import {dateKey,widgetLabel} from '../domain/logic';
import type {Meal,NutrientKey} from '../domain/types';
import {OverlaySheet} from './NutritionFacts';
import {dailyGoal,displayNumber,metricUnit,shiftDate} from './metricMath';
import {colors,mealColors,metricColor,spacing,radii} from './tokens';
import {startOfWeek} from './weekCalendar';

const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const mealPalette=MEALS.map(meal=>mealColors[meal]);
const monday=startOfWeek;
export function GoalWeekSheet({visible,onClose,metric,day}:{visible:boolean;onClose:()=>void;metric:NutrientKey|null;day:string}){
 if(!visible||!metric)return null;
 return <GoalWeekContents key={metric+'-'+day} onClose={onClose} metric={metric} day={day}/>;
}
function GoalWeekContents({onClose,metric,day}:{onClose:()=>void;metric:NutrientKey;day:string}){
 const {state}=useDemo(),[start,setStart]=useState(()=>monday(day)),[selected,setSelected]=useState(day);
 const currentWeek=monday(dateKey()),weekDays=Array.from({length:7},(_,i)=>shiftDate(start,i));
 const data=metric?weekDays.map(date=>{
  const future=date>dateKey();
  const parts=MEALS.map(meal=>{
   if(future)return 0;
   const vals=state.entries.filter(e=>e.date===date&&e.meal===meal);
   const known=vals.map(e=>e.nutrients[metric!]).filter((v):v is number=>v!==null);
   return known.reduce((sum,v)=>sum+v,0);
  });
  const entries=state.entries.filter(e=>e.date===date);
  const known=entries.some(e=>e.nutrients[metric]!==null);
  const partial=entries.some(e=>e.nutrients[metric]===null);
  return {date,parts,total:parts.reduce((a,b)=>a+b,0),future,known,partial,hasEntries:entries.length>0};
 }):[];
 const max=Math.max(...data.map(v=>v.total),...weekDays.map(d=>dailyGoal(state.targets,metric,d)??0),1);
 const active=data.find(v=>v.date===selected)??data[0];
 const color=metricColor(metric);
 return <OverlaySheet visible onClose={onClose} title={metric?widgetLabel(metric):'Weekly breakdown'}>
  {metric&&<View style={{gap:spacing.base,paddingBottom:spacing.lg}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Previous week" onPress={()=>{const next=shiftDate(start,-7);setStart(next);setSelected(shiftDate(selected,-7));}}
     style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',backgroundColor:'#FFFFFF'}}>
     <ChevronLeft size={21} color={colors.ink}/>
    </Pressable>
    <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>{new Date(start+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})} – {new Date(weekDays[6]+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Next week" disabled={start>=currentWeek} onPress={()=>{const next=shiftDate(start,7);setStart(next);setSelected(shiftDate(selected,7));}}
     style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',opacity:start>=currentWeek?.25:1,backgroundColor:'#FFFFFF'}}>
     <ChevronRight size={21} color={colors.ink}/>
    </Pressable>
   </View>
   <Text style={{fontSize:26,fontWeight:'600',color:color}}>{active?.hasEntries&&!active.known?'—':displayNumber(active?.total??0)} <Text style={{fontSize:12,fontWeight:'400',color:colors.muted}}>{metricUnit(metric)} · {new Date(selected+'T12:00:00Z').toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'})}</Text></Text>
   <View style={{height:244,padding:spacing.base,backgroundColor:colors.paper,borderRadius:radii.card}}><View style={{height:202,paddingLeft:41}}>
    {[1,.75,.5,.25,0].map(step=><View key={step} pointerEvents="none"
     style={{position:'absolute',left:0,right:0,top:(1-step)*162,
      flexDirection:'row',alignItems:'center'}}>
     <Text style={{width:34,textAlign:'right',fontSize:10.5,color:colors.muted}}>{displayNumber(max*step)}</Text>
     <View style={{height:1,backgroundColor:'#E6ECE8',flex:1,marginLeft:7}}/>
    </View>)}
    {!!dailyGoal(state.targets,metric,selected)&&<View pointerEvents="none"
     style={{position:'absolute',left:41,right:0,top:(1-(dailyGoal(state.targets,metric,selected)??0)/max)*162,
      borderTopWidth:1,borderTopColor:colors.accent,borderStyle:'dashed'}}/>}
    <View style={{height:162,flexDirection:'row',alignItems:'flex-end',gap:7}}>
     {data.map(item=><Pressable key={item.date} accessibilityRole="button"
      accessibilityLabel={'View breakdown for '+item.date}
      accessibilityState={{selected:item.date===selected}} onPress={()=>setSelected(item.date)}
      style={{flex:1,height:162,alignItems:'center',justifyContent:'flex-end',
       backgroundColor:item.date===selected?'rgba(78,93,112,.08)':'transparent',borderRadius:9}}>
      <View style={{width:'72%',height:item.future?0:Math.max(item.total>0?3:0,(item.total/max)*161),
       borderTopLeftRadius:5,borderTopRightRadius:5,overflow:'hidden',justifyContent:'flex-end'}}>
       {item.parts.map((amount,i)=>amount>0?<View key={MEALS[i]}
        style={{height:((amount/Math.max(item.total,1)*100)+'%') as DimensionValue,backgroundColor:mealPalette[i]}}/>:null)}
      </View>
     </Pressable>)}
    </View>
    <View style={{height:28,flexDirection:'row',gap:7}}>
     {data.map(item=><Text key={item.date} style={{flex:1,textAlign:'center',fontSize:11,
      fontWeight:item.date===selected?'600':'400',color:item.date===selected?colors.accent:colors.muted}}>
      {new Date(item.date+'T12:00:00Z').toLocaleDateString(undefined,{weekday:'short',timeZone:'UTC'})}
     </Text>)}
    </View>
   </View>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:12}}>
    {MEALS.map((meal,i)=><View key={meal} style={{flexDirection:'row',alignItems:'center',gap:5}}>
     <View style={{width:9,height:9,borderRadius:5,backgroundColor:mealPalette[i]}}/>
     <Text style={{fontSize:12,color:colors.ink}}>{meal} {displayNumber(active?.parts[i]??0)}</Text>
    </View>)}
   </View>
   {active?.partial&&<Text style={{fontSize:11,color:colors.muted}}>Partial nutrition: some foods have unreported values.</Text>}
   <Text style={{fontSize:12,color:colors.muted}}>Goal: {displayNumber(dailyGoal(state.targets,metric,selected))} {metricUnit(metric)} · Food values are based on reported nutrient data.</Text>
  </View>}
 </OverlaySheet>;
}
