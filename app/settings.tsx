import {useAppearance} from '../src/ui/appearance';
import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {useDemo} from '../src/data/demo';
import {Button} from '../src/ui/kit';
import {SettingsCard,SettingsPage} from '../src/ui/SettingsPage';
import {FloatingModal} from '../src/ui/ModalPresentation';
import {ConfirmationActions} from '../src/ui/ConfirmationActions';
import {useDurableAction} from '../src/ui/useDurableAction';
import {colors,spacing} from '../src/ui/tokens';
export default function Settings(){
 useAppearance();
 const {state,reset,startOnboarding}=useDemo();const [confirm,setConfirm]=useState(false);const router=useRouter();
 const action=useDurableAction();
 const [error,setError]=useState('');
 const restart=async()=>{
  if(action.isPending())return;
  setError('');
  try{await action.run(async()=>{await startOnboarding();router.push('/onboarding');});}
  catch{setError('Could not restart onboarding. Please try again.');}
 };
 return <SettingsPage route="/settings" title="Demo Tools">
  <SettingsCard>
   <View style={{gap:5}}><Text style={{fontSize:12,color:colors.muted}}>DEMO ACCOUNT</Text>
    <Text style={{fontWeight:'700',fontSize:17,color:colors.ink}}>{state.profile.email}</Text>
    <Text style={{color:colors.muted,fontSize:13}}>Locally saved sample experience · No live sign-in</Text></View>
   <View style={{borderTopWidth:1,borderColor:colors.line,paddingTop:spacing.lg,gap:spacing.md}}>
    <Button title="Restart Onboarding" kind="secondary" disabled={action.pending} onPress={restart}/>
    <Button title="Reset Demo Data" kind="danger" disabled={action.pending} onPress={()=>setConfirm(true)}/>
    {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>:null}
   </View>
  </SettingsCard>
  <FloatingModal visible={confirm} title="Reset Demo Data?" titleAlign="left"
   maxWidth={390} dismissDisabled={action.pending} canDismiss={()=>!action.isPending()} onClose={()=>{if(!action.isPending())setConfirm(false);}}>
   <ConfirmationActions visible={confirm}
    message="Reset clears your demo food log, personal library, favorites, widget arrangement and onboarding changes on this device."
    cancelLabel="Cancel" confirmLabel="Reset"
    onCancel={()=>setConfirm(false)} onConfirm={async()=>{await action.run(async()=>{await reset();setConfirm(false);router.replace('/');});}}/>
  </FloatingModal>
 </SettingsPage>;
}
