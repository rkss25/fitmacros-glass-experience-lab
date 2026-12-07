import React,{useState} from 'react';
import {ActivityIndicator,Text,View} from 'react-native';
import {useDemo} from '../data/demo';
import {useAppearance} from './appearance';
import {Button} from './kit';
import {FloatingModal} from './ModalPresentation';
import {ConfirmationActions} from './ConfirmationActions';
import {useDurableAction} from './useDurableAction';
import {colors,spacing} from './tokens';

/** Never mount editable routes with seed data while restoration is unresolved.
 * An unavailable/corrupt key is not equivalent to a first installation. */
export function DemoStorageGate({children}:{children:React.ReactNode}){
 useAppearance();
 const {hydrated,recoveryError,retryHydration,reset}=useDemo();
 const [confirm,setConfirm]=useState(false);
 const action=useDurableAction();
 if(hydrated)return <>{children}</>;
 return <View style={{flex:1,backgroundColor:colors.canvas,justifyContent:'center',
  alignItems:'center',paddingHorizontal:spacing.screen}}>
  {recoveryError?<View style={{width:'100%',maxWidth:450,gap:spacing.md}}>
   <Text accessibilityRole="header" style={{fontSize:24,fontWeight:'600',color:colors.ink}}>Saved data unavailable</Text>
   <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:14}}>{recoveryError}</Text>
   <Text style={{color:colors.muted,fontSize:14}}>Your saved data has not been replaced. Retry before choosing a reset.</Text>
   <Button title="Retry" disabled={action.pending} onPress={()=>{if(!action.isPending())retryHydration();}}/>
   <Button title="Reset Demo Data" kind="danger" disabled={action.pending} onPress={()=>setConfirm(true)}/>
  </View>:<ActivityIndicator color={colors.accent}/>}
  <FloatingModal visible={confirm} title="Reset Demo Data?" titleAlign="left" maxWidth={390}
   dismissDisabled={action.pending} canDismiss={()=>!action.isPending()} onClose={()=>{if(!action.isPending())setConfirm(false);}}>
   <ConfirmationActions visible={confirm}
    message="Reset permanently replaces the saved demo food log, library, widget arrangement and onboarding changes on this device."
    cancelLabel="Cancel" confirmLabel="Reset" onCancel={()=>setConfirm(false)}
    onConfirm={async()=>{await action.run(async()=>{await reset();setConfirm(false);});}}/>
  </FloatingModal>
 </View>;
}
