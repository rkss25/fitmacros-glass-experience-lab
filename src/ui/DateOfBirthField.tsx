import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {DisclosureChevron} from './Disclosure';
import {dateKey} from '../domain/logic';
import {isRealCalendarDay} from './monthCalendarMath';
import {MatteAction} from './MatteAction';
import {FloatingModal} from './ModalPresentation';
import {DateOfBirthPicker} from './DateOfBirthPicker';
import {colors,radii,spacing,textRoles} from './tokens';

/** Domain validation accepts ages 19–100 inclusive; dates stay local date-only keys. */
const bounds=()=>{
 const today=new Date(),year=today.getFullYear(),month=today.getMonth(),day=today.getDate();
 return {minDay:dateKey(new Date(year-101,month,day+1,12)),
  maxDay:dateKey(new Date(year-19,month,day,12))};
};
const displayDate=(value:string)=>new Date(value+'T12:00:00').toLocaleDateString(undefined,{
 year:'numeric',month:'long',day:'numeric'
});
export function DateOfBirthField({value,onChange,label='Date of Birth',testID}:{
 value:string;onChange:(date:string)=>void;label?:string;testID?:string;
}){
 const [open,setOpen]=useState(false),[draft,setDraft]=useState(value),[epoch,setEpoch]=useState(0);
 const {minDay,maxDay}=bounds();
 const valid=(date:string)=>isRealCalendarDay(date)&&date>=minDay&&date<=maxDay;
 const openPicker=()=>{
  setDraft(valid(value)?value:maxDay);
  setEpoch(n=>n+1);
  setOpen(true);
 };
 return <>
  <View style={{gap:spacing.sm}} testID={testID??'date-of-birth-field'}>
   <Text style={{...textRoles.fieldLabel,color:colors.ink}}>{label}</Text>
   <View style={{borderWidth:1,borderColor:colors.line,
    backgroundColor:colors.paper,borderRadius:radii.field,overflow:'hidden'}}>
   <MatteAction label={'Choose '+label} kind="row" feedback="darken" onPress={openPicker}
    style={{minHeight:54,paddingHorizontal:spacing.md,
     flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm}}>
    <Text style={{fontSize:16,color:valid(value)?colors.ink:colors.muted,flexShrink:1}}>
     {valid(value)?displayDate(value):'Select date'}
    </Text>
    <DisclosureChevron size={18} expanded={open}/>
   </MatteAction>
   </View>
  </View>
  <FloatingModal variant="calendar" visible={open} title={label}
   onClose={()=>setOpen(false)} onConfirm={()=>{if(valid(draft)){onChange(draft);setOpen(false);}}}
   confirmDisabled={!valid(draft)} confirmLabel="Save date of birth"
   dismissLabel="Cancel date selection">
   <DateOfBirthPicker key={epoch} value={draft} minDay={minDay} maxDay={maxDay} onChange={setDraft}/>
  </FloatingModal>
 </>;
}
