import {View} from 'react-native';
import {DatePicker,Host} from '@expo/ui/swift-ui';
import {datePickerStyle} from '@expo/ui/swift-ui/modifiers';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import {DateCalendarFallback,type DateCalendarProps} from './DateCalendarFallback';

type DatesEvent={nativeEvent:{dates:string[]}};
type MultiProps={dates:string[];onDatesChange:(event:DatesEvent)=>void;style:{width:'100%';height:number}};
const linked=Boolean(requireOptionalNativeModule('FitmacrosCalendar'));
// Keep Expo Go / stale native binaries functional until the tiny module is linked.
const MultiDateView=linked?
 requireNativeViewManager<MultiProps>('FitmacrosCalendar'):null;

const toLocalDate=(day:string)=>new Date(day+'T12:00:00');
const toKey=(value:Date)=>[value.getFullYear(),
 String(value.getMonth()+1).padStart(2,'0'),String(value.getDate()).padStart(2,'0')].join('-');

/** Apple's graphical DatePicker for one day; native MultiDatePicker for Copy.
 * A missing native bridge falls back to the shared calendar without crashing.
 */
export function DateCalendar({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 if(multiple){
  if(!MultiDateView)return <DateCalendarFallback multiple selectedDays={selectedDays}
   initialDay={initialDay} onChange={onChange}/>;
  return <View testID="native-multi-date-calendar" style={{width:'100%',height:352}}>
   <MultiDateView dates={selectedDays}
    onDatesChange={event=>onChange(event.nativeEvent.dates)}
    style={{width:'100%',height:352}}/>
  </View>;
 }
 return <Host testID="native-single-date-calendar" style={{width:'100%',height:352}}>
  <DatePicker title="Select a date"
   selection={toLocalDate(selectedDays[0]??initialDay)}
   displayedComponents={['date']} modifiers={[datePickerStyle('graphical')]}
   onDateChange={value=>onChange([toKey(value)])}/>
 </Host>;
}
