import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,estimateTargets,targetsForDay,validateProfile} from '../src/domain/logic';
import type {Activity,Goal,Profile,Targets} from '../src/domain/types';
import {Button,Chip,Field} from '../src/ui/kit';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {colors} from '../src/ui/tokens';

const goals:{value:Goal;label:string}[]=[
 {value:'lose',label:'Lose Weight'},{value:'maintain',label:'Maintain Weight'},{value:'gain',label:'Gain Weight'}
];
export default function Goals(){
 const {state,updateGoals}=useDemo();
 const [profile,setProfile]=useState<Profile>(()=>({...state.profile}));
 const today=dateKey(),original=targetsForDay(state.targets,today);
 const [weight,setWeight]=useState(String(state.profile.targetWeightKg));
 const [pace,setPace]=useState(String(Number((state.profile.weeklyPaceFraction*100).toFixed(3))));
 const [macros,setMacros]=useState({
  calories:String(original.calories),protein:String(original.protein),
  carbohydrates:String(original.carbohydrates),total_fat:String(original.total_fat)
 });
 const [error,setError]=useState(''),[saved,setSaved]=useState(false);
 const changeGoal=(goal:Goal)=>{
  const next={...profile,goal,weeklyPaceFraction:goal==='maintain'?0:profile.weeklyPaceFraction||.005};
  if(goal==='maintain'){next.targetWeightKg=next.weightKg;setWeight(String(next.weightKg));setPace('0');}
  else if(Number(pace)===0)setPace('0.5');
  setProfile(next);setSaved(false);
 };
 const draft:Profile={...profile,targetWeightKg:Number(weight),
  weeklyPaceFraction:profile.goal==='maintain'?0:Number(pace)/100};
 const recalc=()=>{
  const invalid=validateProfile(draft,today);
  if(invalid){setError(invalid);return;}
  try{
   const t=estimateTargets(draft,today);
   setMacros({calories:String(t.calories),protein:String(t.protein),
    carbohydrates:String(t.carbohydrates),total_fat:String(t.total_fat)});
   setError('');setSaved(false);
  }catch(e){setError(e instanceof Error?e.message:'Could not estimate targets.');}
 };
 const save=()=>{
  const invalid=validateProfile(draft,today);
  if(invalid){setError(invalid);return;}
  if(draft.goal==='lose'&&draft.targetWeightKg>=draft.weightKg){setError('Choose a weight below your current weight.');return;}
  if(draft.goal==='gain'&&draft.targetWeightKg<=draft.weightKg){setError('Choose a weight above your current weight.');return;}
  if(Object.values(macros).some(v=>!v.trim())){setError('Enter all daily targets.');return;}
  const values=Object.fromEntries(Object.entries(macros).map(([key,val])=>[key,Number(val)])) as Omit<Targets,'effectiveDate'>;
  if(!Number.isFinite(values.calories)||values.calories<=0||values.calories>10000||
   [values.protein,values.carbohydrates,values.total_fat].some(v=>!Number.isFinite(v)||v<0||v>2500)){
   setError('Enter valid calorie and macronutrient amounts.');return;
  }
  try{updateGoals(draft,{...values,effectiveDate:today});setError('');setSaved(true);}
  catch(e){setError(e instanceof Error?e.message:'Could not save goals.');}
 };
 const changeMacro=(key:keyof typeof macros,value:string)=>{
  setMacros(p=>({...p,[key]:value}));setSaved(false);
 };
 return <SettingsPage route="/goals" title="Goals">
  <SettingsCard title="Goal & Timeframe">
   <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>Primary Goal</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
    {goals.map(g=><Chip key={g.value} label={g.label} selected={profile.goal===g.value}
     onPress={()=>changeGoal(g.value)}/>)}
   </View>
   {profile.goal!=='maintain'&&<>
    <Field label="Target Weight (kg)" keyboardType="decimal-pad" value={weight}
     onChangeText={v=>{setWeight(v);setSaved(false);}}/>
    <Field label="Weekly Weight Change (%)" keyboardType="decimal-pad" value={pace}
     onChangeText={v=>{setPace(v);setSaved(false);}}/>
   </>}
   <HelperText>Saving updates the current active targets without rewriting earlier Food Logs.</HelperText>
  </SettingsCard>
  <SettingsCard title="Activity Level">
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
    {(['sedentary','light','moderate','very'] as Activity[]).map(a=><Chip key={a}
     label={a==='very'?'Very Active':a[0]!.toUpperCase()+a.slice(1)}
     selected={profile.activity===a}
     onPress={()=>{setProfile(p=>({...p,activity:a}));setSaved(false);}}/>)}
   </View>
  </SettingsCard>
  <SettingsCard title="Nutrition Targets">
   <HelperText>Targets apply from the save date. Choose recommended values or enter your own.</HelperText>
   <Field label="Daily Calories (kcal)" keyboardType="number-pad" value={macros.calories}
    onChangeText={v=>changeMacro('calories',v)}/>
   <Field label="Protein (g)" keyboardType="decimal-pad" value={macros.protein}
    onChangeText={v=>changeMacro('protein',v)}/>
   <Field label="Carbohydrates (g)" keyboardType="decimal-pad" value={macros.carbohydrates}
    onChangeText={v=>changeMacro('carbohydrates',v)}/>
   <Field label="Total Fat (g)" keyboardType="decimal-pad" value={macros.total_fat}
    onChangeText={v=>changeMacro('total_fat',v)}/>
   <Button title="Use Recommended Targets" kind="secondary" onPress={recalc}/>
  </SettingsCard>
  {error&&<HelperText error>{error}</HelperText>}
  <Button title="Save Goals & Targets" onPress={save}/>
  {saved&&<HelperText>Saved. Goals and Insights now use these targets.</HelperText>}
 </SettingsPage>;
}
