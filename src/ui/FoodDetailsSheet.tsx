import React,{useRef,useState} from 'react';
import {Text,View} from 'react-native';
import {applyLoggedPortion,loggedMeasureUnit,snapshotFood} from '../domain/confirmationDraft';
export {loggedMeasureUnit} from '../domain/confirmationDraft';
import {entryReferenceAmount,entryPortionDraft,samePortion} from '../domain/servingAmount';
import {type LogEntry,type Meal} from '../domain/types';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {FoodDetailsContent} from './FoodDetailsContent';
import {colors,spacing} from './tokens';
function validDay(day:string){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
 const parsed=new Date(day+'T12:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===day;
}
export function FoodDetailsSheet({entry,onClose,onSave}:{
 entry:LogEntry|null;onClose:()=>void;onSave:(updated:LogEntry|null)=>void|Promise<void>;
}){
 const sheet=useFixedModalRetention(entry);
 if(!sheet.value)return null;
 const original=sheet.value;
 // Preserve the original log snapshot during iOS exit; remount for a different log.
 return <EditFood key={original.id+'-'+original.grams+'-'+original.date+'-'+original.meal+'-'+(original.portion?.serving??'')+'-'+(original.portion?.weight??'')}
  original={original} visible={sheet.visible} onDismissComplete={sheet.onDismissComplete}
  onClose={onClose} onSave={onSave}/>;
}
function EditFood({original,visible,onDismissComplete,onClose,onSave}:{
 original:LogEntry;visible:boolean;onDismissComplete:()=>void;
 onClose:()=>void;onSave:(updated:LogEntry|null)=>void|Promise<void>;
}){
 const unit=loggedMeasureUnit(original);
 const initialPortion=entryPortionDraft(original,unit);
 const [portion,setPortion]=useState(initialPortion);
 const [meal,setMeal]=useState<Meal>(original.meal);
 const [date,setDate]=useState(original.date);
 const [removed,setRemoved]=useState(false);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const savePending=useRef(false);
 const unchanged=samePortion(portion,initialPortion);
 const updated=applyLoggedPortion(original,portion);
 const valid=removed||updated!==null;
 const dirty=removed||!unchanged||meal!==original.meal||date!==original.date;
 const food=snapshotFood(original);
 async function save(){
  if(savePending.current)return;
  if(!valid){setError('Enter a valid amount up to 5000 g equivalent.');return;}
  if(!removed&&!validDay(date)){setError('Choose a valid date.');return;}
  savePending.current=true;setSaving(true);setError('');
  try{await onSave(removed?null:{...updated!,meal,date});}
  catch{setError('Could not save this edit. Try again.');}
  finally{savePending.current=false;setSaving(false);}
 }
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} title="Edit Food" onClose={()=>{if(!savePending.current)onClose();}} onConfirm={save}
  dirty={dirty} dismissDisabled={saving} confirmDisabled={!valid||!removed&&!validDay(date)||saving} testID="food-details-fixed-modal">
  <View style={{gap:spacing.sm,paddingBottom:spacing.sm}} pointerEvents={saving?'none':'auto'}>
   <FoodDetailsContent food={food} portion={portion} reference={entryReferenceAmount(original,unit)}
    onPortionChange={value=>{setPortion(value);setError('');}}
    original={original} removed={removed} onRemove={()=>setRemoved(true)}
    context={{day:date,meal,onDayChange:setDate,onMealChange:setMeal}} summaryTestID="food-details-original-name"/>
   {error&&<Text accessibilityRole="alert" style={{fontSize:13,color:colors.danger}}>{error}</Text>}
  </View>
 </FixedModal>;
}
