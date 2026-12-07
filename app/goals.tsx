import React,{useState} from 'react';
import {useDemo} from '../src/data/demo';
import {dateKey,estimateTargets,targetsForDay,validateProfile} from '../src/domain/logic';
import type {Goal,Profile,Targets} from '../src/domain/types';
import {Button,ChoiceOptions,Field,FormGroupLabel} from '../src/ui/kit';
import {defaultWeeklyPace,settingsActivityChoices,weeklyPaceChoices} from '../src/ui/choicePresets';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {useDurableAction} from '../src/ui/useDurableAction';

const goals:{value:Goal;label:string}[]=[
 {value:'lose',label:'Lose Weight'},{value:'maintain',label:'Maintain Weight'},{value:'gain',label:'Gain Weight'}
];
export default function Goals(){
 const {state,updateGoals}=useDemo();
 const [profile,setProfile]=useState<Profile>(()=>({...state.profile}));
 const today=dateKey(),original=targetsForDay(state.targets,today);
 const [weight,setWeight]=useState(String(state.profile.targetWeightKg));
 const [macros,setMacros]=useState({
  calories:String(original.calories),protein:String(original.protein),
  carbohydrates:String(original.carbohydrates),total_fat:String(original.total_fat)
 });
 const [error,setError]=useState(''),[saved,setSaved]=useState(false);
 const action=useDurableAction();
 const changeGoal=(goal:Goal)=>{
  if(action.isPending())return;
  const next={...profile,goal,weeklyPaceFraction:profile.goal===goal?
   profile.weeklyPaceFraction:defaultWeeklyPace(goal)};
  if(goal==='maintain'){next.targetWeightKg=next.weightKg;setWeight(String(next.weightKg));}
  setProfile(next);setSaved(false);
 };
 const draft:Profile={...profile,targetWeightKg:Number(weight),
  weeklyPaceFraction:profile.weeklyPaceFraction};
 const recalc=()=>{
  if(action.isPending())return;
  const invalid=validateProfile(draft,today);
  if(invalid){setError(invalid);return;}
  try{
   const t=estimateTargets(draft,today);
   setMacros({calories:String(t.calories),protein:String(t.protein),
    carbohydrates:String(t.carbohydrates),total_fat:String(t.total_fat)});
   setError('');setSaved(false);
  }catch(e){setError(e instanceof Error?e.message:'Could not estimate targets.');}
 };
 const save=async()=>{
  if(action.isPending())return;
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
  setError('');setSaved(false);
  try{await action.run(async()=>{await updateGoals(draft,{...values,effectiveDate:today});setSaved(true);});}
  catch(e){setError(e instanceof Error?e.message:'Could not save goals.');}
 };
 const changeMacro=(key:keyof typeof macros,value:string)=>{
  if(action.isPending())return;
  setMacros(p=>({...p,[key]:value}));setSaved(false);
 };
 return <SettingsPage route="/goals" title="Goals">
  <SettingsCard title="Goal & Timeframe">
   <FormGroupLabel>Primary Goal</FormGroupLabel>
   <ChoiceOptions options={goals} selected={profile.goal} onChange={changeGoal}/>
   {profile.goal!=='maintain'&&<>
    <Field label="Target Weight (kg)" keyboardType="decimal-pad" value={weight}
     onChangeText={v=>{if(!action.isPending()){setWeight(v);setSaved(false);}}}/>
    <FormGroupLabel>Weekly weight-goal pace</FormGroupLabel>
    <ChoiceOptions options={weeklyPaceChoices(profile.goal)} selected={profile.weeklyPaceFraction}
     onChange={rate=>{if(!action.isPending()){setProfile(p=>({...p,weeklyPaceFraction:rate}));setSaved(false);}}}/>
    <HelperText>About {(profile.weightKg*profile.weeklyPaceFraction).toFixed(2)} kg/week, estimated—not guaranteed.</HelperText>
   </>}
   <HelperText>Saving updates the current active targets without rewriting earlier Food Logs.</HelperText>
  </SettingsCard>
  <SettingsCard title="Activity Level">
   <ChoiceOptions options={settingsActivityChoices} selected={profile.activity}
    onChange={a=>{if(!action.isPending()){setProfile(p=>({...p,activity:a}));setSaved(false);}}}/>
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
   <Button title="Use Recommended Targets" kind="secondary" disabled={action.pending} onPress={recalc}/>
  </SettingsCard>
  {error&&<HelperText error>{error}</HelperText>}
  <Button title="Save Goals & Targets" disabled={action.pending} onPress={save}/>
  {saved&&<HelperText>Saved. Goals and Insights now use these targets.</HelperText>}
 </SettingsPage>;
}
