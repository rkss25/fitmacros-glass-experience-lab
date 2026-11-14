import React from 'react';
import {View} from 'react-native';
import {DatePicker,Host} from '@expo/ui/swift-ui';
import {datePickerStyle} from '@expo/ui/swift-ui/modifiers';
import {spacing} from './tokens';

const asLocalDate=(day:string)=>new Date(Number(day.slice(0,4)),
 Number(day.slice(5,7))-1,Number(day.slice(8,10)),12);
const asDayKey=(date:Date)=>[
 date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),
 String(date.getDate()).padStart(2,'0')
].join('-');

/** The standard Apple compact DatePicker is the only iOS Logs date selector.
 * No custom seven-day strip, selected-day lens, glass capsule, pan handler,
 * artificial spring or manually overridden system today/selection colors.
 * Selecting a date still updates the same diary state via onSelect.
 */
export function DayCarousel({selected,onSelect}:{selected:string;onSelect:(day:string)=>void}){
 return <View testID="daily-date-carousel" style={{
  minHeight:52,alignItems:'flex-start',justifyContent:'center',
  marginHorizontal:spacing.screen,marginBottom:spacing.sm
 }}>
  <Host style={{width:270,height:52}}>
   <DatePicker title="Date" selection={asLocalDate(selected)}
    displayedComponents={['date']} modifiers={[datePickerStyle('compact')]}
    onDateChange={next=>onSelect(asDayKey(next))}/>
  </Host>
 </View>;
}
