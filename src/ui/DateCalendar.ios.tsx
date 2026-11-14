import React from 'react';
import {Text,View} from 'react-native';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import {DatePicker,Host} from '@expo/ui/swift-ui';
import {datePickerStyle} from '@expo/ui/swift-ui/modifiers';
import type {DateCalendarProps} from './DateCalendarFallback';

type DatesEvent={nativeEvent:{dates:string[]}};
type CalendarViewProps={
 multiple:boolean;dates:string[];initialDay:string;minDay?:string;maxDay?:string;
 onDatesChange:(event:DatesEvent)=>void;
 style:{width:'100%';height:number};
};
const nativeAvailable=Boolean(requireOptionalNativeModule('FitmacrosCalendar'));
const NativeCalendarView=nativeAvailable?
 requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar'):null;
const atNoon=(day:string)=>new Date(Number(day.slice(0,4)),
 Number(day.slice(5,7))-1,Number(day.slice(8,10)),12);
const dayKey=(day:Date)=>[day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),
 String(day.getDate()).padStart(2,'0')].join('-');

/** Shared native-only date contract for Go to Date and Copy/Move/Copy Day.
 * In a rebuilt iOS client, the local module presents standard Apple graphical
 * DatePicker/MultiDatePicker. Expo UI DatePicker keeps single selection native
 * when the custom module has not been linked yet. Multi-selection explicitly
 * requires a rebuilt client; the old handcrafted calendar is never rendered.
 */
export function DateCalendar({multiple,selectedDays,initialDay,minDay,maxDay,onChange}:DateCalendarProps){
 const height=multiple?385:365;
 if(NativeCalendarView)return <View testID={multiple?'native-multi-date-calendar':'native-single-date-calendar'}
  style={{width:'100%',height}}>
  <NativeCalendarView multiple={multiple} dates={selectedDays} initialDay={initialDay}
   minDay={minDay} maxDay={maxDay}
   onDatesChange={event=>onChange(event.nativeEvent.dates)}
   style={{width:'100%',height}}/>
 </View>;
 if(multiple)return <View testID="native-calendar-rebuild-required"
  accessibilityRole="alert" style={{minHeight:180,justifyContent:'center',padding:16}}>
  <Text>Multi-date selection requires a fresh iOS development build with the native calendar module.</Text>
 </View>;
 return <View testID="native-single-date-calendar" style={{width:'100%',height}}>
  <Host style={{width:'100%',height}}>
   <DatePicker title="Select date" selection={atNoon(selectedDays[0]??initialDay)}
    displayedComponents={['date']}
    {...(minDay||maxDay?{range:{
     start:atNoon(minDay??'1900-01-01'),end:atNoon(maxDay??'2100-12-31')
    }}:{})}
    modifiers={[datePickerStyle('graphical')]}
    onDateChange={next=>onChange([dayKey(next)])}/>
  </Host>
 </View>;
}
