import React,{useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check,ChevronsUpDown} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {FixedModal,FloatingModal} from './ModalPresentation';
import {DateCalendar} from './DateCalendar';
import {colors,fixedModalCardSurface,spacing,radii} from './tokens';
import {MatteAction} from './MatteAction';
import {createSubmissionGate} from './submissionGate';
import {NativeDestinationMealPicker} from './NativeDestinationMealPicker';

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
 const [days,setDays]=useState<string[]>(mode==='move'?[sourceDay]:[]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const [mealPickerOpen,setMealPickerOpen]=useState(false);
 const [saving,setSaving]=useState(false),[error,setError]=useState('');
 const gate=useRef(createSubmissionGate());
 const anchorRef=useRef<View>(null);
 const copy=mode==='copy';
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
  selectedMeals.length+' meals';
 // Web/Android retain the existing anchored FloatingModal. iOS presents
 // its picker natively from the field, not a nested React Native Modal.
 const picker=<FloatingModal visible={Platform.OS!=='ios'&&visible&&mealPickerOpen} onClose={()=>setMealPickerOpen(false)}
   placement="anchored" anchorRef={anchorRef} title={copy?'Select Meals':'Select a Meal'}
   estimatedHeight={Math.min(310,65+mealOptions.length*46)} scrollContent={mealOptions.length>5}
   testID="destination-meal-floating-picker">
   <View style={{gap:2}}>
    {mealOptions.map(value=>{
     const selected=selectedMeals.includes(value);
     return <MatteAction kind="selection" surface="floating" feedback="darken" pressMode={copy?'selection':'tap'} key={value} testID={'destination-meal-'+value}
      accessibilityRole="button" label={'Choose destination '+value}
      accessibilityState={{selected}} onPress={()=>toggleMeal(value)}
      style={{minHeight:46,borderRadius:radii.floatingOption,paddingHorizontal:11,
       flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
      <Text numberOfLines={2} style={{flex:1,fontSize:14,fontWeight:selected?'600':'400',
       color:colors.ink}}>{value}</Text>
      {selected&&<Check size={18} color={colors.accent}/>}
     </MatteAction>;
    })}
   </View>
  </FloatingModal>;
 return <>
  <FixedModal visible={visible} onDismissComplete={onDismissComplete} title={title}
   onClose={()=>{if(gate.current.locked)return;setMealPickerOpen(false);onClose();}}
   onConfirm={confirm} confirmDisabled={!valid||saving}
   confirmLabel={copy?'Confirm copy':'Confirm move'} dismissLabel="Close destinations"
   testID="meal-destination-fixed-modal">
   <View style={{width:'100%',maxWidth:480,alignSelf:'center',gap:spacing.md}}>
    <View testID="destination-calendar-card" style={{...fixedModalCardSurface,
     borderRadius:radii.card,padding:spacing.sm}}>
     <DateCalendar multiple={copy} selectedDays={days} initialDay={sourceDay}
      onChange={nextDays=>{setError('');setDays(nextDays);}}/>
    </View>
    <View testID="destination-meal-group" style={{gap:spacing.xs}}>
     <View style={{minHeight:48,flexDirection:'row',
      alignItems:'center',justifyContent:'space-between',gap:spacing.sm}}>
      <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Destination</Text>
      {Platform.OS==='ios'?
       <NativeDestinationMealPicker selectedTitle={selectedTitle??'Choose Meals'}
        selectedMeals={selectedMeals} options={mealOptions}
        multiple={copy} onSelect={toggleMeal}/>:
       <View ref={anchorRef} collapsable={false}>
        <MatteAction kind="row" immediate label="Select destination meal"
         accessibilityState={{expanded:mealPickerOpen}}
         onPress={()=>setMealPickerOpen(true)}
         style={{minWidth:158,height:44,flexDirection:'row',gap:8,
          alignItems:'center',justifyContent:'flex-end'}}>
         <Text numberOfLines={1} style={{maxWidth:135,fontSize:15.5,
          fontWeight:'500',color:colors.ink}}>{selectedTitle}</Text>
         <ChevronsUpDown size={17} color={colors.muted}/>
        </MatteAction>
       </View>}
     </View>
     <Text testID="destination-count" numberOfLines={2}
      style={{fontSize:12.5,color:error?colors.danger:colors.muted,minHeight:18,marginTop:spacing.xs}}
       accessibilityRole={error?'alert':undefined}>{error||summary}</Text>
    </View>
   </View>
  </FixedModal>
  {Platform.OS!=='ios'&&picker}

 </>;
}
