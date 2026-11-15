import {useEffect,useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {DateCalendar} from './DateCalendar';
import {LogTaskTotal} from './LogTaskSummary';
import {MealChoiceField} from './MealChoiceField';
import {updateMealSelection} from './mealSelection';
import {colors,spacing} from './tokens';
import {createSubmissionGate} from './submissionGate';

const defaultMeals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
type Props={
 mode:'copy'|'move';sourceMeal:Meal;sourceDay:string;count:number;single:boolean;
 sourceEntries:LogEntry[];visible?:boolean;onDismissComplete?:()=>void;
 mealOptions?:readonly Meal[];
 onClose:()=>void;onCopy?:(days:string[],meals:Meal[])=>void|Promise<void>;
 onMove?:(day:string,meal:Meal)=>void|Promise<void>;
};
/** Copy Food and Copy Meal both have a true destination selector.
 * Move selects one destination; Copy supports multiple destination meals.
 */
export function MealDestinationSheet({mode,sourceMeal,sourceDay,count,single,sourceEntries,
 visible=true,onDismissComplete,mealOptions=defaultMeals,onClose,onCopy,onMove}:Props){
 const copy=mode==='copy';
 const [days,setDays]=useState<string[]>(copy?[]:[sourceDay]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const [saving,setSaving]=useState(false),[error,setError]=useState('');
 const [scrollRequest,setScrollRequest]=useState(0);
 const [monthYearChooserOpen,setMonthYearChooserOpen]=useState(false);
 const gate=useRef(createSubmissionGate());
 useEffect(()=>{if(!visible)setMonthYearChooserOpen(false);},[visible]);
 const chosenDay=days[0]??sourceDay,chosenMeal=selectedMeals[0]??sourceMeal;
 const copies=count*days.length*selectedMeals.length;
 const valid=count>0&&(copy?copies>0:chosenDay!==sourceDay||chosenMeal!==sourceMeal);
 const title=(copy?'Copy ':'Move ')+(single?'Food':sourceMeal);
 const close=()=>{if(!gate.current.locked)onClose();};
 const confirm=async()=>{
  if(!valid||gate.current.locked)return;
  setSaving(true);setError('');
  try{
   await gate.current.run(()=>copy?
    onCopy?.([...days].sort(),[...selectedMeals]):onMove?.(chosenDay,chosenMeal));
  }catch{setError(copy?'Could not copy entries. Try again.':'Could not move entries. Try again.');}
  finally{setSaving(false);}
 };
 const selectMeal=(meal:Meal,nextSelected:boolean)=>{
  setError('');
  setSelectedMeals(previous=>updateMealSelection(previous,mealOptions,meal,nextSelected,copy));
 };
 return <FixedModal contentScrollEnabled={!monthYearChooserOpen} scrollToEndSignal={scrollRequest} visible={visible}
  onDismissComplete={onDismissComplete} title={title}
  onClose={close} onConfirm={confirm} confirmDisabled={!valid||saving}
  confirmLabel={copy?'Confirm copy':'Confirm move'} dismissLabel="Cancel"
  testID="meal-destination-fixed-modal">
  <View testID="meal-bottom-task-content" style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={visible?'open':'closed'} multiple={copy} selectedDays={days} initialDay={sourceDay}
    onMonthYearChooserChange={setMonthYearChooserOpen} onChange={next=>{setDays(next);setError('');}}/>
   <MealChoiceField label="Destination" options={mealOptions} selected={selectedMeals}
    visible={visible} multiple={copy} onSelect={selectMeal}
    testID="destination-selection-field"/>
   <View testID="task-accessory" style={{width:'100%'}}>
    <LogTaskTotal entries={sourceEntries} onExpand={()=>setScrollRequest(n=>n+1)}/>
    {error?<Text accessibilityRole="alert" style={{fontSize:12,color:colors.danger}}>
     {error}</Text>:null}
   </View>
  </View>
 </FixedModal>;
}
