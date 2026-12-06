import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Text,View} from 'react-native';
import {MatteAction} from './MatteAction';
import {createSubmissionGate} from './submissionGate';
import {colors,spacing,textRoles,controlSizes} from './tokens';

/** Shared confirmation content and controls for all destructive app actions.
 * Inline rendering inside FixedModal avoids stacking native Modal presenters.
 */
export function ConfirmationActions({message,cancelLabel='Cancel',confirmLabel,
 onCancel,onConfirm,showConfirm=true,visible=true,confirmTestID,children,confirmDisabled=false,confirmTone='destructive'}:{
 message?:string;cancelLabel?:string;confirmLabel:string;children?:ReactNode;
 confirmDisabled?:boolean;confirmTone?:'destructive'|'accent';
 onCancel:()=>void;onConfirm:()=>void|Promise<void>;showConfirm?:boolean;visible?:boolean;
 confirmTestID?:string;
}){
 const gate=useRef(createSubmissionGate());
 const [error,setError]=useState('');
 const [pending,setPending]=useState(false);
 const generation=useRef(0);
 const [lastVisible,setLastVisible]=useState(visible);
 // Clear presentation-only feedback before the reopened dialog is painted.
 // React's guarded render-time state synchronization avoids an effect flicker.
 if(lastVisible!==visible){
  setLastVisible(visible);
  setError('');
  setPending(false);
 }
 useEffect(()=>{
  // Any late promise from an older opening is ignored by its generation.
  generation.current+=1;
  if(visible)gate.current=createSubmissionGate();
 },[visible]);
 const confirm=()=>{
  if(!visible||gate.current.locked||confirmDisabled)return;
  const request=generation.current;
  setPending(true);
  setError('');
  void gate.current.run(onConfirm).catch(()=>{
   if(generation.current===request)setError('The action could not be completed. Please try again.');
  }).finally(()=>{
   if(generation.current===request)setPending(false);
  });
 };
 return <View style={{gap:spacing.base}}>
  {message&&<Text style={{...textRoles.confirmationBody,color:colors.ink}}>{message}</Text>}
  {children}
  {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>:null}
  <View style={{flexDirection:'row',gap:spacing.sm}}>
   <MatteAction label={cancelLabel} kind="confirmation" feedback="lighten" disabled={pending}
    onPress={()=>{if(gate.current.locked)return;setError('');onCancel();}} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:colors.ink}}>{cancelLabel}</Text>
   </MatteAction>
   {showConfirm&&<MatteAction label={confirmLabel} testID={confirmTestID} kind="confirmation" feedback="lighten" disabled={pending||confirmDisabled}
    onPress={confirm} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:confirmTone==='accent'?colors.accent:colors.danger}}>{confirmLabel}</Text>
   </MatteAction>}
  </View>
 </View>;
}
