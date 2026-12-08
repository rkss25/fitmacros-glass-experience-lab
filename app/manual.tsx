import {showToast} from '../src/ui/ToastMaster';
import {useAppearance} from '../src/ui/appearance';
import React,{useRef,useState} from 'react';
import {useRouter,useLocalSearchParams} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,makeEntry} from '../src/domain/logic';
import type {Food,Meal} from '../src/domain/types';
import {ChoiceOptions,Field,FormGroupLabel,Panel} from '../src/ui/kit';
import {Shell,useDiaryNavigation} from '../src/ui/Shell';
import {completeDiarySave} from '../src/ui/diaryNavigation';
import {PageHeader} from '../src/ui/PageHeader';
import {FoodDetailsContent} from '../src/ui/FoodDetailsContent';
import {newPortion,portionMass,portionSnapshot,validPortion} from '../src/domain/servingAmount';
import {FixedModal} from '../src/ui/ModalPresentation';
import {colors,spacing} from '../src/ui/tokens';
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
export default function ManualFood(){
 useAppearance();
 const router=useRouter(),{commitManualFood}=useDemo(),diary=useDiaryNavigation();
 const {day,meal:mealParam,returnToLogs}=useLocalSearchParams<{day?:string;meal?:Meal;returnToLogs?:string}>();
 const [selectedDay,setSelectedDay]=useState(day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:dateKey());
 const [name,setName]=useState(''),[grams,setGrams]=useState('100');
 const [calories,setCalories]=useState(''),[protein,setProtein]=useState('');
 const [carbs,setCarbs]=useState(''),[fat,setFat]=useState('');
 const [meal,setMeal]=useState<Meal>(mealParam??'Breakfast'),[error,setError]=useState('');
 const [food,setFood]=useState<Food|null>(null),[portion,setPortion]=useState(newPortion(100));
 const [favorite,setFavorite]=useState(false);
 const [removed,setRemoved]=useState(false),[saving,setSaving]=useState(false);
 const gate=useRef(false),saved=useRef(false);
 const saveStamp=useRef<{id:string;createdAt:number}|null>(null);
 const [visible,setVisible]=useState(true);
 const numbers=[grams,calories,protein,carbs,fat].map(Number);
 const serving=numbers[0]??0;
 const validInput=Boolean(name.trim())&&serving>0&&serving<=5000&&
  numbers.every(value=>Number.isFinite(value)&&value>=0);
 function review(){
  const values=[grams,calories,protein,carbs,fat].map(Number),g=values[0]??0;
  if(!name.trim()||g<=0||g>5000||values.some(v=>!Number.isFinite(v)||v<0)){
   setError('Enter food name, serving weight and valid nonnegative nutrients.');return;
  }
  const factor=100/g,food:Food={id:'manual-'+Date.now(),name:name.trim(),subtitle:'Custom food',
   source:'Manual demo entry',sourceUrl:'',barcode:null,defaultLogAmount:g,per100:{
    calories:(values[1]??0)*factor,protein:(values[2]??0)*factor,
    carbohydrates:(values[3]??0)*factor,total_fat:(values[4]??0)*factor}};
  saveStamp.current=null;
  setFood(food);setPortion(newPortion(g));setRemoved(false);setFavorite(false);setError('');
 }
 async function save(){
  if(!food||removed||gate.current||saved.current||!validPortion(portion,'g'))return;
  gate.current=true;setSaving(true);setError('');
  try{
   if(!saveStamp.current){const now=Date.now();saveStamp.current={id:'log-'+now+'-'+Math.random().toString(36).slice(2),createdAt:now};}
   const stamp=saveStamp.current;
   await commitManualFood(food,{...makeEntry(food,portionMass(portion,'g'),meal,selectedDay,
    stamp.id,stamp.createdAt),portion:portionSnapshot(portion)},favorite);
   showToast('success','Food logged');saved.current=true;setVisible(false);
  }catch{setError('Could not save this food. Try again.');}
  finally{gate.current=false;setSaving(false);}
 }
 const onDismiss=()=>{if(saved.current)completeDiarySave(diary,router,selectedDay,returnToLogs==='1',true);else if(router.canGoBack())router.back();else router.replace('/today');};
 return <Shell active="/food-log" stickyHeader={progress=><PageHeader title="Manual food"
  progress={progress} backPreviewLabel="Add Food" onBack={()=>router.back()}/>}>
  <FixedModal visible={visible} title={food?'Confirm Food':'Manual food'}
   onClose={()=>{if(!gate.current)setVisible(false);}} onDismissComplete={onDismiss}
   onConfirm={food?save:review} dismissDisabled={saving}
   confirmLabel={food?'Confirm food log':'Review manual food'}
   confirmDisabled={food?saving||removed||!validPortion(portion,'g'):!validInput}
   dirty={Boolean(name.trim()||calories||protein||carbs||fat||grams!=='100'||meal!==(mealParam??'Breakfast'))}
   testID="manual-food-fixed-modal">
   {food?<View pointerEvents={saving?'none':'auto'} style={{gap:spacing.sm}}>
    <FoodDetailsContent food={food} portion={portion} reference={food.defaultLogAmount??100} onPortionChange={setPortion}
     context={{day:selectedDay,meal,onDayChange:setSelectedDay,onMealChange:setMeal}} onRemove={()=>setRemoved(true)} removed={removed} favorite={{selected:favorite,onToggle:()=>setFavorite(value=>!value)}}/>
    {!!error&&<Text accessibilityRole="alert" style={{color:colors.danger}}>{error}</Text>}
   </View>:<>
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
  </>}
  </FixedModal>
 </Shell>;
}
