import {Text,View} from 'react-native';
import {MatteAction} from './MatteAction';
import {colors,spacing,textRoles,controlSizes} from './tokens';

/** Shared confirmation content and controls for all destructive app actions.
 * Inline rendering inside FixedModal avoids stacking native Modal presenters.
 */
export function ConfirmationActions({message,cancelLabel='Cancel',confirmLabel,
 onCancel,onConfirm,showConfirm=true}:{
 message:string;cancelLabel?:string;confirmLabel:string;
 onCancel:()=>void;onConfirm:()=>void;showConfirm?:boolean;
}){
 return <View style={{gap:spacing.base}}>
  <Text style={{...textRoles.confirmationBody,color:colors.ink}}>{message}</Text>
  <View style={{flexDirection:'row',gap:spacing.sm}}>
   <MatteAction label={cancelLabel} kind="confirmation" feedback="lighten"
    onPress={onCancel} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:colors.ink}}>{cancelLabel}</Text>
   </MatteAction>
   {showConfirm&&<MatteAction label={confirmLabel} kind="confirmation" feedback="lighten"
    onPress={onConfirm} style={{flex:1,minHeight:controlSizes.confirmation,borderRadius:controlSizes.confirmation/2,
     justifyContent:'center',alignItems:'center'}}>
    <Text style={{...textRoles.confirmationAction,color:colors.danger}}>{confirmLabel}</Text>
   </MatteAction>}
  </View>
 </View>;
}
