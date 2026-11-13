import React from 'react';
import {View} from 'react-native';
import {Host,DatePicker as SystemDatePicker} from '@expo/ui/swift-ui';
import {datePickerStyle} from '@expo/ui/swift-ui/modifiers';

const atNoon=(key:string)=>new Date(Number(key.slice(0,4)),Number(key.slice(5,7))-1,Number(key.slice(8,10)),12);
const dateKey=(date:Date)=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),
 String(date.getDate()).padStart(2,'0')].join('-');

/** True native iOS date picker with the same 19–100 year domain limits. */
export function DateOfBirthPicker({value,minDay,maxDay,onChange}:{
 value:string;minDay:string;maxDay:string;onChange:(value:string)=>void;
}){
 return <View testID="native-date-of-birth-picker" style={{width:'100%',height:350}}>
  <Host style={{width:'100%',height:350}}>
   <SystemDatePicker title="Date of Birth" selection={atNoon(value)}
    displayedComponents={['date']} range={{start:atNoon(minDay),end:atNoon(maxDay)}}
    modifiers={[datePickerStyle('graphical')]}
    onDateChange={next=>onChange(dateKey(next))}/>
  </Host>
 </View>;
}
