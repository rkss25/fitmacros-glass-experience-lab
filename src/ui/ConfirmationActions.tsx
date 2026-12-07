import {useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {Text,View,useWindowDimensions} from 'react-native';
import {MatteAction} from './MatteAction';
import {createSubmissionGate} from './submissionGate';
import {colors,spacing,textRoles,controlSizes,compactDialogLayout} from './tokens';
import {CompactDialogSurfaceContext} from './presentationSurface';
import {useAppearance} from './appearance';

/** Shared confirmation content and controls for all destructive app actions.
 * Inline rendering inside FixedModal avoids stacking native Modal presenters.
 */
export function ConfirmationActions({message,cancelLabel='Cancel',confirmLabel,
 onCancel,onConfirm,showConfirm=true,visible=true,confirmTestID,children,confirmDisabled=false,confirmTone='destructive',repeatable=false,failureMessage}:{
 message?:string;cancelLabel?:string;confirmLabel:string;children?:ReactNode;
 confirmDisabled?:boolean;confirmTone?:'destructive'|'accent';
 onCancel:()=>void;onConfirm:()=>void|Promise<void>;showConfirm?:boolean;visible?:boolean;
 confirmTestID?:string;
 /** External navigation does not consume a confirmation or lock Close. */
 repeatable?:boolean;
 failureMessage?:(error:unknown)=>string;
}){
 useAppearance();
 const compact=useContext(CompactDialogSurfaceContext);
 const {width,fontScale}=useWindowDimensions();
 const stacked=compact&&showConfirm&&(width<350||fontScale>1.25);
 const actionStyle={...(stacked?{}:{flex:1}),minHeight:controlSizes.confirmation,
  borderRadius:controlSizes.confirmation/2,justifyContent:'center' as const,alignItems:'center' as const,
  ...(compact?{paddingHorizontal:spacing.sm,paddingVertical:spacing.sm}:{})};
 const gate=useRef(createSubmissionGate(repeatable));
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
  if(visible)gate.current=createSubmissionGate(repeatable);
  return ()=>{generation.current+=1;};
 },[visible,repeatable]);
 const confirm=()=>{
  if(!visible||gate.current.locked||confirmDisabled)return;
  const request=generation.current;
  setPending(true);
  setError('');
  void gate.current.run(onConfirm).catch(error=>{
   if(generation.current===request)setError(failureMessage?.(error)??'The action could not be completed. Please try again.');
  }).finally(()=>{
   if(generation.current===request)setPending(false);
  });
 };
 const cancelAction=<MatteAction label={cancelLabel} kind="confirmation" feedback="lighten" disabled={pending&&!repeatable}
  onPress={()=>{if(!repeatable&&gate.current.locked)return;setError('');onCancel();}} style={actionStyle}>
  <Text style={{...textRoles.confirmationAction,color:colors.ink,...(compact?{textAlign:'center' as const}:{})}}>{cancelLabel}</Text>
 </MatteAction>;
 const confirmAction=showConfirm?<MatteAction label={confirmLabel} testID={confirmTestID} kind="confirmation" feedback="lighten" disabled={pending||confirmDisabled}
  onPress={confirm} style={actionStyle}>
  <Text style={{...textRoles.confirmationAction,color:confirmTone==='accent'?colors.accent:colors.danger,
   ...(compact?{textAlign:'center' as const}:{})}}>{confirmLabel}</Text>
 </MatteAction>:null;
 return <View style={{gap:compact?compactDialogLayout.bodyGap:spacing.base}}>
  {message&&<Text style={compact?{...textRoles.floatingDialogBody,color:colors.muted,
   paddingHorizontal:compactDialogLayout.textInset}:{...textRoles.confirmationBody,color:colors.ink}}>{message}</Text>}
  {compact&&children?<View style={{paddingHorizontal:compactDialogLayout.textInset,gap:compactDialogLayout.bodyGap}}>{children}</View>:children}
  {error?<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13,
   ...(compact?{paddingHorizontal:compactDialogLayout.textInset}:{})}}>{error}</Text>:null}
  <View style={{flexDirection:stacked?'column':'row',gap:compact?compactDialogLayout.actionGap:spacing.sm}}>
   {cancelAction}{confirmAction}
  </View>
 </View>;
}
