import React,{useMemo,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {foodCatalog} from '../data/catalog';
import {makeEntry,makeNutrients} from '../domain/logic';
import {amountTextForGrams,entryServingGrams,gramsFromAmount,type AmountMode} from '../domain/servingAmount';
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

/** The log entry is authoritative for grams, source nutrients and historical serving basis. */
export function FoodDetailsSheet({entry,onClose,onSave}:{entry:LogEntry|null;
 onClose:()=>void;onSave:(updated:LogEntry)=>void}){
 const [snapshot,setSnapshot]=useState<LogEntry|null>(entry);
 const [mode,setMode]=useState<AmountMode>('quantity');
 const [exactGrams,setExactGrams]=useState(entry?.grams??100);
 const [amount,setAmount]=useState(entry?amountTextForGrams('quantity',entry.grams,entryServingGrams(entry)):'1');
 const [meal,setMeal]=useState<Meal>(entry?.meal??'Breakfast');
 const [date,setDate]=useState(entry?.date??''),[error,setError]=useState('');
 const identity=entry?[entry.id,entry.grams,entry.date,entry.meal,entry.servingGrams??''].join('|'):null;
 const [draftIdentity,setDraftIdentity]=useState(identity);
 // Keep the exit animation mounted while resetting draft fields for a different entry.
 if(identity!==draftIdentity){
  setDraftIdentity(identity);
  if(entry){
   setSnapshot(entry);setMode('quantity');setExactGrams(entry.grams);
   setAmount(amountTextForGrams('quantity',entry.grams,entryServingGrams(entry)));
   setMeal(entry.meal);setDate(entry.date);setError('');
  }
 }
 const source=useMemo(()=>{
  if(!snapshot)return 'Saved food snapshot';
  return foodCatalog.find(item=>item.id===snapshot.foodId)?.source??'Saved food snapshot';
 },[snapshot]);
 const basis=snapshot?entryServingGrams(snapshot):100;
 const food=useMemo<Food|null>(()=>{
  if(!snapshot)return null;
  // Never reprice nutritional values from a newer catalog or fabricate unknowns.
  const per100=Object.fromEntries(nutrientKeys.map(key=>[key,
   snapshot.nutrients[key]===null?null:snapshot.nutrients[key]!*100/snapshot.grams])) as Food['per100'];
  return {id:snapshot.foodId,name:snapshot.foodName,subtitle:'Logged snapshot',source,
   sourceUrl:'',barcode:null,per100,servingGrams:entryServingGrams(snapshot)};
 },[snapshot,source]);
 const numeric=Number(amount);
 // Exact grams remain canonical across mode toggles, even for repeating decimal serving ratios.
 const total=exactGrams;
 const valid=amount.trim()!==''&&Number.isFinite(numeric)&&numeric>0&&
  Number.isFinite(total)&&total>0&&total<=5000;
 const nutrients=food&&valid?makeNutrients(food,total):snapshot?.nutrients;
 const dirty=Boolean(snapshot&&(Math.abs(total-snapshot.grams)>.000001||meal!==snapshot.meal||date!==snapshot.date));
 function changeMode(next:AmountMode){
  if(next===mode)return;
  // Express the exact same food weight in the newly selected representation.
  setAmount(valid?amountTextForGrams(next,total,basis):'');
  setMode(next);setError('');
 }
 function save(){
  if(!snapshot||!food)return;
  if(!valid){setError('Enter a valid amount between 0 and 5000 g.');return;}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date+'T12:00:00Z'))||
   new Date(date+'T12:00:00Z').toISOString().slice(0,10)!==date){
   setError('Choose a valid date.');return;
  }
  try{onSave(makeEntry(food,total,meal,date,snapshot.id,snapshot.createdAt));}
  catch(cause){setError(cause instanceof Error?cause.message:'Unable to save changes.');}
 }
 return <FixedModal visible={entry!==null} title="Food Details" onClose={onClose}
  onConfirm={save} dirty={dirty} testID="food-details-fixed-modal">
  {snapshot&&<View style={{gap:spacing.md}}>
   <View style={{...flatCardSurface,padding:spacing.base,gap:7}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>{snapshot.foodName}</Text>
    <Text style={{fontSize:12,color:colors.muted}}>
     {source} · Saved serving basis: {displayNumber(basis)} g
    </Text>
    <View style={{flexDirection:'row',alignItems:'baseline',justifyContent:'space-between',gap:10}}>
     <Text style={{fontSize:12,color:colors.muted}}>For this amount</Text>
     <Text testID="food-details-calories" style={{fontSize:16,fontWeight:'700',color:colors.ink}}>
      {valid?displayNumber(nutrients?.calories):'—'} kcal
     </Text>
    </View>
   </View>
   <View style={{...flatCardSurface,padding:spacing.base,gap:spacing.md}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Amount</Text>
     <Text testID="food-details-serving-basis" style={{fontSize:12,color:colors.muted}}>
      1 serving = {displayNumber(basis)} g
     </Text>
    </View>
    <View style={{flexDirection:'row',gap:spacing.sm}}>
     {(['quantity','weight'] as AmountMode[]).map(next=><Pressable key={next}
      testID={'food-details-mode-'+next} accessibilityRole="button"
      accessibilityLabel={next==='quantity'?'Quantity':'Weight (g)'}
      accessibilityState={{selected:mode===next}} onPress={()=>changeMode(next)}
      style={{flex:1,minHeight:42,borderRadius:21,alignItems:'center',justifyContent:'center',
       backgroundColor:mode===next?'rgba(157,162,171,.24)':'rgba(221,224,227,.45)'}}>
      <Text style={{fontSize:13,fontWeight:mode===next?'700':'500',color:colors.ink}}>
       {next==='quantity'?'Quantity':'Weight (g)'}
      </Text>
     </Pressable>)}
    </View>
    <View style={{flexDirection:'row',alignItems:'flex-end',gap:spacing.md}}>
     <View style={{flex:1}}>
      <Field label={mode==='quantity'?'Quantity':'Weight (g)'} testID="food-details-amount"
       value={amount} onChangeText={value=>{setAmount(value);
        setExactGrams(gramsFromAmount(mode,Number(value),basis));setError('');}}
       keyboardType="decimal-pad"/>
     </View>
     <View style={{minWidth:95,paddingBottom:11,alignItems:'flex-end',gap:4}}>
      <Text style={{fontSize:11,color:colors.muted}}>Equivalent</Text>
      <Text testID="food-details-equivalent" style={{fontSize:14,fontWeight:'600',color:colors.ink}}>
       {valid?mode==='quantity'?displayNumber(total)+' g':
        amountTextForGrams('quantity',total,basis)+' servings':'—'}
      </Text>
     </View>
    </View>
   </View>
   <View style={{...flatCardSurface,paddingHorizontal:spacing.base,paddingVertical:4}}>
    <SelectDropdown compact label="Meal" testID="food-details-meal" value={meal}
     options={MEALS} onChange={setMeal}/>
    <View style={{height:1,backgroundColor:colors.line,marginHorizontal:1}}/>
    <DatePickerField compact value={date} onChange={setDate}/>
   </View>
   {error&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
   {nutrients&&<NutritionFacts nutrients={nutrients} source={source} showExplanation={false}/>}
   <Text style={{color:colors.muted,fontSize:11,lineHeight:16,marginBottom:4}}>
    Missing nutrients stay unreported, not zero. The food's original logged nutrient snapshot is preserved.
   </Text>
  </View>}
 </FixedModal>;
}
