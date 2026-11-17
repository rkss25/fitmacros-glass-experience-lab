import {useState} from 'react';
import {Text,View} from 'react-native';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import type {DateCalendarProps} from './DateCalendar.types';
import {colors} from './tokens';

type DatesEvent={nativeEvent:{dates:string[]}};
type ChooserEvent={nativeEvent:{open:boolean}};
type CalendarViewProps={
 multiple:boolean;dates:string[];initialDay:string;minDay?:string;maxDay?:string;
 onDatesChange:(event:DatesEvent)=>void;
 onMonthYearChooserChange:(event:ChooserEvent)=>void;
 style:{width:'100%';height:number};
};

const nativeAvailable=Boolean(requireOptionalNativeModule('FitmacrosCalendar'));
const NativeCalendarView=nativeAvailable?
 requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar'):null;

/** The sole iOS calendar renderer for Go to Date, Copy, Move and Copy Day.
 * A native build missing FitmacrosCalendar must expose its integration error,
 * never silently substitute the Android/web calendar on iOS.
 */
export function DateCalendar(props:DateCalendarProps){
 const {multiple,selectedDays,initialDay,minDay,maxDay,onChange,onMonthYearChooserChange}=props;
 const [monthYearExpanded,setMonthYearExpanded]=useState(false);
 // Match the native SwiftUI content height so the containing glass modal
 // has a real layout delta to animate (not just an internal crossfade).
 const calendarHeight=monthYearExpanded?414:350;
 if(!NativeCalendarView)return <View testID="native-calendar-module-unavailable"
  accessibilityRole="alert" style={{width:'100%',minHeight:multiple?374:350,
   justifyContent:'center',alignItems:'center',paddingHorizontal:24,gap:8}}>
  <Text style={{fontSize:16,fontWeight:'600',textAlign:'center',color:colors.ink}}>
   Native calendar unavailable in this iOS build
  </Text>
  <Text style={{fontSize:14,textAlign:'center',color:colors.muted}}>
   Install an updated iOS build with FitmacrosCalendar linked to select dates.
  </Text>
 </View>;
 return <View testID={multiple?'native-multi-date-calendar':'native-single-date-calendar'}
  style={{width:'100%',height:calendarHeight+(multiple?24:0)}}>
  <NativeCalendarView multiple={multiple} dates={selectedDays} initialDay={initialDay}
   minDay={minDay} maxDay={maxDay}
   onDatesChange={event=>onChange(event.nativeEvent.dates)}
   onMonthYearChooserChange={event=>{
    const open=event.nativeEvent.open;
    // The parent configures the next native layout animation before the
    // expanded content and outer shell are measured in this React commit.
    onMonthYearChooserChange?.(open);
    setMonthYearExpanded(open);
   }}
   style={{width:'100%',height:calendarHeight}}/>
  {multiple?<Text accessibilityLabel={`${selectedDays.length} dates selected`}
   style={{fontSize:13,color:colors.muted,marginTop:6}}>{selectedDays.length} selected</Text>:null}
 </View>;
}
