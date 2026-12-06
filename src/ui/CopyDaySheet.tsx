import {useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {DateSelectionField} from './FormDropdowns';
import {LogTaskTotal,useLogTaskDraft} from './LogTaskSummary';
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
 onCopy:(days:string[],sourceMeals:Meal[],entries:LogEntry[])=>void|Promise<void>;
 onDismissComplete?:()=>void;
}){
 const available=meals.filter(meal=>entries.some(entry=>entry.meal===meal));
 const [selectedDays,setSelectedDays]=useState<string[]>([]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>(()=>available);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const gate=useRef(createSubmissionGate());
 const draft=useLogTaskDraft(entries,selectedMeals);
 const count=selectedDays.length*draft.entries.length;
 const confirm=async()=>{
  if(!count||!draft.valid||gate.current.locked)return;
  setSaving(true);setError('');
  try{await gate.current.run(()=>onCopy([...selectedDays].sort(),[...selectedMeals],draft.entries));}
  catch{setError('Could not copy the selected meals. Try again.');}
  finally{setSaving(false);}
 };
 const selectMeal=(meal:Meal,nextSelected:boolean)=>{
  setError('');
  setSelectedMeals(current=>updateMealSelection(current,available,meal,nextSelected,true));
 };
 return <FixedModal visible={visible} title="Copy Day"
  onClose={()=>{if(!gate.current.locked)onClose();}}
  onDismissComplete={onDismissComplete} onConfirm={confirm}
  dirty={draft.dirty||selectedDays.length>0||selectedMeals.length!==available.length?true:undefined} dismissDisabled={saving}
  confirmDisabled={!count||!draft.valid||saving} confirmLabel="Confirm Copy Day"
  dismissLabel="Cancel" testID="logs-copy-day-modal">
  <View testID="copy-day-task-content" style={{width:'100%',gap:spacing.sm}} pointerEvents={saving?'none':'auto'}>
   <LogTaskTotal items={draft.items} overall={draft.overall} groupByMeal
    feedback={error?<View testID="copy-day-food-preview" style={{width:'100%'}}>
    {error?<Text accessibilityRole="alert"
     style={{color:colors.danger,fontSize:12}}>{error}</Text>:null}
   </View>:null}>
     <DateSelectionField multiple initialDay={sourceDay} selectedDays={selectedDays} groupIndex={0}
      onChange={days=>{setError('');setSelectedDays(days);}}/>
     <MealChoiceField label="Source Meals" options={available} selected={selectedMeals}
      visible={visible} multiple onSelect={selectMeal} groupIndex={1}
      testID="copy-day-source-meal-selection"/>
   </LogTaskTotal>
  </View>
 </FixedModal>;
}
