import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Button,Heading,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {colors} from '../src/ui/tokens';
export default function Settings(){
 const {state,reset,startOnboarding}=useDemo();const [confirm,setConfirm]=useState(false);const router=useRouter();
 return <Shell active="/settings">
  <Heading eyebrow="Demo workspace" title="More" subtitle="Your preferences and sample data stay on this device."/>
  <Panel style={{gap:19}}>
   <View style={{gap:5}}><Text style={{fontSize:12,color:colors.muted}}>DEMO ACCOUNT</Text>
    <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>{state.profile.email}</Text>
    <Text style={{color:colors.muted,fontSize:13}}>Locally saved sample experience · No live sign-in</Text></View>
   <View style={{borderTopWidth:1,borderColor:colors.line,paddingTop:19,gap:10}}>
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
