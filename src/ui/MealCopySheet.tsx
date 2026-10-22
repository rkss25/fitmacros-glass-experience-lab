import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {Check} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {shiftDate} from './metricMath';
import {weekDates} from './weekCalendar';
import {periodRangeLabel} from './periodNavigation';
import {OverlaySheet} from './NutritionFacts';
import {PeriodNavPill} from './PeriodNavPill';
import {colors} from './tokens';

export function MealCopySheet({meal,day,count,onClose,onCopy}:{
 meal:Meal;day:string;count:number;onClose:()=>void;onCopy:(days:string[])=>void;
}){
 const [anchor,setAnchor]=useState(day);
 const [selected,setSelected]=useState<string[]>([]);
 const week=weekDates(anchor);
 const move=(delta:number)=>setAnchor(previous=>shiftDate(previous,delta*7));
 const toggle=(value:string)=>setSelected(old=>old.includes(value)?old.filter(d=>d!==value):[...old,value]);
 return <OverlaySheet visible title={'Copy '+meal} presentation="compact" onClose={onClose}>
  <View style={{gap:12}}>
   <Text style={{fontSize:13,lineHeight:19,color:colors.muted}}>
    Copy {count} {count===1?'entry':'entries'} from {day} to one or more dates. The originals stay unchanged.
   </Text>
   <View style={{flexDirection:'row',gap:3,justifyContent:'space-between'}}>
    {week.map(date=>{
     const active=selected.includes(date),origin=date===day;
     const value=new Date(date+'T12:00:00Z');
     return <Pressable key={date} accessibilityRole="button" disabled={origin}
      accessibilityLabel={'Copy to '+date} accessibilityState={{selected:active,disabled:origin}}
      onPress={()=>toggle(date)} style={{flex:1,minWidth:0,minHeight:63,borderRadius:13,
       backgroundColor:active?colors.accent:colors.paper,opacity:origin?.38:1,
       alignItems:'center',justifyContent:'center',gap:4}}>
      <Text style={{fontSize:10,color:active?'#FFFFFF':colors.muted}}>{value.toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'})}</Text>
      <Text style={{fontSize:17,fontWeight:'600',color:active?'#FFFFFF':colors.ink}}>{value.getUTCDate()}</Text>
      {active&&<Check size={11} color="#FFFFFF"/>}
     </Pressable>;
    })}
   </View>
   <PeriodNavPill label={periodRangeLabel(anchor,'Weekly')} onPrevious={()=>move(-1)}
    onNext={()=>move(1)} previousLabel="Previous copy week" nextLabel="Next copy week"/>
   <Text style={{fontSize:12,color:colors.muted}}>{selected.length} {selected.length===1?'date':'dates'} selected</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Copy selected meal entries"
    disabled={!selected.length} onPress={()=>onCopy(selected)}
    style={{minHeight:47,borderRadius:17,backgroundColor:colors.accent,opacity:selected.length?1:.42,
     alignItems:'center',justifyContent:'center'}}>
    <Text style={{color:'#FFFFFF',fontSize:15,fontWeight:'600'}}>
     Copy to {selected.length} {selected.length===1?'day':'days'}
    </Text>
   </Pressable>
  </View>
 </OverlaySheet>;
}
