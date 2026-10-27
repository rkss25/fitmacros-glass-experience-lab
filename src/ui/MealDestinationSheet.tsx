import React,{useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check,ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {FixedModal,FloatingModal} from './ModalPresentation';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {colors,fixedModalCardSurface,spacing} from './tokens';
import {MatteAction} from './MatteAction';
import {FlatIconAction} from './FlatIconAction';
import {createSubmissionGate} from './submissionGate';

const defaultMeals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
type Props={
 mode:'copy'|'move';sourceMeal:Meal;sourceDay:string;count:number;single:boolean;
 visible?:boolean;onDismissComplete?:()=>void;
 mealOptions?:readonly Meal[];
 onClose:()=>void;onCopy?:(days:string[],meals:Meal[])=>void|Promise<void>;onMove?:(day:string,meal:Meal)=>void|Promise<void>;
};
/** One viewport-fixed destination sheet for Copy/Move. Month length changes
 * calendar content only; meal choices use the existing anchored FloatingModal. */
export function MealDestinationSheet({mode,sourceMeal,sourceDay,count,single,visible=true,onDismissComplete,
 mealOptions=defaultMeals,onClose,onCopy,onMove}:Props){
 const [month,setMonth]=useState(sourceDay.slice(0,7));
 const [days,setDays]=useState<string[]>(mode==='move'?[sourceDay]:[]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const [mealPickerOpen,setMealPickerOpen]=useState(false);
 const [saving,setSaving]=useState(false),[error,setError]=useState('');
 const gate=useRef(createSubmissionGate());
 const anchorRef=useRef<View>(null);
 const copy=mode==='copy';
 const dates=monthCells(month);
 const chosenDay=days[0]??sourceDay,chosenMeal=selectedMeals[0]??sourceMeal;
 const copies=count*days.length*selectedMeals.length;
 const valid=count>0&&(copy?copies>0:chosenDay!==sourceDay||chosenMeal!==sourceMeal);
 const title=(copy?'Copy ':'Move ')+(single?'Food':sourceMeal);
 const confirm=async()=>{
  if(!valid||gate.current.locked)return;
  setMealPickerOpen(false);setSaving(true);setError('');
  try{
   // The synchronous gate is acquired before invoking either operation.
   // A completed request stays consumed until a fresh sheet mounts; a failed
   // request unlocks, allowing a deliberate retry without a duplicate write.
   await gate.current.run(()=>copy?
    onCopy?.([...days].sort(),[...selectedMeals]):onMove?.(chosenDay,chosenMeal));
  }catch{setError(copy?'Could not copy entries. Try again.':'Could not move entries. Try again.');}
  finally{setSaving(false);}
 };
 const toggleDay=(value:string)=>{
  setError('');
  if(copy)setDays(previous=>previous.includes(value)?previous.filter(d=>d!==value):[...previous,value]);
  else setDays([value]);
 };
 const toggleMeal=(value:Meal)=>{
  setError('');
  if(copy)setSelectedMeals(previous=>previous.includes(value)?
   previous.filter(m=>m!==value):[...previous,value]);
  else{setSelectedMeals([value]);setMealPickerOpen(false);}
 };
 const summary=copy?
  !days.length?'Choose one or more destination dates':
  !selectedMeals.length?'Choose a destination meal':
  days.length+' '+(days.length===1?'date':'dates')+' · '+selectedMeals.length+
   ' '+(selectedMeals.length===1?'meal':'meals')+' · '+copies+' new '+
   (copies===1?'entry':'entries'):
  !valid?'Select a different date or meal':
   count+' '+(count===1?'entry':'entries')+' · '+chosenDay+' · '+chosenMeal;
 const selectedTitle=selectedMeals.length===0?'Choose Meals':
  selectedMeals.length===1?selectedMeals[0]:
  selectedMeals.length===mealOptions.length?'All Meals':
  selectedMeals.join(', ');
 return <>
  <FixedModal visible={visible} onDismissComplete={onDismissComplete} title={title} onClose={()=>{if(gate.current.locked)return;setMealPickerOpen(false);onClose();}}
   onConfirm={confirm} confirmDisabled={!valid||saving}
   confirmLabel={copy?'Confirm copy':'Confirm move'} dismissLabel="Close destinations"
   testID="meal-destination-fixed-modal">
   <View style={{width:'100%',maxWidth:480,alignSelf:'center',gap:spacing.md}}>
    <View testID="destination-calendar-card" style={{...fixedModalCardSurface,borderRadius:22,paddingHorizontal:spacing.sm,
     paddingTop:spacing.xs,paddingBottom:spacing.sm,gap:spacing.xs}}>
     <View style={{height:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
      <FlatIconAction label="Previous destination month"
       onPress={()=>setMonth(v=>shiftMonth(v,-1))}
       style={{width:42,height:42,alignItems:'center',justifyContent:'center'}}>
       <ChevronLeft color={colors.ink} size={22}/>
      </FlatIconAction>
      <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
       {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
        month:'long',year:'numeric',timeZone:'UTC'})}
      </Text>
      <FlatIconAction label="Next destination month"
       onPress={()=>setMonth(v=>shiftMonth(v,1))}
       style={{width:42,height:42,alignItems:'center',justifyContent:'center'}}>
       <ChevronRight color={colors.ink} size={22}/>
      </FlatIconAction>
     </View>
     <View style={{height:22,flexDirection:'row',alignItems:'center'}}>
      {calendarWeekdays.map(value=><Text key={value} style={{flex:1,textAlign:'center',
       fontSize:11.5,fontWeight:'500',color:colors.muted}}>{value}</Text>)}
     </View>
     <View style={{flexDirection:'row',flexWrap:'wrap'}}>
      {dates.map(value=>{
       const selected=days.includes(value),inMonth=value.slice(0,7)===month;
       return <MatteAction kind="selection" surface="modal-card" indicatorSize={35} immediate key={value} testID={'destination-date-'+value}
        accessibilityRole="button" label={(copy?'Copy to ':'Move to ')+value}
        accessibilityState={{selected}} onPress={()=>toggleDay(value)}
        style={{width:'14.2857%',height:39,alignItems:'center',justifyContent:'center'}}>
        <View style={{width:35,height:35,alignItems:'center',justifyContent:'center'}}>
         <Text style={{fontSize:13.5,fontWeight:selected?'700':'500',
          color:inMonth?colors.ink:colors.quiet}}>{Number(value.slice(8))}</Text>
        </View>
       </MatteAction>;
      })}
     </View>
    </View>
    <View testID="destination-meal-group" style={{gap:spacing.xs}}>
     <Text style={{fontSize:13.5,fontWeight:'600',color:colors.ink}}>
      {copy?'Destination Meals':'Destination Meal'}
     </Text>
     <View ref={anchorRef} collapsable={false}>
      <MatteAction kind="card" surface="modal-card" immediate testID="destination-meal-picker" accessibilityRole="button"
       label="Choose destination meals"
       accessibilityState={{expanded:mealPickerOpen}} onPress={()=>setMealPickerOpen(true)}
       style={{...fixedModalCardSurface,borderRadius:16,paddingHorizontal:spacing.md,
        height:47,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
       <Text numberOfLines={1} style={{flex:1,fontSize:14.5,
        fontWeight:'500',color:colors.ink}}>{selectedTitle}</Text>
       {copy&&selectedMeals.length>1&&<Text style={{fontSize:12,color:colors.muted}}>
        {selectedMeals.length} selected
       </Text>}
       <ChevronDown size={19} color={colors.muted}/>
      </MatteAction>
     </View>
     {Platform.OS==='ios'&&mealPickerOpen&&<View testID="destination-meal-inline-picker"
      style={{...fixedModalCardSurface,borderRadius:17,overflow:'hidden',
       paddingHorizontal:spacing.sm,paddingVertical:spacing.xs}}>
      {mealOptions.map((value,index)=>{
       const selected=selectedMeals.includes(value);
       return <MatteAction key={value} kind="selection" surface="modal-card"
        feedback="darken" pressMode={copy?'selection':'tap'} label={'Choose destination '+value}
        accessibilityState={{selected}} testID={'destination-meal-'+value}
        onPress={()=>toggleMeal(value)}
        style={{minHeight:48,borderRadius:12,paddingHorizontal:spacing.sm,
         borderTopWidth:index===0?0:1,borderTopColor:colors.line,
         flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
        <Text style={{fontSize:14.5,fontWeight:selected?'600':'400',color:colors.ink}}>{value}</Text>
        {selected&&<Check size={18} color={colors.accent}/>}
       </MatteAction>;
      })}
      {copy&&<MatteAction label="Done selecting meals" immediate onPress={()=>setMealPickerOpen(false)}
       style={{minHeight:43,alignSelf:'flex-end',paddingHorizontal:12}}>
       <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>Done</Text>
      </MatteAction>}
     </View>}
     <Text testID="destination-count" numberOfLines={2}
      style={{fontSize:12.5,color:error?colors.danger:colors.muted,minHeight:18,marginTop:spacing.xs}}
       accessibilityRole={error?'alert':undefined}>{error||summary}</Text>
    </View>
   </View>
  </FixedModal>
  <FloatingModal visible={Platform.OS!=='ios'&&mealPickerOpen} onClose={()=>setMealPickerOpen(false)}
   placement="anchored" anchorRef={anchorRef} title={copy?'Select Meals':'Select a Meal'}
   estimatedHeight={Math.min(310,65+mealOptions.length*46)} scrollContent={mealOptions.length>5}
   testID="destination-meal-floating-picker">
   <View style={{gap:2}}>
    {mealOptions.map(value=>{
     const selected=selectedMeals.includes(value);
     return <MatteAction kind="selection" surface="floating" feedback="darken" pressMode={copy?'selection':'tap'} key={value} testID={'destination-meal-'+value}
      accessibilityRole="button" label={'Choose destination '+value}
      accessibilityState={{selected}} onPress={()=>toggleMeal(value)}
      style={{minHeight:46,borderRadius:12,paddingHorizontal:11,
       flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
      <Text numberOfLines={2} style={{flex:1,fontSize:14,fontWeight:selected?'600':'400',
       color:colors.ink}}>{value}</Text>
      {selected&&<Check size={18} color={colors.accent}/>}
     </MatteAction>;
    })}
   </View>
  </FloatingModal>
 </>;
}
