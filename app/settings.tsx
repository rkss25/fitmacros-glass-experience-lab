import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Button,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {colors,spacing} from '../src/ui/tokens';
export default function Settings(){
 const {state,reset,startOnboarding}=useDemo();const [confirm,setConfirm]=useState(false);const router=useRouter();
 return <Shell active="/settings" stickyHeader={progress=><PageHeader title="Settings" progress={progress}
  onBack={()=>router.back()}/>}>
  <Panel style={{gap:spacing.lg}}>
   <View style={{gap:5}}><Text style={{fontSize:12,color:colors.muted}}>DEMO ACCOUNT</Text>
    <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>{state.profile.email}</Text>
    <Text style={{color:colors.muted,fontSize:13}}>Locally saved sample experience · No live sign-in</Text></View>
   <View style={{borderTopWidth:1,borderColor:colors.line,paddingTop:spacing.lg,gap:spacing.md}}>
    <Button title="Restart Onboarding" kind="secondary" onPress={()=>{startOnboarding();router.push('/onboarding')}}/>
    <Button title={confirm?'Confirm reset demo data':'Reset Demo Data'} kind="danger" onPress={()=>{
     if(!confirm){setConfirm(true);return}
     reset();setConfirm(false);router.replace('/');
    }}/>
    {confirm&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>
     Reset clears your demo food log, widget arrangement and onboarding changes on this device. Tap again to confirm.
    </Text>}
   </View>
  </Panel>
 </Shell>;
}
