import {useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {MatteAction} from './MatteAction';
import {colors,flatSelectionColor,spacing} from './tokens';

export type DateCalendarProps={
 multiple:boolean;selectedDays:string[];initialDay:string;onChange:(days:string[])=>void;
};
/** Shared web/Android and unlinked-native fallback only.
 * Dates and multi-selection semantics match the native SwiftUI calendar.
 */
export function DateCalendarFallback({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 const [month,setMonth]=useState(initialDay.slice(0,7));
 const title=new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
  month:'long',year:'numeric',timeZone:'UTC'});
 const choose=(date:string)=>{
  if(!multiple){onChange([date]);return;}
  onChange(selectedDays.includes(date)?
   selectedDays.filter(value=>value!==date):[...selectedDays,date].sort());
 };
 return <View testID="shared-date-calendar" style={{width:'100%',gap:spacing.sm}}>
  <View style={{minHeight:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <MatteAction kind="row" immediate label="Previous month" onPress={()=>setMonth(v=>shiftMonth(v,-1))}
    style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
    <ChevronLeft size={22} color={colors.ink}/>
   </MatteAction>
   <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>{title}</Text>
   <MatteAction kind="row" immediate label="Next month" onPress={()=>setMonth(v=>shiftMonth(v,1))}
    style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
    <ChevronRight size={22} color={colors.ink}/>
   </MatteAction>
  </View>
  <View style={{flexDirection:'row',alignItems:'center',minHeight:27}}>
   {calendarWeekdays.map(day=><Text key={day} style={{width:'14.2857%',textAlign:'center',
    color:colors.muted,fontSize:12,fontWeight:'600'}}>{day}</Text>)}
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap'}}>
   {monthCells(month).map(day=>{
    const active=selectedDays.includes(day),outside=day.slice(0,7)!==month;
    return <View key={day} style={{width:'14.2857%',height:47,
     alignItems:'center',justifyContent:'center'}}>
     <MatteAction kind="selection" surface="modal-card" immediate
      label={'Select '+day} accessibilityState={{selected:active}}
      onPress={()=>choose(day)}
      style={{width:40,height:40,borderRadius:20,
       backgroundColor:active?flatSelectionColor:'transparent',
       alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontSize:15,fontWeight:active?'700':'500',
       color:outside?colors.quiet:colors.ink}}>{Number(day.slice(8))}</Text>
     </MatteAction>
    </View>;
   })}
  </View>
 </View>;
}
