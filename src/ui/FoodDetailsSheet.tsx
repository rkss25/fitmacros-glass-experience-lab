import React,{useMemo,useRef,useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {makeNutrients} from '../domain/logic';
import {entryMeasureUnit,gramsToMeasured,measuredToGrams,numberText,type MeasureUnit} from '../domain/servingAmount';
import {nutrientKeys,type Food,type LogEntry,type Meal} from '../domain/types';
import {FixedModal,useFixedModalRetention} from './ModalPresentation';
import {SelectDropdown,DatePickerField} from './FormDropdowns';
import {NutritionFacts} from './NutritionFacts';
import {displayNumber} from './metricMath';
import {colors,fixedModalCardSurface,spacing,typography} from './tokens';
import {NutrientStrip} from './NutrientIcons';

const MEALS:{value:Meal;label:string}[]=[
 {value:'Breakfast',label:'Breakfast'},{value:'Lunch',label:'Lunch'},
 {value:'Dinner',label:'Dinner'},{value:'Snack',label:'Snack'}
];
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
 const [amount,setAmount]=useState(()=>numberText(gramsToMeasured(original.grams,unit,original.gramsPerMl)));
 const [meal,setMeal]=useState<Meal>(original.meal);
 const [date,setDate]=useState(original.date);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const savePending=useRef(false);
 const numeric=Number(amount);
 const grams=measuredToGrams(numeric,unit,original.gramsPerMl);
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
  per100:Object.fromEntries(nutrientKeys.map(key=>[key,original.nutrients[key]==null?null:
   original.nutrients[key]!*100/original.grams])) as Food['per100']
 }),[original,unit]);
 const nutrients=valid?makeNutrients(food,grams):original.nutrients;
 async function save(){
  if(savePending.current)return;
  if(!valid){setError('Enter a valid amount up to 5000 g equivalent.');return;}
  if(!validDay(date)){setError('Choose a valid date.');return;}
  savePending.current=true;setSaving(true);setError('');
  try{await onSave({...original,grams,meal,date,nutrients:{...makeNutrients(food,grams)},
    measureUnit:unit});}
  catch{setError('Could not save this edit. Try again.');}
  finally{savePending.current=false;setSaving(false);}
 }
 const currentSummary=valid?displayNumber(nutrients.calories):'—';
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} title="Edit Food" onClose={()=>{if(!savePending.current)onClose();}} onConfirm={save}
  dirty={dirty} confirmDisabled={!valid||saving} testID="food-details-fixed-modal">
  <View style={{gap:spacing.sm,paddingBottom:spacing.sm}}>
   <View style={{...fixedModalCardSurface,padding:spacing.md,gap:spacing.sm}}>
    <Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.muted}}>As Logged</Text>
    <Text testID="food-details-original-name" style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>
     {original.foodName}
    </Text>
    <Text style={{fontSize:typography.caption,color:colors.muted}}>
     {displayNumber(original.grams)} g · {original.meal} · {original.date}
    </Text>
    <NutrientStrip nutrients={original.nutrients} compact/>
    <Text style={{fontSize:typography.micro,color:colors.muted}}>
     Original nutrient values are preserved from this logged entry.
    </Text>
   </View>
   <View style={{...fixedModalCardSurface,padding:spacing.md,gap:spacing.sm}}>
    <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>Portion &amp; Meal</Text>
    <View style={{flexDirection:'row',alignItems:'center',gap:spacing.md}}>
     <View style={{flex:1,gap:5}}>
      <Text style={{fontSize:typography.secondary,color:colors.ink,fontWeight:'500'}}>
       {unit==='mL'?'Volume (mL)':'Weight (g)'}
      </Text>
      <TextInput testID="food-details-amount"
       accessibilityLabel={unit==='mL'?'Volume (mL)':'Weight (g)'}
       value={amount} onChangeText={v=>{setAmount(v);setError('');}} keyboardType="decimal-pad"
       style={{minHeight:46,paddingHorizontal:13,fontSize:typography.section,color:colors.ink,
        backgroundColor:colors.paper,borderRadius:13}}/>
     </View>
     <View style={{alignItems:'flex-end',gap:spacing.xs}}>
      <Text style={{fontSize:typography.caption,color:colors.muted}}>Calories</Text>
      <Text testID="food-details-calories" style={{fontSize:typography.section,fontWeight:'700',color:colors.ink}}>
       {currentSummary} kcal
      </Text>
     </View>
    </View>
    <NutrientStrip nutrients={nutrients} compact/>
    <SelectDropdown compact label="Meal" value={meal} options={MEALS} onChange={setMeal}
     testID="food-details-meal"/>
    <DatePickerField compact value={date} onChange={setDate}/>
   </View>
   {error&&<Text accessibilityRole="alert" style={{fontSize:typography.secondary,color:colors.danger}}>{error}</Text>}
   <View style={{...fixedModalCardSurface,padding:spacing.md,gap:spacing.sm}}>
    <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>
     Detailed Macro &amp; Micro Nutrients
    </Text>
    <Text style={{fontSize:typography.caption,color:colors.muted}}>Nutrients for the edited portion</Text>
    <NutritionFacts nutrients={nutrients} source="Saved logged food snapshot" showExplanation={false}/>
   </View>
  </View>
 </FixedModal>;
}
