import {useEffect,useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {DateCalendar} from './DateCalendar';
import {LogTaskTotal} from './LogTaskSummary';
import {MealChoiceField} from './MealChoiceField';
import {updateMealSelection} from './mealSelection';
import {createSubmissionGate} from './submissionGate';
import {colors,spacing} from './tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
/** Copy the existing source day's entries, with an optional source-meal
 * filter. Every selected entry retains its original meal on every date.
 */
export function CopyDaySheet({visible,sourceDay,entries,onClose,onCopy,onDismissComplete}:{
 visible:boolean;sourceDay:string;entries:LogEntry[];onClose:()=>void;
 onCopy:(days:string[],sourceMeals:Meal[])=>void|Promise<void>;
 onDismissComplete?:()=>void;
}){
 const available=meals.filter(meal=>entries.some(entry=>entry.meal===meal));
 const [selectedDays,setSelectedDays]=useState<string[]>([]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>(()=>available);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const [scrollRequest,setScrollRequest]=useState(0);
 const [monthYearChooserOpen,setMonthYearChooserOpen]=useState(false);
 const gate=useRef(createSubmissionGate());
 useEffect(()=>{if(!visible)setMonthYearChooserOpen(false);},[visible]);
 const source=entries.filter(entry=>selectedMeals.includes(entry.meal));
 const count=selectedDays.length*source.length;
 const confirm=async()=>{
  if(!count||gate.current.locked)return;
  setSaving(true);setError('');
  try{await gate.current.run(()=>onCopy([...selectedDays].sort(),[...selectedMeals]));}
  catch{setError('Could not copy the selected meals. Try again.');}
  finally{setSaving(false);}
 };
 const selectMeal=(meal:Meal,nextSelected:boolean)=>{
  setError('');
  setSelectedMeals(current=>updateMealSelection(current,available,meal,nextSelected,true));
 };
 return <FixedModal contentScrollEnabled={!monthYearChooserOpen} scrollToEndSignal={scrollRequest} visible={visible} title="Copy Day"
  onClose={()=>{if(!gate.current.locked)onClose();}}
  onDismissComplete={onDismissComplete} onConfirm={confirm}
  confirmDisabled={!count||saving} confirmLabel="Confirm Copy Day"
  dismissLabel="Cancel" testID="logs-copy-day-modal">
  <View testID="copy-day-task-content" style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={visible?'open':'closed'} multiple initialDay={sourceDay} selectedDays={selectedDays}
    onMonthYearChooserChange={setMonthYearChooserOpen} onChange={days=>{setError('');setSelectedDays(days);}}/>
   <MealChoiceField label="Source Meals" options={available} selected={selectedMeals}
    visible={visible} multiple onSelect={selectMeal}
    testID="copy-day-source-meal-selection"/>
   <View testID="copy-day-food-preview" style={{width:'100%'}}>
    <LogTaskTotal entries={source} onExpand={()=>setScrollRequest(n=>n+1)}/>
    {error?<Text accessibilityRole="alert"
     style={{color:colors.danger,fontSize:12}}>{error}</Text>:null}
   </View>
  </View>
 </FixedModal>;
}
