import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter,useLocalSearchParams} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,makeEntry} from '../src/domain/logic';
import type {Food,Meal} from '../src/domain/types';
import {ChoiceOptions,Field,FormGroupLabel,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {FixedModal} from '../src/ui/ModalPresentation';
import {colors,spacing} from '../src/ui/tokens';
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
export default function ManualFood(){
 useAppearance();
 const router=useRouter(),{addEntry,saveUserFood}=useDemo();
 const {day,meal:mealParam}=useLocalSearchParams<{day?:string;meal?:Meal}>();
 const selectedDay=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:dateKey();
 const [name,setName]=useState(''),[grams,setGrams]=useState('100');
 const [calories,setCalories]=useState(''),[protein,setProtein]=useState('');
 const [carbs,setCarbs]=useState(''),[fat,setFat]=useState('');
 const [meal,setMeal]=useState<Meal>(mealParam??'Breakfast'),[error,setError]=useState('');
 const numbers=[grams,calories,protein,carbs,fat].map(Number);
 const serving=numbers[0]??0;
 const validInput=Boolean(name.trim())&&serving>0&&serving<=5000&&
  numbers.every(value=>Number.isFinite(value)&&value>=0);
 function save(){
  const values=[grams,calories,protein,carbs,fat].map(Number),g=values[0]??0;
  if(!name.trim()||g<=0||g>5000||values.some(v=>!Number.isFinite(v)||v<0)){
   setError('Enter food name, serving weight and valid nonnegative nutrients.');return;
  }
  const factor=100/g,food:Food={id:'manual-'+Date.now(),name:name.trim(),subtitle:'Custom food',
   source:'Manual demo entry',sourceUrl:'',barcode:null,per100:{
    calories:(values[1]??0)*factor,protein:(values[2]??0)*factor,
    carbohydrates:(values[3]??0)*factor,total_fat:(values[4]??0)*factor}};
  saveUserFood(food);
  addEntry(makeEntry(food,g,meal,selectedDay,'log-'+Date.now(),Date.now()));
  router.replace({pathname:'/today',params:{day:selectedDay}});
 }
 return <Shell active="/food-log" stickyHeader={progress=><PageHeader title="Manual food"
  progress={progress} backPreviewLabel="Add Food" onBack={()=>router.back()}/>}>
  <FixedModal visible title="Manual food" onClose={()=>router.back()} onConfirm={save}
   confirmLabel="Save manual food" confirmDisabled={!validInput}
   dirty={Boolean(name.trim()||calories||protein||carbs||fat||grams!=='100'||meal!==(mealParam??'Breakfast'))}
   testID="manual-food-fixed-modal">
   <Text style={{fontSize:13,color:colors.muted,marginBottom:12}}>
    Create an entry without a catalog match.
   </Text>
  <Panel style={{gap:16}}>
   <Field label="Food name" value={name} onChangeText={setName} placeholder="e.g. Homemade dish"/>
   <Field label="Serving (grams)" value={grams} onChangeText={setGrams} keyboardType="decimal-pad"/>
   <View style={{flexDirection:'row',gap:spacing.md,flexWrap:'wrap'}}>
    {([['Calories (kcal)',calories,setCalories],['Protein (g)',protein,setProtein],
       ['Carbohydrates (g)',carbs,setCarbs],['Total Fat (g)',fat,setFat]] as const).map(([label,value,change])=>
     <View key={label} style={{flexBasis:'46%',flexGrow:1}}>
      <Field label={label} value={value} onChangeText={change} keyboardType="decimal-pad"/></View>)}
   </View>
   <Text style={{fontSize:12,color:colors.muted}}>Other nutrients remain unknown (not zero) unless verified.</Text>
   <FormGroupLabel>Meal</FormGroupLabel>
   <ChoiceOptions options={meals.map(m=>({value:m,label:m}))}
    selected={meal} onChange={setMeal}/>
   {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>:null}
  </Panel>
  </FixedModal>
 </Shell>;
}
