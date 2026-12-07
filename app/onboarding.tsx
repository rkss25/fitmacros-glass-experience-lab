import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import type {Activity,Goal,Profile} from '../src/domain/types';
import {dateKey,estimateTargets,validateProfile} from '../src/domain/logic';
import {Button,ChoiceOptions,Field,FormGroupLabel,Heading,Panel,type ChoiceOption} from '../src/ui/kit';
import {bmrSexChoices,defaultWeeklyPace,weeklyPaceChoices} from '../src/ui/choicePresets';
import {colors,spacing} from '../src/ui/tokens';
import {Logo} from '../src/ui/Shell';
import {MatteAction} from '../src/ui/MatteAction';
import {DateOfBirthField} from '../src/ui/DateOfBirthField';
import {useDurableAction} from '../src/ui/useDurableAction';
const onboardingActivityChoices:readonly ChoiceOption<Activity>[]=[
 {value:'sedentary',label:'Mostly seated'},
 {value:'light',label:'Lightly active'},
 {value:'moderate',label:'Moderately active'},
 {value:'very',label:'Very active'},
];
const onboardingGoalChoices:readonly ChoiceOption<Goal>[]=[
 {value:'lose',label:'Lose'},
 {value:'maintain',label:'Maintain'},
 {value:'gain',label:'Gain'},
];
export default function Onboarding(){
 useAppearance();
 const {state,finishOnboarding,enterDemo}=useDemo();
 const [profile,setProfile]=useState<Profile>({...state.profile});
 const [touched,setTouched]=useState(false);const router=useRouter();
 const action=useDurableAction();
 const [saveError,setSaveError]=useState('');
 const enter=async(operation:()=>Promise<void>)=>{
  if(action.isPending())return;
  setSaveError('');
  try{await action.run(async()=>{await operation();router.replace('/today');});}
  catch{setSaveError('Could not save your onboarding changes. Please try again.');}
 };
 const {width}=useWindowDimensions();const wide=width>=750;
 const update=<K extends keyof Profile>(key:K,v:Profile[K])=>{if(!action.isPending())setProfile(p=>({...p,[key]:v}));};
 let error=validateProfile(profile,dateKey());
 let proposal:ReturnType<typeof estimateTargets>|null=null;
 if(!error){try{proposal=estimateTargets(profile,dateKey())}catch(e){error=e instanceof Error?e.message:'Cannot estimate targets at this pace'}}
 return <View style={{flex:1,backgroundColor:colors.canvas}}>
  <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{alignSelf:'center',width:'100%',maxWidth:800,
    paddingHorizontal:spacing.screen,paddingTop:spacing.xl,paddingBottom:65}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:spacing.xl}}>
    <Logo/><MatteAction kind="text" immediate label="Skip to demo"
     disabled={action.pending} onPress={()=>void enter(enterDemo)} style={{minHeight:44,paddingHorizontal:10,justifyContent:'center'}}>
     <Text style={{color:colors.muted,fontWeight:'500'}}>Skip to demo</Text>
    </MatteAction>
   </View>
   <Heading eyebrow="" title="Make it yours."
    subtitle="Set your starting goals. You can adjust these anytime."/>
   <View style={{flexDirection:wide?'row':'column',gap:spacing.lg}}>
    <Panel style={{flex:wide?1:undefined,gap:18}}>
     <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>About you</Text>
     <Field label="Verified demo email" value={profile.email} editable={false}/>
     <DateOfBirthField value={profile.birthday} onChange={v=>update('birthday',v)}/>
     <FormGroupLabel>Sex for BMR estimation</FormGroupLabel>
     <ChoiceOptions options={bmrSexChoices} selected={profile.bmrCalculationSex} wrap={false}
      onChange={s=>update('bmrCalculationSex',s)}/>
     <View style={{flexDirection:'row',gap:12}}>
      <View style={{flex:1}}><Field label="Height (cm)" keyboardType="decimal-pad" value={String(profile.heightCm)}
       onChangeText={v=>update('heightCm',Number(v))}/></View>
      <View style={{flex:1}}><Field label="Weight (kg)" keyboardType="decimal-pad" value={String(profile.weightKg)}
       onChangeText={v=>update('weightKg',Number(v))}/></View>
     </View>
    </Panel>
    <Panel style={{flex:wide?1:undefined,gap:spacing.base}}>
     <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>Lifestyle & goal</Text>
     <FormGroupLabel>Activity level</FormGroupLabel>
     <ChoiceOptions options={onboardingActivityChoices} selected={profile.activity}
      onChange={k=>update('activity',k)}/>
     <FormGroupLabel>Your goal</FormGroupLabel>
     <ChoiceOptions options={onboardingGoalChoices} selected={profile.goal}
      onChange={k=>{if(action.isPending())return;setProfile(p=>({...p,goal:k,
       weeklyPaceFraction:defaultWeeklyPace(k),
       targetWeightKg:k==='lose'?Math.round((p.weightKg-3)*10)/10:
        k==='gain'?Math.round((p.weightKg+3)*10)/10:p.weightKg}));}}/>
     {profile.goal!=='maintain'&&<>
      <FormGroupLabel>Weekly weight-goal pace</FormGroupLabel>
      <ChoiceOptions selected={profile.weeklyPaceFraction}
       options={weeklyPaceChoices(profile.goal)}
       onChange={rate=>update('weeklyPaceFraction',rate)}/>
      <Text style={{fontSize:12,color:colors.muted}}>About {(profile.weightKg*profile.weeklyPaceFraction).toFixed(2)} kg/week, estimated—not guaranteed.</Text>
     </>}
     <Field label="Target weight (kg)" keyboardType="decimal-pad" value={String(profile.targetWeightKg)}
      onChangeText={v=>update('targetWeightKg',Number(v))}/>
     {error&&touched&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
    </Panel>
   </View>
   <View style={{marginTop:spacing.lg}}>
    <Panel style={{gap:13}}>
     <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>Your estimated daily targets</Text>
     <Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>
      Estimated starting targets. You can change them later.
     </Text>
     {proposal?
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:24}}>
       {([['Calories',proposal.calories,'kcal'],['Protein',proposal.protein,'g'],['Carbohydrates',proposal.carbohydrates,'g'],['Total Fat',proposal.total_fat,'g']] as const).map(([label,n,u])=>
        <View key={label}><Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
         <Text style={{fontSize:21,color:colors.ink,fontWeight:'700'}}>{n}<Text style={{fontSize:12}}> {u}</Text></Text></View>)}
      </View>:<Text style={{color:colors.muted}}>Complete your details to see targets.</Text>}
     {saveError?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{saveError}</Text>:null}
     <Button title="Save & enter fitmacros" testID="onboarding-save" disabled={action.pending} onPress={()=>{
      setTouched(true);if(error)return;void enter(()=>finishOnboarding(profile));
     }}/>
    </Panel>
   </View>
  </ScrollView>
 </View>;
}
