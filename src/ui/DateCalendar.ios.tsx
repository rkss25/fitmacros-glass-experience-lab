import {useState} from 'react';
import {Pressable,ScrollView,Text,View} from 'react-native';
import {Host,DatePicker as SystemDatePicker} from '@expo/ui/swift-ui';
import {datePickerStyle} from '@expo/ui/swift-ui/modifiers';
import {requireNativeViewManager,requireOptionalNativeModule} from 'expo-modules-core';
import type {DateCalendarProps} from './DateCalendarFallback';
import {colors,radii} from './tokens';

type DatesEvent={nativeEvent:{dates:string[]}};
type CalendarViewProps={
 multiple:boolean;dates:string[];initialDay:string;
 onDatesChange:(event:DatesEvent)=>void;
 style:{width:'100%';height:number};
};
const nativeAvailable=Boolean(requireOptionalNativeModule('FitmacrosCalendar'));
const NativeMultiCalendar=nativeAvailable?
 requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar'):null;

// A date-only selection is always represented at local noon. Avoid UTC/local
// midnight drift across time zones when bridging Expo UI DatePicker Date values.
const dateAtNoon=(key:string)=>{
 const year=Number(key.slice(0,4));
 const month=Number(key.slice(5,7));
 const day=Number(key.slice(8,10));
 return new Date(year,month-1,day,12,0,0);
};
const keyForDate=(date:Date)=>{
 const year=date.getFullYear();
 const month=String(date.getMonth()+1).padStart(2,'0');
 const day=String(date.getDate()).padStart(2,'0');
 return `${year}-${month}-${day}`;
};
const shortDate=(day:string)=>dateAtNoon(day).toLocaleDateString(undefined,{month:'short',day:'numeric'});

/** Linked native binaries use UIKit UICalendarView for both modes.
 * For older iOS binaries, Expo UI's already-linked graphical system picker
 * replaces the rejected JS-drawn grid; selected-date chips preserve multi
 * semantics until the local Swift module is present in a fresh native build.
 */
export function DateCalendar({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 const [cursor,setCursor]=useState(()=>dateAtNoon(initialDay));
 // Single-date picker is controlled by the parent, including the Today action.
 // The multi-date fallback retains only its current browsing cursor locally.
 const displayDate=multiple?cursor:dateAtNoon(selectedDays[0]??initialDay);
 const choose=(date:Date)=>{
  const day=keyForDate(date);
  setCursor(dateAtNoon(day));
  onChange(multiple?
   (selectedDays.includes(day)?selectedDays.filter(d=>d!==day):[...selectedDays,day].sort()):
   [day]);
 };
 if(NativeMultiCalendar){
  return <View testID={multiple?"native-multi-date-calendar":"native-single-date-calendar"} style={{width:'100%',height:multiple?374:350}}>
   <NativeMultiCalendar multiple={multiple} dates={selectedDays} initialDay={initialDay}
    onDatesChange={event=>onChange(event.nativeEvent.dates)}
    style={{width:'100%',height:350}}/>
   {multiple?<Text accessibilityLabel={`${selectedDays.length} dates selected`} style={{fontSize:13,color:colors.muted,marginTop:6}}>{selectedDays.length} selected</Text>:null}
  </View>;
 }
 return <View testID={multiple?'native-graphical-multi-fallback':'native-graphical-date-calendar'}
  style={{width:'100%',height:multiple?396:350}}>
  <Host style={{width:'100%',height:350}}>
   <SystemDatePicker title="Date" selection={displayDate} displayedComponents={['date']}
    modifiers={[datePickerStyle('graphical')]} onDateChange={choose}/>
  </Host>
  {multiple?<View testID="native-multi-date-selected-days"
   style={{height:46,flexDirection:'row',alignItems:'center',gap:8}}>
   <Text style={{fontSize:12,color:colors.muted}}>{selectedDays.length} selected</Text>
   <ScrollView horizontal showsHorizontalScrollIndicator={false}
    keyboardShouldPersistTaps="always" contentContainerStyle={{gap:6,alignItems:'center'}}>
    {selectedDays.map(day=><Pressable key={day} accessibilityRole="button"
     accessibilityLabel={'Remove '+day} onPress={()=>onChange(selectedDays.filter(d=>d!==day))}
     style={{minHeight:44,paddingHorizontal:9,borderRadius:radii.row,
      borderColor:colors.line,borderWidth:1,justifyContent:'center'}}>
     <Text style={{fontSize:12,color:colors.ink}}>{shortDate(day)} ×</Text>
    </Pressable>)}
   </ScrollView>
  </View>:null}
 </View>;
}
