import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,targetsForDay,validateProfile} from '../src/domain/logic';
import type {Activity,Profile as ProfileData} from '../src/domain/types';
import {Button,Chip,Field} from '../src/ui/kit';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {colors} from '../src/ui/tokens';
import {MatteAction} from '../src/ui/MatteAction';

const activities:Activity[]=['sedentary','light','moderate','very'];
function Info({label,value}:{label:string;value:string}){
 return <View style={{minHeight:47,justifyContent:'center',gap:4}}>
  <Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
  <Text style={{fontSize:16,color:colors.ink,fontWeight:'500'}}>{value}</Text>
 </View>;
}
export default function Profile(){
 const {state,updateProfile}=useDemo();
 const [draft,setDraft]=useState<ProfileData>(()=>({...state.profile}));
 const [personal,setPersonal]=useState(false),[body,setBody]=useState(false);
 const [weight,setWeight]=useState(String(state.profile.weightKg));
 const [height,setHeight]=useState(String(state.profile.heightCm));
 const [error,setError]=useState(''),[saved,setSaved]=useState(false);
 const live=state.profile;
 const target=targetsForDay(state.targets,dateKey());
 const update=<K extends keyof ProfileData>(key:K,value:ProfileData[K])=>{setDraft(p=>({...p,[key]:value}));setSaved(false);};
 const editing=personal||body;
 const save=()=>{
  const next={...draft,heightCm:Number(height),weightKg:Number(weight)};
  if(next.goal==='maintain')next.targetWeightKg=next.weightKg;
  const invalid=validateProfile(next,dateKey());
  if(invalid){setError(invalid);return;}
  try{updateProfile(next);setPersonal(false);setBody(false);setError('');setSaved(true);}
  catch(e){setError(e instanceof Error?e.message:'Could not save your profile.');}
 };
 const action=(section:string,open:boolean,toggle:()=>void)=>(
  <MatteAction kind="row" immediate label={(open?'Done editing ':'Edit ')+section}
   onPress={toggle} style={{minWidth:44,minHeight:44,borderRadius:12,
    paddingHorizontal:8,alignItems:'center',justifyContent:'center'}}>
   <Text style={{color:colors.accent,fontSize:14,fontWeight:'500'}}>{open?'Done':'Edit'}</Text>
  </MatteAction>);
 return <SettingsPage route="/profile" title="Profile">
  <SettingsCard title="Overview">
   <Info label="Current Weight" value={live.weightKg+' kg'}/>
   <Info label="Current Daily Calorie Target" value={target.calories.toLocaleString()+' kcal'}/>
  </SettingsCard>
  <SettingsCard>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Personal Information</Text>
    {action('Personal Information',personal,()=>setPersonal(v=>!v))}
   </View>
   {personal?<>
    <Field label="Name" value={draft.name??''} onChangeText={v=>update('name',v)}/>
    <Field label="Date of Birth (YYYY-MM-DD)" value={draft.birthday}
     onChangeText={v=>update('birthday',v)} autoCapitalize="none"/>
    <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>BMR Calculation Sex</Text>
    <View style={{flexDirection:'row',gap:8}}>
     {(['female','male'] as const).map(v=><Chip key={v} label={v==='female'?'Female':'Male'}
      selected={draft.bmrCalculationSex===v} onPress={()=>update('bmrCalculationSex',v)}/>)}
    </View>
   </>:<>
    <Info label="Name" value={live.name||'Demo User'}/>
    <Info label="Date of Birth" value={live.birthday}/>
    <Info label="BMR Calculation Sex" value={live.bmrCalculationSex==='female'?'Female':'Male'}/>
   </>}
   <Info label="Demo Email" value={live.email}/>
   <HelperText>The demo email is an account identifier and cannot be changed here.</HelperText>
  </SettingsCard>
  <SettingsCard>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Body Details</Text>
    {action('Body Details',body,()=>setBody(v=>!v))}
   </View>
   {body?<>
    <Field label="Current Weight (kg)" value={weight} onChangeText={v=>{setWeight(v);setSaved(false);}}
     keyboardType="decimal-pad"/>
    <Field label="Height (cm)" value={height} onChangeText={v=>{setHeight(v);setSaved(false);}}
     keyboardType="decimal-pad"/>
    <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>Activity Level</Text>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
     {activities.map(a=><Chip key={a} label={a==='very'?'Very Active':a[0]!.toUpperCase()+a.slice(1)}
      selected={draft.activity===a} onPress={()=>update('activity',a)}/>)}
    </View>
   </>:<>
    <Info label="Current Weight" value={live.weightKg+' kg'}/>
    <Info label="Height" value={live.heightCm+' cm'}/>
    <Info label="Activity Level" value={live.activity==='very'?'Very Active':live.activity}/>
   </>}
  </SettingsCard>
  {error?<HelperText error>{error}</HelperText>:null}
  {editing&&<Button title="Save Profile Changes" onPress={save}/>}
  {saved&&<HelperText>Profile saved locally. Nutrition targets have been recalculated using your saved profile.</HelperText>}
 </SettingsPage>;
}
