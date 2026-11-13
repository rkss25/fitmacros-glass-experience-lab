import {useEffect,useRef,useState} from 'react';
import {Text,View} from 'react-native';
import {MatteAction} from './MatteAction';
import {createSubmissionGate} from './submissionGate';
import {colors,spacing,textRoles,controlSizes} from './tokens';

/** Shared confirmation content and controls for all destructive app actions.
 * Inline rendering inside FixedModal avoids stacking native Modal presenters.
 */
export function ConfirmationActions({message,cancelLabel='Cancel',confirmLabel,
 onCancel,onConfirm,showConfirm=true,visible=true,confirmTestID}:{
 message:string;cancelLabel?:string;confirmLabel:string;
 onCancel:()=>void;onConfirm:()=>void|Promise<void>;showConfirm?:boolean;visible?:boolean;
 confirmTestID?:string;
}){
 const gate=useRef(createSubmissionGate());
 const [error,setError]=useState('');
 useEffect(()=>{
  if(visible)gate.current=createSubmissionGate();
 },[visible]);
 const confirm=()=>{
  setError('');
  void gate.current.run(onConfirm).catch(()=>{
   setError('The action could not be completed. Please try again.');
  });
 };
 return <View style={{gap:spacing.base}}>
  <Text style={{...textRoles.confirmationBody,color:colors.ink}}>{message}</Text>
  {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>:null}
  <View style={{flexDirection:'row',gap:spacing.sm}}>
   <MatteAction label={cancelLabel} kind="confirmation" feedback="lighten"
    onPress={()=>{setError('');onCancel();}} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:colors.ink}}>{cancelLabel}</Text>
   </MatteAction>
   {showConfirm&&<MatteAction label={confirmLabel} testID={confirmTestID} kind="confirmation" feedback="lighten"
    onPress={confirm} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:colors.danger}}>{confirmLabel}</Text>
   </MatteAction>}
  </View>
 </View>;
}
