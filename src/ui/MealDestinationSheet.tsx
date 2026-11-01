import {useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check,ChevronsUpDown} from 'lucide-react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FloatingModal} from './ModalPresentation';
import {SelectionField} from './SelectionField';
import {DateCalendar} from './DateCalendar';
import {LogTaskTotal,LogTaskSourceDetails} from './LogTaskSummary';
import {colors,spacing,radii} from './tokens';
import {MatteAction} from './MatteAction';
import {createSubmissionGate} from './submissionGate';
import {NativeDestinationMealPicker} from './NativeDestinationMealPicker';

const defaultMeals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
type Props={
 mode:'copy'|'move';sourceMeal:Meal;sourceDay:string;count:number;single:boolean;
 sourceEntries:LogEntry[];visible?:boolean;onDismissComplete?:()=>void;
 mealOptions?:readonly Meal[];
 onClose:()=>void;onCopy?:(days:string[],meals:Meal[])=>void|Promise<void>;
 onMove?:(day:string,meal:Meal)=>void|Promise<void>;
};
/** Same compact calendar and bottom-task geometry for Copy and Move. Bulk
 * Copy retains the source meal; only single-food Copy allows remapping.
 */
export function MealDestinationSheet({mode,sourceMeal,sourceDay,count,single,sourceEntries,
 visible=true,onDismissComplete,mealOptions=defaultMeals,onClose,onCopy,onMove}:Props){
 const copy=mode==='copy',copyAll=copy&&!single;
 const [days,setDays]=useState<string[]>(copy?[]:[sourceDay]);
 const [selectedMeals,setSelectedMeals]=useState<Meal[]>([sourceMeal]);
 const [mealPickerOpen,setMealPickerOpen]=useState(false);
 const [showDetails,setShowDetails]=useState(false);
 const [saving,setSaving]=useState(false),[error,setError]=useState('');
 const gate=useRef(createSubmissionGate());
 const anchorRef=useRef<View>(null);
 const chosenDay=days[0]??sourceDay,chosenMeal=selectedMeals[0]??sourceMeal;
 const actualMeals=copyAll?[sourceMeal]:selectedMeals;
 const copies=count*days.length*actualMeals.length;
 const valid=count>0&&(copy?copies>0:chosenDay!==sourceDay||chosenMeal!==sourceMeal);
 const title=(copy?'Copy ':'Move ')+(single?'Food':sourceMeal);
 const close=()=>{
  if(showDetails){setShowDetails(false);return;}
  if(gate.current.locked)return;
  setMealPickerOpen(false);onClose();
 };
 const confirm=async()=>{
  if(!valid||gate.current.locked)return;
  setMealPickerOpen(false);setSaving(true);setError('');
  try{
   await gate.current.run(()=>copy?
    onCopy?.([...days].sort(),actualMeals):onMove?.(chosenDay,chosenMeal));
  }catch{setError(copy?'Could not copy entries. Try again.':'Could not move entries. Try again.');}
  finally{setSaving(false);}
 };
 const toggleMeal=(value:Meal)=>{
  setError('');
  if(copy)setSelectedMeals(previous=>previous.includes(value)?
   previous.filter(meal=>meal!==value):[...previous,value]);
  else{setSelectedMeals([value]);setMealPickerOpen(false);}
 };
 const selectedTitle=selectedMeals.length===0?'Choose Meals':
  selectedMeals.length===1?selectedMeals[0]:
  selectedMeals.length===mealOptions.length?'All Meals':selectedMeals.length+' meals';

 const picker=<FloatingModal visible={Platform.OS!=='ios'&&visible&&!showDetails&&mealPickerOpen}
  onClose={()=>setMealPickerOpen(false)} placement="anchored" anchorRef={anchorRef}
  estimatedHeight={Math.min(310,65+mealOptions.length*46)}
  scrollContent={mealOptions.length>5} testID="destination-meal-floating-picker">
  <View style={{gap:2}}>
   {mealOptions.map(value=>{
    const selected=selectedMeals.includes(value);
    return <MatteAction kind="selection" surface="floating" feedback="darken"
     pressMode={copy?'selection':'tap'} key={value} testID={'destination-meal-'+value}
     label={'Choose destination '+value} accessibilityState={{selected}}
     onPress={()=>toggleMeal(value)}
     style={{minHeight:46,borderRadius:radii.floatingOption,paddingHorizontal:11,
      flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
     <Text style={{fontSize:14.5,color:colors.ink}}>{value}</Text>
     {selected&&<Check color={colors.accent} size={18}/>}
    </MatteAction>;
   })}
  </View>
 </FloatingModal>;

 return <>
  <FloatingModal variant={showDetails?'default':'bottom-task'} visible={visible}
   onDismissComplete={onDismissComplete} title={showDetails?'Logged Foods':title}
   onClose={close} scrollContent={showDetails}
   onConfirm={showDetails?undefined:confirm} confirmDisabled={!valid||saving}
   confirmLabel={copy?'Confirm copy':'Confirm move'} dismissLabel="Cancel"
   testID="meal-destination-fixed-modal">
   {showDetails?<LogTaskSourceDetails entries={sourceEntries}
    onBack={()=>setShowDetails(false)}/>:
   <View testID="meal-bottom-task-content" style={{width:'100%',gap:spacing.sm}}>
    <DateCalendar multiple={copy} selectedDays={days} initialDay={sourceDay}
     onChange={next=>{setDays(next);setError('');}}/>
    <View testID="task-accessory" style={{height:104,justifyContent:'center'}}>
     {copyAll?
      <LogTaskTotal entries={sourceEntries} onDetails={()=>setShowDetails(true)}/>:
      <SelectionField label="Destination" variant="outline"
       testID="destination-selection-field" compact>
       {Platform.OS==='ios'?
        <NativeDestinationMealPicker selectedTitle={selectedTitle??'Choose Meals'}
         selectedMeals={selectedMeals} options={mealOptions} multiple={copy}
         onSelect={toggleMeal}/>:
        <View ref={anchorRef} collapsable={false}>
         <MatteAction kind="row" immediate label="Select destination meal"
          accessibilityState={{expanded:mealPickerOpen}}
          onPress={()=>setMealPickerOpen(true)}
          style={{minWidth:148,height:44,flexDirection:'row',gap:6,
           alignItems:'center',justifyContent:'flex-end'}}>
          <Text numberOfLines={1} style={{maxWidth:115,fontSize:15.5,
           fontWeight:'500',color:colors.ink}}>{selectedTitle}</Text>
          <ChevronsUpDown size={17} color={colors.muted}/>
         </MatteAction>
        </View>}
      </SelectionField>}
     {error?<Text accessibilityRole="alert" style={{fontSize:12,color:colors.danger}}>
      {error}</Text>:null}
    </View>
   </View>}
  </FloatingModal>
  {Platform.OS!=='ios'&&picker}
 </>;
}
