import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../src/data/demo';
import type {Activity,Goal,Profile} from '../src/domain/types';
import {dateKey,estimateTargets,validateProfile} from '../src/domain/logic';
import {Button,Chip,Field,Heading,Panel} from '../src/ui/kit';
import {colors,spacing} from '../src/ui/tokens';
import {Logo} from '../src/ui/Shell';
import {pressFeedback} from '../src/ui/interactionMotion';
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
     <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>About you</Text>
     <Field label="Verified demo email" value={profile.email} editable={false}/>
     <Field label="Birthday (YYYY-MM-DD)" value={profile.birthday} placeholder="1994-05-14" onChangeText={v=>update('birthday',v)}/>
     <Text style={{fontWeight:'600',fontSize:13,color:colors.ink}}>Sex for BMR estimation</Text>
     <View style={{flexDirection:'row',gap:8}}>
      {(['female','male'] as const).map(s=><Chip key={s} label={s==='male'?'Male':'Female'}
       selected={profile.bmrCalculationSex===s} onPress={()=>update('bmrCalculationSex',s)}/>)}
     </View>
     <View style={{flexDirection:'row',gap:12}}>
      <View style={{flex:1}}><Field label="Height (cm)" keyboardType="decimal-pad" value={String(profile.heightCm)}
       onChangeText={v=>update('heightCm',Number(v))}/></View>
      <View style={{flex:1}}><Field label="Weight (kg)" keyboardType="decimal-pad" value={String(profile.weightKg)}
       onChangeText={v=>update('weightKg',Number(v))}/></View>
     </View>
    </Panel>
    <Panel style={{flex:wide?1:undefined,gap:spacing.base}}>
     <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>Lifestyle & goal</Text>
     <Text style={{fontWeight:'600',fontSize:13,color:colors.ink}}>Activity level</Text>
     <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
      {([['sedentary','Mostly seated'],['light','Lightly active'],['moderate','Moderately active'],['very','Very active']] as [Activity,string][]).map(([k,label])=>
       <Chip key={k} label={label} selected={profile.activity===k} onPress={()=>update('activity',k)}/>)}
     </View>
     <Text style={{fontWeight:'600',fontSize:13,color:colors.ink}}>Your goal</Text>
     <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
      {([['lose','Lose'],['maintain','Maintain'],['gain','Gain']] as [Goal,string][]).map(([k,label])=>
       <Chip key={k} label={label} selected={profile.goal===k} onPress={()=>{
        setProfile(p=>({...p,goal:k,weeklyPaceFraction:k==='lose'?.005:k==='gain'?.0025:0,targetWeightKg:k==='lose'?Math.round((p.weightKg-3)*10)/10:k==='gain'?Math.round((p.weightKg+3)*10)/10:p.weightKg}));}}/>)}
     </View>
     {profile.goal!=='maintain'&&<>
      <Text style={{fontWeight:'600',fontSize:13,color:colors.ink}}>Weekly weight-goal pace</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
       {(profile.goal==='lose'?[.0025,.005,.0075]:[.00125,.0025,.005]).map(rate=>
        <Chip key={rate} label={(rate*100).toFixed(rate===.00125?3:rate===.0075?2:2)+'% per week'}
         selected={profile.weeklyPaceFraction===rate} onPress={()=>update('weeklyPaceFraction',rate)}/>)}
      </View>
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
     <Button title="Save & enter fitmacros" testID="onboarding-save" onPress={()=>{
      setTouched(true);if(error)return;finishOnboarding(profile);router.replace('/today');
     }}/>
    </Panel>
   </View>
  </ScrollView>
 </View>;
}
