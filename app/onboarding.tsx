import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import type {Activity,Goal,Profile} from '../src/domain/types';
import {dateKey,estimateTargets,validateProfile} from '../src/domain/logic';
import {Button,ChoiceOptions,Field,FormGroupLabel,Heading,Panel,type ChoiceOption} from '../src/ui/kit';
import {bmrSexChoices} from '../src/ui/choicePresets';
import {colors,spacing,typography} from '../src/ui/tokens';
import {Logo} from '../src/ui/Shell';
import {pressFeedback} from '../src/ui/interactionMotion';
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
 const {width}=useWindowDimensions();const wide=width>=750;
 const update=<K extends keyof Profile>(key:K,v:Profile[K])=>setProfile(p=>({...p,[key]:v}));
 let error=validateProfile(profile,dateKey());
 let proposal:ReturnType<typeof estimateTargets>|null=null;
 if(!error){try{proposal=estimateTargets(profile,dateKey())}catch(e){error=e instanceof Error?e.message:'Cannot estimate targets at this pace'}}
 return <View style={{flex:1,backgroundColor:colors.canvas}}>
  <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{alignSelf:'center',width:'100%',maxWidth:800,
    paddingHorizontal:spacing.screen,paddingTop:spacing.xl,paddingBottom:65}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:spacing.xl}}>
    <Logo/><Pressable onPress={()=>{enterDemo();router.replace('/today')}} accessibilityRole="button"
     style={({pressed})=>[{padding:10},pressFeedback(pressed,'control')]}><Text style={{color:colors.muted,fontWeight:'600'}}>Skip to demo</Text></Pressable>
   </View>
   <Heading eyebrow="" title="Make it yours."
    subtitle="Set your starting goals. You can adjust these anytime."/>
   <View style={{flexDirection:wide?'row':'column',gap:spacing.lg}}>
    <Panel style={{flex:wide?1:undefined,gap:18}}>
     <Text style={{fontWeight:'700',fontSize:typography.emphasis,color:colors.ink}}>About you</Text>
     <Field label="Verified demo email" value={profile.email} editable={false}/>
     <Field label="Birthday (YYYY-MM-DD)" value={profile.birthday} placeholder="1994-05-14" onChangeText={v=>update('birthday',v)}/>
     <FormGroupLabel>Sex for BMR estimation</FormGroupLabel>
     <ChoiceOptions options={bmrSexChoices} selected={profile.bmrCalculationSex} wrap={false}
      onChange={s=>update('bmrCalculationSex',s)}/>
     <View style={{flexDirection:'row',gap:spacing.md}}>
      <View style={{flex:1}}><Field label="Height (cm)" keyboardType="decimal-pad" value={String(profile.heightCm)}
       onChangeText={v=>update('heightCm',Number(v))}/></View>
      <View style={{flex:1}}><Field label="Weight (kg)" keyboardType="decimal-pad" value={String(profile.weightKg)}
       onChangeText={v=>update('weightKg',Number(v))}/></View>
     </View>
    </Panel>
    <Panel style={{flex:wide?1:undefined,gap:spacing.base}}>
     <Text style={{fontWeight:'700',fontSize:typography.emphasis,color:colors.ink}}>Lifestyle & goal</Text>
     <FormGroupLabel>Activity level</FormGroupLabel>
     <ChoiceOptions options={onboardingActivityChoices} selected={profile.activity}
      onChange={k=>update('activity',k)}/>
     <FormGroupLabel>Your goal</FormGroupLabel>
     <ChoiceOptions options={onboardingGoalChoices} selected={profile.goal}
      onChange={k=>{setProfile(p=>({...p,goal:k,
       weeklyPaceFraction:k==='lose'?.005:k==='gain'?.0025:0,
       targetWeightKg:k==='lose'?Math.round((p.weightKg-3)*10)/10:
        k==='gain'?Math.round((p.weightKg+3)*10)/10:p.weightKg}));}}/>
     {profile.goal!=='maintain'&&<>
      <FormGroupLabel>Weekly weight-goal pace</FormGroupLabel>
      <ChoiceOptions selected={profile.weeklyPaceFraction}
       options={(profile.goal==='lose'?[.0025,.005,.0075]:[.00125,.0025,.005])
        .map(rate=>({value:rate,label:(rate*100).toFixed(rate===.00125?3:rate===.0075?2:2)+'% per week'}))}
       onChange={rate=>update('weeklyPaceFraction',rate)}/>
      <Text style={{fontSize:typography.caption,color:colors.muted}}>About {(profile.weightKg*profile.weeklyPaceFraction).toFixed(2)} kg/week, estimated—not guaranteed.</Text>
     </>}
     <Field label="Target weight (kg)" keyboardType="decimal-pad" value={String(profile.targetWeightKg)}
      onChangeText={v=>update('targetWeightKg',Number(v))}/>
     {error&&touched&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:typography.secondary}}>{error}</Text>}
    </Panel>
   </View>
   <View style={{marginTop:spacing.lg}}>
    <Panel style={{gap:13}}>
     <Text style={{fontWeight:'700',fontSize:typography.emphasis,color:colors.ink}}>Your estimated daily targets</Text>
     <Text style={{fontSize:typography.secondary,lineHeight:20,color:colors.muted}}>
      Estimated starting targets. You can change them later.
     </Text>
     {proposal?
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.xl}}>
       {([['Calories',proposal.calories,'kcal'],['Protein',proposal.protein,'g'],['Carbohydrates',proposal.carbohydrates,'g'],['Total Fat',proposal.total_fat,'g']] as const).map(([label,n,u])=>
        <View key={label}><Text style={{fontSize:typography.caption,color:colors.muted}}>{label}</Text>
         <Text style={{fontSize:typography.sectionLarge,color:colors.ink,fontWeight:'700'}}>{n}<Text style={{fontSize:typography.caption}}> {u}</Text></Text></View>)}
      </View>:<Text style={{color:colors.muted}}>Complete your details to see targets.</Text>}
     <Button title="Save & enter fitmacros" testID="onboarding-save" onPress={()=>{
      setTouched(true);if(error)return;finishOnboarding(profile);router.replace('/today');
     }}/>
    </Panel>
   </View>
  </ScrollView>
 </View>;
}
