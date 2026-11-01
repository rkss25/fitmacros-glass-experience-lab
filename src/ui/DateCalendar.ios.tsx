import {View} from 'react-native';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import {DateCalendarFallback,type DateCalendarProps} from './DateCalendarFallback';

type DatesEvent={nativeEvent:{dates:string[]}};
type CalendarViewProps={
 multiple:boolean;dates:string[];initialDay:string;
 onDatesChange:(event:DatesEvent)=>void;
 style:{width:'100%';height:number};
};
const linked=Boolean(requireOptionalNativeModule('FitmacrosCalendar'));
const NativeCalendar=linked?
 requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar'):null;

/** One selection UI for Copy, Move, Copy Day, Go to Date (and other date
 * consumers). A new native build links the custom SwiftUI calendar; old
 * binaries use the SAME compact fallback for either selection mode.
 */
export function DateCalendar({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 if(!NativeCalendar)return <DateCalendarFallback multiple={multiple}
  initialDay={initialDay} selectedDays={selectedDays} onChange={onChange}/>;
 return <View testID="native-shared-date-calendar" style={{width:'100%',height:350}}>
  <NativeCalendar multiple={multiple} dates={selectedDays} initialDay={initialDay}
   onDatesChange={event=>onChange(event.nativeEvent.dates)}
   style={{width:'100%',height:350}}/>
 </View>;
}
