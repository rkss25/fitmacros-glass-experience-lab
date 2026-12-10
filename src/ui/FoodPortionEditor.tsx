import React,{useRef,useState} from 'react';
import {Keyboard,Text,View} from 'react-native';
import {parsePortion,type MeasureUnit,type PortionDraft} from '../domain/servingAmount';
import type {NutrientKey} from '../domain/types';
import {FoodEntryContent} from './FoodEntryContent';
import {PortionFields} from './PortionFields';
import {FloatingModal} from './ModalPresentation';
import {ConfirmationActions} from './ConfirmationActions';
import {colors,spacing,textRoles} from './tokens';

type Review={valid:boolean;grams:number;unit:MeasureUnit;nutrients:Partial<Record<NutrientKey,number|null>>};
type Props={name:string;descriptor:string;initial:PortionDraft;gramsPerMl?:number;visible:boolean;
 review:(draft:PortionDraft)=>Review;onApply:(draft:PortionDraft)=>void;
 onClose:()=>void;onDismissComplete:()=>void;amountTestID?:string;title?:string;confirmLabel?:string};

/** The shared isolated editor for any food or ingredient portion. The domain
 * owner supplies the live review and Apply behavior; this component never saves. */
export function FoodPortionEditor({name,descriptor,initial,gramsPerMl,visible,review,onApply,onClose,onDismissComplete,
 amountTestID,title='Edit Portion',confirmLabel='Apply'}:Props){
 const [draft,setDraft]=useState<PortionDraft>(()=>({...initial}));
 const completed=useRef(false);
 const result=review(draft);
 const close=()=>{if(completed.current)return;completed.current=true;Keyboard.dismiss();onClose();};
 return <FloatingModal visible={visible} title={title} titleAlign="left"
  testID="individual-portion-floating-modal" maxWidth={390} scrollContent onClose={close} onDismissComplete={onDismissComplete}>
  <ConfirmationActions visible={visible} confirmLabel={confirmLabel}
   cancelLabel="Cancel" confirmTone="accent" confirmDisabled={!result.valid} onCancel={close}
   onConfirm={()=>{if(completed.current||!result.valid)return;onApply(draft);close();}}
   confirmTestID="individual-portion-apply">
   <FoodEntryContent name={name} descriptor={descriptor} grams={result.grams} serving={parsePortion(draft.serving)}
    measureUnit={result.unit} gramsPerMl={gramsPerMl} nutrients={result.nutrients}/>
   <View style={{gap:spacing.xs}}>
    <PortionFields portion={draft} onChange={setDraft} unit={result.unit} gramsPerMl={gramsPerMl}
     amountTestID={amountTestID??"individual-portion-amount"} servingTestID="individual-portion-serving"
     validateDraft={value=>review(value).valid}/>
   </View>
   <Text style={{...textRoles.pageRowSubtitle,color:result.valid?colors.muted:colors.danger}}>
    {result.valid?(result.unit==='mL'?'Set the volume per serving and the number of servings consumed.':'Set the weight per serving and the number of servings consumed.'):'Enter a valid portion up to 5000 g equivalent.'}
   </Text>
  </ConfirmationActions>
 </FloatingModal>;
}
