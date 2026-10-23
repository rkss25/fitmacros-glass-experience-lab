import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {Check} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {shiftDate} from './metricMath';
import {weekDates} from './weekCalendar';
import {periodRangeLabel} from './periodNavigation';
import {FloatingModal} from './ModalPresentation';
import {PeriodNavPill} from './PeriodNavPill';
import {GlassControl} from './GlassSurface';
import {colors,cardFill} from './tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
/** Move existing snapshots by changing their date/category, never recompute nutrition. */
export function MealMoveSheet({sourceMeal,sourceDay,count,onClose,onMove}:{
 sourceMeal:Meal;sourceDay:string;count:number;onClose:()=>void;
 onMove:(day:string,meal:Meal)=>void;
}){
 const [anchor,setAnchor]=useState(sourceDay);
 const [day,setDay]=useState(sourceDay);
 const [meal,setMeal]=useState<Meal>(sourceMeal);
 const week=weekDates(anchor);
 const valid=day!==sourceDay||meal!==sourceMeal;
 return <FloatingModal visible title={count===1?'Move Food':'Move All'} onClose={onClose}
  maxWidth={500} scrollContent testID="meal-move-dialog">
  <View style={{gap:11}}>
   <Text style={{fontSize:13,color:colors.muted}}>Choose destination meal and date.</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
    {meals.map(choice=><Pressable key={choice} accessibilityRole="button"
     accessibilityLabel={'Move to '+choice} accessibilityState={{selected:meal===choice}}
     onPress={()=>setMeal(choice)}
     style={{minHeight:39,paddingHorizontal:13,alignItems:'center',justifyContent:'center',
      borderRadius:20,backgroundColor:meal===choice?colors.cardPressed:cardFill}}>
     <Text style={{fontSize:13,fontWeight:meal===choice?'700':'500',color:colors.ink}}>{choice}</Text>
    </Pressable>)}
   </View>
   <View style={{flexDirection:'row',gap:4}}>
    {week.map(date=><Pressable key={date} accessibilityRole="button" accessibilityLabel={'Move date '+date}
     accessibilityState={{selected:day===date}} onPress={()=>setDay(date)}
     style={{flex:1,minHeight:58,borderRadius:13,alignItems:'center',justifyContent:'center',gap:3,
      backgroundColor:day===date?colors.cardPressed:cardFill}}>
     <Text style={{fontSize:10,color:colors.muted}}>{new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'})}</Text>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{Number(date.slice(8))}</Text>
     {day===date&&<Check size={11} color={colors.accent}/>}
    </Pressable>)}
   </View>
   <PeriodNavPill label={periodRangeLabel(anchor,'Weekly')}
    onPrevious={()=>setAnchor(v=>shiftDate(v,-7))}
    onNext={()=>setAnchor(v=>shiftDate(v,7))}
    previousLabel="Previous move week" nextLabel="Next move week"/>
   <GlassControl label="Confirm move" variant="solidAccent" disabled={!valid}
    style={{height:48,opacity:valid?1:.4}} onPress={()=>onMove(day,meal)}>
    <Text style={{fontSize:15,fontWeight:'700',color:'#FFFFFF'}}>Move {count===1?'Food':'All'}</Text>
   </GlassControl>
  </View>
 </FloatingModal>;
}
