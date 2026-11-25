import React,{useMemo,useRef,useState} from 'react';
import {Text,View} from 'react-native';
import {makeNutrients} from '../domain/logic';
import {entryMeasureUnit,entryReferenceAmount,gramsToMeasured,measuredToGrams,numberText,parsePortion,type MeasureUnit} from '../domain/servingAmount';
import {nutrientKeys,type Food,type LogEntry,type Meal} from '../domain/types';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {FoodDetailsContent} from './FoodDetailsContent';
import {colors,spacing} from './tokens';
/** Only use volume when the original food has an explicit usable density.
 * A missing density is not permission to treat one milliliter as one gram. */
export function loggedMeasureUnit(entry:LogEntry):MeasureUnit{
 return entryMeasureUnit(entry)==='mL'&&entry.gramsPerMl!==undefined&&
  Number.isFinite(entry.gramsPerMl)&&entry.gramsPerMl>0?'mL':'g';
}
function validDay(day:string){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
 const parsed=new Date(day+'T12:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===day;
}
export function FoodDetailsSheet({entry,onClose,onSave}:{
 entry:LogEntry|null;onClose:()=>void;onSave:(updated:LogEntry)=>void|Promise<void>;
}){
 const sheet=useFixedModalRetention(entry);
 if(!sheet.value)return null;
 const original=sheet.value;
 // Preserve the original log snapshot during iOS exit; remount for a different log.
 return <EditFood key={original.id+'-'+original.grams+'-'+original.date+'-'+original.meal}
  original={original} visible={sheet.visible} onDismissComplete={sheet.onDismissComplete}
  onClose={onClose} onSave={onSave}/>;
}
function EditFood({original,visible,onDismissComplete,onClose,onSave}:{
 original:LogEntry;visible:boolean;onDismissComplete:()=>void;
 onClose:()=>void;onSave:(updated:LogEntry)=>void|Promise<void>;
}){
 const unit=loggedMeasureUnit(original);
 const initialAmount=numberText(gramsToMeasured(original.grams,unit,original.gramsPerMl));
 const [amount,setAmount]=useState(initialAmount);
 const [meal,setMeal]=useState<Meal>(original.meal);
 const [date,setDate]=useState(original.date);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const savePending=useRef(false);
 const numeric=parsePortion(amount);
 const grams=numeric===parsePortion(initialAmount)?original.grams:measuredToGrams(numeric,unit,original.gramsPerMl);
 const valid=amount.trim()!==''&&Number.isFinite(numeric)&&numeric>0&&
  Number.isFinite(grams)&&grams>0&&grams<=5000;
 const dirty=valid?Math.abs(grams-original.grams)>.000001||meal!==original.meal||date!==original.date:
  amount!==numberText(gramsToMeasured(original.grams,unit,original.gramsPerMl))||
  meal!==original.meal||date!==original.date;
 // Derive a per-100 g basis strictly from the saved snapshot, never today's catalog.
 const food=useMemo<Food>(()=>({
  id:original.foodId,name:original.foodName,subtitle:'Saved logged food snapshot',
  source:'Logged food snapshot',sourceUrl:'',barcode:null,
  measureUnit:unit,gramsPerMl:original.gramsPerMl,quantityGrams:original.quantityGrams,
  defaultLogAmount:entryReferenceAmount(original,unit),composition:original.composition,
  per100:Object.fromEntries(nutrientKeys.map(key=>[key,original.nutrients[key]==null?null:
   original.nutrients[key]!*100/original.grams])) as Food['per100']
 }),[original,unit]);
 async function save(){
  if(savePending.current)return;
  if(!valid){setError('Enter a valid amount up to 5000 g equivalent.');return;}
  if(!validDay(date)){setError('Choose a valid date.');return;}
  savePending.current=true;setSaving(true);setError('');
  try{await onSave({...original,grams,meal,date,nutrients:grams===original.grams?original.nutrients:makeNutrients(food,grams),
    measureUnit:unit,referenceAmount:entryReferenceAmount(original,unit)});}
  catch{setError('Could not save this edit. Try again.');}
  finally{savePending.current=false;setSaving(false);}
 }
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} title="Edit Food" onClose={()=>{if(!savePending.current)onClose();}} onConfirm={save}
  dirty={dirty} confirmDisabled={!valid||!validDay(date)||saving} testID="food-details-fixed-modal">
  <View style={{gap:spacing.sm,paddingBottom:spacing.sm}}>
   <FoodDetailsContent food={food} amount={amount} reference={entryReferenceAmount(original,unit)}
    onAmountChange={value=>{setAmount(value);setError('');}}
    context={{day:date,meal,onDayChange:setDate,onMealChange:setMeal}} summaryTestID="food-details-original-name"/>
   {error&&<Text accessibilityRole="alert" style={{fontSize:13,color:colors.danger}}>{error}</Text>}
  </View>
 </FixedModal>;
}
