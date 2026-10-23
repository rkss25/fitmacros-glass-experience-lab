import React,{useMemo,useState} from 'react';
import {Pressable,Text,TextInput,View} from 'react-native';
import {foodCatalog} from '../data/catalog';
import {makeEntry,makeNutrients} from '../domain/logic';
import {entryMeasureUnit,entryServingGrams,gramsFromAmount,gramsToMeasured,
 measuredToGrams,numberText,type AmountMode} from '../domain/servingAmount';
import {nutrientKeys,type Food,type LogEntry,type Meal} from '../domain/types';
import {FixedModal} from './ModalPresentation';
import {SelectDropdown,DatePickerField} from './FormDropdowns';
import {NutritionFacts} from './NutritionFacts';
import {displayNumber} from './metricMath';
import {colors,flatCardSurface,spacing} from './tokens';
import {NutrientStrip} from './NutrientIcons';

const MEALS:{value:Meal;label:string}[]=[
 {value:'Breakfast',label:'Breakfast'},{value:'Lunch',label:'Lunch'},
 {value:'Dinner',label:'Dinner'},{value:'Snack',label:'Snack'}
];

/** Entry nutrients and measurements are historical snapshots, not live catalogue values. */
export function FoodDetailsSheet({entry,onClose,onSave}:{entry:LogEntry|null;
 onClose:()=>void;onSave:(updated:LogEntry)=>void}){
 const [snapshot,setSnapshot]=useState<LogEntry|null>(entry);
 const [mode,setMode]=useState<AmountMode>('weight');
 const [exactGrams,setExactGrams]=useState(entry?.grams??100);
 const [amount,setAmount]=useState(entry?numberText(gramsToMeasured(entry.grams,
  entryMeasureUnit(entry),entry.gramsPerMl)):'100');
 const [meal,setMeal]=useState<Meal>(entry?.meal??'Breakfast');
 const [date,setDate]=useState(entry?.date??''),[error,setError]=useState('');
 const identity=entry?[entry.id,entry.grams,entry.date,entry.meal,
  entry.measureUnit??'g',entry.quantityGrams??'',entry.gramsPerMl??''].join('|'):null;
 const [draftIdentity,setDraftIdentity]=useState(identity);
 if(identity!==draftIdentity){
  setDraftIdentity(identity);
  if(entry){
   setSnapshot(entry);setMode('weight');setExactGrams(entry.grams);
   setAmount(numberText(gramsToMeasured(entry.grams,entryMeasureUnit(entry),entry.gramsPerMl)));
   setMeal(entry.meal);setDate(entry.date);setError('');
  }
 }
 const catalog=useMemo(()=>snapshot?foodCatalog.find(item=>item.id===snapshot.foodId):undefined,[snapshot]);
 const source=catalog?.source??'Saved food snapshot';
 const unit=snapshot?entryMeasureUnit(snapshot):'g';
 const countBasis=snapshot?.quantityGrams;
 const food=useMemo<Food|null>(()=>{
  if(!snapshot)return null;
  const per100=Object.fromEntries(nutrientKeys.map(key=>[key,
   snapshot.nutrients[key]===null?null:snapshot.nutrients[key]!*100/snapshot.grams])) as Food['per100'];
  return {id:snapshot.foodId,name:snapshot.foodName,subtitle:'Logged snapshot',source,
   sourceUrl:'',barcode:null,per100,quantityGrams:countBasis,
   measureUnit:unit,gramsPerMl:snapshot.gramsPerMl};
 },[snapshot,source,countBasis,unit]);
 const numeric=Number(amount);
 const total=exactGrams;
 const valid=amount.trim()!==''&&Number.isFinite(numeric)&&numeric>0&&
  Number.isFinite(total)&&total>0&&total<=5000;
 const nutrients=food&&valid?makeNutrients(food,total):snapshot?.nutrients;
 const dirty=Boolean(snapshot&&(Math.abs(total-snapshot.grams)>.000001||
  meal!==snapshot.meal||date!==snapshot.date));
 function changeMode(next:AmountMode){
  if(next===mode||!snapshot)return;
  if(next==='quantity'&&!(countBasis&&countBasis>0))return;
  const nextAmount=next==='quantity'?total/entryServingGrams(snapshot):
   gramsToMeasured(total,unit,snapshot.gramsPerMl);
  setAmount(valid?numberText(nextAmount):'');
  setMode(next);setError('');
 }
 function updateAmount(value:string){
  setAmount(value);setError('');
  setExactGrams(mode==='quantity'?gramsFromAmount(mode,Number(value),countBasis??100):
   measuredToGrams(Number(value),unit,snapshot?.gramsPerMl));
 }
 function save(){
  if(!snapshot||!food)return;
  if(!valid){setError('Enter a valid amount up to 5000 g equivalent.');return;}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date+'T12:00:00Z'))||
   new Date(date+'T12:00:00Z').toISOString().slice(0,10)!==date){
   setError('Choose a valid date.');return;
  }
  try{onSave(makeEntry(food,total,meal,date,snapshot.id,snapshot.createdAt));}
  catch(cause){setError(cause instanceof Error?cause.message:'Unable to save changes.');}
 }
 const equivalent=valid?(mode==='quantity'?displayNumber(gramsToMeasured(total,unit,snapshot?.gramsPerMl))+' '+unit:
  countBasis?numberText(total/countBasis)+' pieces':null):null;
 return <FixedModal visible={entry!==null} title="Food Details" onClose={onClose}
  onConfirm={save} dirty={dirty} testID="food-details-fixed-modal">
  {snapshot&&<View style={{gap:spacing.sm,paddingBottom:spacing.sm}}>
   <View style={{...flatCardSurface,padding:spacing.md,gap:8}}>
    <View style={{gap:3}}>
     <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>{snapshot.foodName}</Text>
     <Text style={{fontSize:11,color:colors.muted}} numberOfLines={2}>
      {catalog?.curated?'fitmacros curated · ':''}{catalog?.preparation==='raw'?'Raw · ':''}{source}
     </Text>
    </View>
    <View style={{height:1,backgroundColor:colors.line}}/>
    {countBasis&&<View style={{flexDirection:'row',gap:spacing.sm}}>
     {(['weight','quantity'] as AmountMode[]).map(next=><Pressable key={next}
      testID={'food-details-mode-'+next} accessibilityRole="button"
      accessibilityLabel={next==='weight'?(unit==='mL'?'Volume (mL)':'Weight (g)'):'Quantity'}
      accessibilityState={{selected:mode===next}} onPress={()=>changeMode(next)}
      style={{minHeight:40,flex:1,borderRadius:20,alignItems:'center',justifyContent:'center',
       backgroundColor:mode===next?'rgba(157,162,171,.24)':'rgba(221,224,227,.42)'}}>
      <Text style={{fontSize:13,fontWeight:mode===next?'600':'400',color:colors.ink}}>
       {next==='quantity'?'Quantity':unit==='mL'?'Volume (mL)':'Weight (g)'}
      </Text>
     </Pressable>)}
    </View>}
    <View style={{flexDirection:'row',alignItems:'center',gap:spacing.md}}>
     <View style={{flex:1,gap:5}}>
      <Text style={{fontSize:13,fontWeight:'500',color:colors.ink}}>
       {mode==='quantity'?'Quantity':unit==='mL'?'Volume (mL)':'Weight (g)'}
      </Text>
      <TextInput testID="food-details-amount" accessibilityLabel={mode==='quantity'?'Quantity':unit==='mL'?'Volume (mL)':'Weight (g)'}
       keyboardType="decimal-pad" value={amount} onChangeText={updateAmount}
       style={{backgroundColor:'#FFFFFF',borderRadius:13,minHeight:47,
        fontSize:18,color:colors.ink,paddingHorizontal:13}}/>
     </View>
     <View style={{minWidth:100,alignItems:'flex-end',gap:4}}>
      <Text style={{fontSize:11,color:colors.muted}}>Calories</Text>
      <Text testID="food-details-calories" style={{fontSize:18,fontWeight:'700',color:colors.ink}}>
       {valid?displayNumber(nutrients?.calories):'—'} kcal
      </Text>
      {equivalent&&<Text testID="food-details-equivalent" style={{fontSize:11,color:colors.muted}}>{equivalent}</Text>}
     </View>
    </View>
    {countBasis&&<Text testID="food-details-serving-basis" style={{fontSize:11,color:colors.muted}}>
     Quantity shortcut: 1 piece = {displayNumber(countBasis)} g
    </Text>}
    {nutrients&&<NutrientStrip nutrients={nutrients} compact/>}
   </View>
   <View style={{...flatCardSurface,paddingHorizontal:spacing.md,paddingVertical:1}}>
    <SelectDropdown compact label="Meal" testID="food-details-meal" value={meal}
     options={MEALS} onChange={setMeal}/>
    <View style={{height:1,backgroundColor:colors.line}}/>
    <DatePickerField compact value={date} onChange={setDate}/>
   </View>
   {error&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
   {nutrients&&<NutritionFacts nutrients={nutrients} source={source} showExplanation={false}/>}
  </View>}
 </FixedModal>;
}
