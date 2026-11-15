import {Text,View} from 'react-native';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import {DateCalendarFallback,type DateCalendarProps} from './DateCalendarFallback';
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

/** One shared date selection contract for Go to Date, Copy, Move and Copy Day.
 * New iOS builds use the native SwiftUI day-grid + native month/year wheels so
 * today's accent text and blue/white selected day are independently styled.
 * Existing installed binaries without the local module use the same accessible
 * RN calendar and no-keyboard wheel as web/Android, not a system DatePicker
 * whose uncustomizable selected/today colors contradict the approved UI.
 */
export function DateCalendar(props:DateCalendarProps){
 const {multiple,selectedDays,initialDay,minDay,maxDay,onChange,onMonthYearChooserChange}=props;
 if(!NativeCalendarView)return <DateCalendarFallback {...props}/>;
 return <View testID={multiple?'native-multi-date-calendar':'native-single-date-calendar'}
  style={{width:'100%',height:multiple?374:350}}>
  <NativeCalendarView multiple={multiple} dates={selectedDays} initialDay={initialDay}
   minDay={minDay} maxDay={maxDay}
   onDatesChange={event=>onChange(event.nativeEvent.dates)}
   onMonthYearChooserChange={event=>onMonthYearChooserChange?.(event.nativeEvent.open)}
   style={{width:'100%',height:350}}/>
  {multiple?<Text accessibilityLabel={`${selectedDays.length} dates selected`}
   style={{fontSize:13,color:colors.muted,marginTop:6}}>{selectedDays.length} selected</Text>:null}
 </View>;
}
