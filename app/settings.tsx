import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Button} from '../src/ui/kit';
import {SettingsCard,SettingsPage} from '../src/ui/SettingsPage';
import {colors,spacing,typography} from '../src/ui/tokens';
export default function Settings(){
 useAppearance();
 const {state,reset,startOnboarding}=useDemo();const [confirm,setConfirm]=useState(false);const router=useRouter();
 return <SettingsPage route="/settings" title="Demo Tools">
  <SettingsCard>
   <View style={{gap:5}}><Text style={{fontSize:typography.caption,color:colors.muted}}>DEMO ACCOUNT</Text>
    <Text style={{fontWeight:'700',fontSize:typography.emphasis,color:colors.ink}}>{state.profile.email}</Text>
    <Text style={{color:colors.muted,fontSize:typography.secondary}}>Locally saved sample experience · No live sign-in</Text></View>
   <View style={{borderTopWidth:1,borderColor:colors.line,paddingTop:spacing.lg,gap:spacing.md}}>
    <Button title="Restart Onboarding" kind="secondary" onPress={()=>{startOnboarding();router.push('/onboarding')}}/>
    <Button title={confirm?'Confirm Reset Demo Data':'Reset Demo Data'} kind="danger" onPress={()=>{
     if(!confirm){setConfirm(true);return}
     reset();setConfirm(false);router.replace('/');
    }}/>
    {confirm&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:typography.secondary}}>
     Reset clears your demo food log, widget arrangement and onboarding changes on this device. Tap again to confirm.
    </Text>}
   </View>
  </SettingsCard>
 </SettingsPage>;
}
