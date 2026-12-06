import {useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {DateSelectionField} from './FormDropdowns';
import {LogTaskTotal,useLogTaskDraft} from './LogTaskSummary';
import {MealChoiceField} from './MealChoiceField';
import {updateMealSelection} from './mealSelection';
import {colors,spacing} from './tokens';
import {createSubmissionGate} from './submissionGate';

const defaultMeals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
type Props={
 mode:'copy'|'move';sourceMeal:Meal;sourceDay:string;single:boolean;
 sourceEntries:LogEntry[];visible?:boolean;onDismissComplete?:()=>void;
 mealOptions?:readonly Meal[];initialDestinationDay?:string;
 onClose:()=>void;onCopy?:(days:string[],meals:Meal[],entries:LogEntry[])=>void|Promise<void>;
 onMove?:(day:string,meal:Meal,entries:LogEntry[])=>void|Promise<void>;
};
/** Copy Food and Copy Meal both have a true destination selector.
 * Move selects one destination; Copy supports multiple destination meals.
 */
export function MealDestinationSheet({mode,sourceMeal,sourceDay,single,sourceEntries,
 visible=true,onDismissComplete,mealOptions=defaultMeals,initialDestinationDay,onClose,onCopy,onMove}:Props){
 const copy=mode==='copy';
 const [days,setDays]=useState<string[]>(copy?(initialDestinationDay?[initialDestinationDay]:[]):[sourceDay]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const [saving,setSaving]=useState(false),[error,setError]=useState('');
 const gate=useRef(createSubmissionGate());
 const draft=useLogTaskDraft(sourceEntries);
 const count=draft.entries.length;
 const chosenDay=days[0]??sourceDay,chosenMeal=selectedMeals[0]??sourceMeal;
 const copies=count*days.length*selectedMeals.length;
 const valid=draft.valid&&(copy?copies>0:chosenDay!==sourceDay||chosenMeal!==sourceMeal);
 const destinationChanged=copy?days.length!==(initialDestinationDay?1:0)||!!initialDestinationDay&&chosenDay!==initialDestinationDay:chosenDay!==sourceDay;
 const dirty=draft.dirty||destinationChanged||selectedMeals.length!==1||chosenMeal!==sourceMeal;
 const title=initialDestinationDay?'Confirm '+sourceMeal:(copy?'Copy ':'Move ')+(single?'Food':sourceMeal);
 const close=()=>{if(!gate.current.locked)onClose();};
 const confirm=async()=>{
  if(!valid||gate.current.locked)return;
  setSaving(true);setError('');
  try{
   await gate.current.run(()=>copy?
    onCopy?.([...days].sort(),[...selectedMeals],draft.entries):onMove?.(chosenDay,chosenMeal,draft.entries));
  }catch{setError(copy?'Could not copy entries. Try again.':'Could not move entries. Try again.');}
  finally{setSaving(false);}
 };
 const selectMeal=(meal:Meal,nextSelected:boolean)=>{
  setError('');
  setSelectedMeals(previous=>updateMealSelection(previous,mealOptions,meal,nextSelected,copy));
 };
 return <FixedModal visible={visible}
  onDismissComplete={onDismissComplete} title={title}
  onClose={close} onConfirm={confirm} dirty={dirty?true:undefined} dismissDisabled={saving} confirmDisabled={!valid||saving}
  confirmLabel={copy?'Confirm copy':'Confirm move'} dismissLabel="Cancel"
  testID="meal-destination-fixed-modal">
  <View testID="meal-bottom-task-content" style={{width:'100%',gap:spacing.sm}} pointerEvents={saving?'none':'auto'}>
   <LogTaskTotal items={draft.items} overall={draft.overall}
    feedback={error?<View testID="task-accessory" style={{width:'100%'}}>
    {error?<Text accessibilityRole="alert" style={{fontSize:12,color:colors.danger}}>
     {error}</Text>:null}
   </View>:null}>
     <DateSelectionField selectedDays={days} initialDay={initialDestinationDay??sourceDay} multiple={copy}
      groupIndex={0} onChange={next=>{setDays(next);setError('');}}/>
     <MealChoiceField label="Destination" options={mealOptions} selected={selectedMeals}
      visible={visible} multiple={copy} onSelect={selectMeal} groupIndex={1}
      testID="destination-selection-field"/>
   </LogTaskTotal>
  </View>
 </FixedModal>;
}
