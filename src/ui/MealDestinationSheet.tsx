import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronLeft,ChevronRight,Check} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {colors,flatCardSurface,spacing} from './tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
type Props={
 mode:'copy'|'move';sourceMeal:Meal;sourceDay:string;count:number;single:boolean;
 onClose:()=>void;onCopy?:(days:string[],meals:Meal[])=>void;onMove?:(day:string,meal:Meal)=>void;
};
/** One destination-only FixedModal for both row and meal-section actions.
 * This component never opens a food editor or recomputes nutrient snapshots. */
export function MealDestinationSheet({mode,sourceMeal,sourceDay,count,single,onClose,onCopy,onMove}:Props){
 const [month,setMonth]=useState(sourceDay.slice(0,7));
 const [days,setDays]=useState<string[]>(mode==='move'?[sourceDay]:[]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const copy=mode==='copy';
 const chosenDay=days[0]??sourceDay;
 const chosenMeal=selectedMeals[0]??sourceMeal;
 const copies=count*days.length*selectedMeals.length;
 const valid=count>0&&(copy?copies>0:chosenDay!==sourceDay||chosenMeal!==sourceMeal);
 const title=(copy?'Copy ':'Move ')+(single?'Food':sourceMeal);
 const dates=monthCells(month);
 const confirm=()=>{
  if(!valid)return;
  if(copy)onCopy?.([...days].sort(),selectedMeals);
  else onMove?.(chosenDay,chosenMeal);
 };
 const toggleDay=(value:string)=>{
  if(copy)setDays(old=>old.includes(value)?old.filter(d=>d!==value):[...old,value]);
  else setDays([value]);
 };
 const toggleMeal=(value:Meal)=>{
  if(copy)setSelectedMeals(old=>old.includes(value)?old.filter(m=>m!==value):[...old,value]);
  else setSelectedMeals([value]);
 };
 return <FixedModal visible onClose={onClose} onConfirm={confirm}
  confirmDisabled={!valid} title={title} confirmLabel={copy?"Confirm copy":"Confirm move"} dismissLabel="Close destinations"
  testID="meal-destination-fixed-modal">
  <View style={{width:'100%',maxWidth:540,alignSelf:'center',gap:spacing.md,paddingBottom:spacing.md}}>
   <Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>
    {copy?'The original logged entries stay unchanged. Select dates and meals to receive new copies.':
     'Choose exactly one destination date and meal. Original food IDs and nutrient snapshots remain unchanged.'}
   </Text>
   <View style={{...flatCardSurface,borderRadius:20,padding:spacing.sm,gap:spacing.sm}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Previous destination month"
      onPress={()=>setMonth(m=>shiftMonth(m,-1))}
      style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronLeft color={colors.ink} size={22}/>
     </Pressable>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
      {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
       month:'long',year:'numeric',timeZone:'UTC'})}
     </Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Next destination month"
      onPress={()=>setMonth(m=>shiftMonth(m,1))}
      style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronRight color={colors.ink} size={22}/>
     </Pressable>
    </View>
    <View style={{flexDirection:'row'}}>
     {calendarWeekdays.map(value=><Text key={value} style={{flex:1,textAlign:'center',
      fontSize:11,color:colors.muted}}>{value}</Text>)}
    </View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:3}}>
     {dates.map(value=>{
      const selected=days.includes(value),inMonth=value.slice(0,7)===month;
      return <Pressable key={value} testID={'destination-date-'+value}
       accessibilityRole="button" accessibilityLabel={(copy?'Copy to ':'Move to ')+value}
       accessibilityState={{selected}} onPress={()=>toggleDay(value)}
       style={{width:'14.2857%',height:41,alignItems:'center',justifyContent:'center',
        borderRadius:14,backgroundColor:selected?colors.cardPressed:'transparent'}}>
       <Text style={{fontSize:13,fontWeight:selected?'700':'500',
        color:selected?colors.ink:inMonth?colors.ink:colors.quiet}}>
        {Number(value.slice(8))}
       </Text>
      </Pressable>;
     })}
    </View>
   </View>
   <View style={{gap:spacing.sm}}>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>
     {copy?'Destination meals':'Destination meal'}
    </Text>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.sm}}>
     {meals.map(value=>{
      const selected=selectedMeals.includes(value);
      return <Pressable key={value} testID={'destination-meal-'+value}
       accessibilityRole="button" accessibilityLabel={'Choose destination '+value}
       accessibilityState={{selected}} onPress={()=>toggleMeal(value)}
       style={{minHeight:44,minWidth:'45%',flexGrow:1,borderRadius:14,
        flexDirection:'row',gap:5,alignItems:'center',justifyContent:'center',
        backgroundColor:selected?colors.cardPressed:colors.paper}}>
       {selected&&<Check size={16} color={colors.accent}/>}
       <Text style={{fontSize:14,fontWeight:selected?'600':'500',color:colors.ink}}>{value}</Text>
      </Pressable>;
     })}
    </View>
   </View>
   <Text testID="destination-count" style={{fontSize:13,color:colors.muted}}>
    {copy?copies+' new '+(copies===1?'entry':'entries')+' · '+days.length+
     ' '+(days.length===1?'date':'dates')+' × '+selectedMeals.length+
     ' '+(selectedMeals.length===1?'meal':'meals'):
     valid?'Moving '+count+' '+(count===1?'entry':'entries')+' to '+chosenMeal+' on '+chosenDay:
      'Choose a destination different from the original date and meal'}
   </Text>
  </View>
 </FixedModal>;
}
