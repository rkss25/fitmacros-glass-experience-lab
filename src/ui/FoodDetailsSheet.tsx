import React,{useMemo,useState} from 'react';
import {Text,View} from 'react-native';
import {foodCatalog} from '../data/catalog';
import {makeEntry,makeNutrients} from '../domain/logic';
import {nutrientKeys,type Food,type LogEntry,type Meal} from '../domain/types';
import {Field} from './kit';
import {FixedModal} from './ModalPresentation';
import {SelectDropdown,DatePickerField} from './FormDropdowns';
import {NutritionFacts} from './NutritionFacts';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';

const MEALS:{value:Meal;label:string}[]=[
 {value:'Breakfast',label:'Breakfast'},{value:'Lunch',label:'Lunch'},
 {value:'Dinner',label:'Dinner'},{value:'Snack',label:'Snack'}
];
const note='fitmacros tracks 37 nutrients. Some values may be unavailable depending on the data source. A dash (—) means a value wasn’t reported or doesn’t apply; it doesn’t mean zero.';

/** Edits existing logged snapshots; custom-food creation remains a separate workflow. */
export function FoodDetailsSheet({entry,onClose,onSave}:{entry:LogEntry|null;
 onClose:()=>void;onSave:(updated:LogEntry)=>void}){
 const [snapshot,setSnapshot]=useState<LogEntry|null>(entry);
 const [servings,setServings]=useState('1'),[weight,setWeight]=useState(entry?String(entry.grams):'100');
 const [meal,setMeal]=useState<Meal>(entry?.meal??'Breakfast');
 const [date,setDate]=useState(entry?.date??''),[error,setError]=useState('');
 // A closed sheet keeps the modal mounted for its exit animation.
 // Synchronize drafts when the selected logged entry changes, never on every render.
 const [draftEntryId,setDraftEntryId]=useState(entry?.id);
 if(entry?.id!==draftEntryId){
  setDraftEntryId(entry?.id);
  if(entry){
   setSnapshot(entry);setServings('1');setWeight(String(entry.grams));
   setMeal(entry.meal);setDate(entry.date);setError('');
  }
 }
 const source=useMemo(()=>{
  if(!snapshot)return 'Saved food snapshot';
  return foodCatalog.find(item=>item.id===snapshot.foodId)?.source??'Saved food snapshot';
 },[snapshot]);
 const food=useMemo<Food|null>(()=>{
  if(!snapshot)return null;
  // Scale from the entry snapshot, not from today's possibly changed catalog.
  const per100=Object.fromEntries(nutrientKeys.map(key=>[key,
   snapshot.nutrients[key]===null?null:snapshot.nutrients[key]!*100/snapshot.grams])) as Food['per100'];
  return {id:snapshot.foodId,name:snapshot.foodName,subtitle:'Logged snapshot',source,
   sourceUrl:'',barcode:null,per100};
 },[snapshot,source]);
 const total=Number(servings)*Number(weight);
 const valid=Number.isFinite(Number(servings))&&Number(servings)>0&&
  Number.isFinite(Number(weight))&&Number(weight)>0&&Number.isFinite(total)&&total>0&&total<=5000;
 const nutrients=food&&valid?makeNutrients(food,total):snapshot?.nutrients;
 const dirty=Boolean(snapshot&&(String(total)!==String(snapshot.grams)||meal!==snapshot.meal||date!==snapshot.date));
 function save(){
  if(!snapshot||!food)return;
  if(!valid){setError('Enter a valid amount between 1 and 5000 g.');return;}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date+'T12:00:00Z'))||
   new Date(date+'T12:00:00Z').toISOString().slice(0,10)!==date){
   setError('Choose a valid date.');return;
  }
  try{onSave(makeEntry(food,total,meal,date,snapshot.id,snapshot.createdAt));}
  catch(cause){setError(cause instanceof Error?cause.message:'Unable to save changes.');}
 }
 return <FixedModal visible={entry!==null} title="Food Details" onClose={onClose}
  onConfirm={save} dirty={dirty} testID="food-details-fixed-modal">
  {snapshot&&<View style={{gap:spacing.base,paddingTop:spacing.xs}}>
   <Text style={{fontSize:20,fontWeight:'600',color:colors.ink}}>{snapshot.foodName}</Text>
   <View style={{...flatCardSurface,padding:spacing.base,gap:spacing.md}}>
    <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>Serving</Text>
    <View style={{flexDirection:'row',gap:spacing.sm}}>
     <View style={{flex:1}}>
      <Field label="Servings" testID="food-details-servings" value={servings}
       onChangeText={setServings} keyboardType="decimal-pad"/>
     </View>
     <View style={{flex:1}}>
      <Field label="Amount per serving (g)" testID="food-details-grams" value={weight}
       onChangeText={setWeight} keyboardType="decimal-pad"/>
     </View>
    </View>
    <Text style={{fontSize:12,color:colors.muted}}>Total {valid?displayNumber(total):'—'} g · g is the documented weight unit for this food.</Text>
    <SelectDropdown label="Meal" testID="food-details-meal" value={meal} options={MEALS}
     onChange={setMeal}/>
    <DatePickerField value={date} onChange={setDate}/>
   </View>
   <View style={{...flatCardSurface,padding:spacing.base,flexDirection:'row',
    justifyContent:'space-between',alignItems:'center'}}>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Calories</Text>
    <Text style={{fontSize:19,fontWeight:'700',color:colors.ink}}>
     {valid?displayNumber(nutrients?.calories):'—'} kcal
    </Text>
   </View>
   {nutrients&&<NutritionFacts nutrients={nutrients} source={source} showExplanation={false}/>}
   {error&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
   <Text style={{color:colors.muted,fontSize:12,lineHeight:19,marginBottom:6}}>{note} Source: {source}.</Text>
  </View>}
 </FixedModal>;
}
