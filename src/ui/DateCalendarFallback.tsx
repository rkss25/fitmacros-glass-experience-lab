import {useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';

export type DateCalendarProps={
 multiple:boolean;selectedDays:string[];initialDay:string;onChange:(days:string[])=>void;
};
/** The same 42-cell grid, accent-blue circles, and month navigation for single
 * and multiple dates on web/Android and native binaries without the module.
 */
export function DateCalendarFallback({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 const [month,setMonth]=useState(initialDay.slice(0,7));
 const title=new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
  month:'long',year:'numeric',timeZone:'UTC'});
 const choose=(day:string)=>{
  if(!multiple){onChange([day]);return;}
  onChange(selectedDays.includes(day)?
   selectedDays.filter(value=>value!==day):[...selectedDays,day].sort());
 };
 return <View testID="shared-date-calendar" style={{width:'100%',height:350,gap:spacing.xs}}>
  <View style={{height:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{color:colors.ink,fontSize:18,fontWeight:'600',paddingHorizontal:6}}>{title}</Text>
   <View style={{flexDirection:'row',alignItems:'center'}}>
    <MatteAction kind="row" immediate label="Previous month"
     onPress={()=>setMonth(value=>shiftMonth(value,-1))}
     style={{width:42,height:44,alignItems:'center',justifyContent:'center'}}>
     <ChevronLeft size={21} color={colors.ink}/>
    </MatteAction>
    <MatteAction kind="row" immediate label="Next month"
     onPress={()=>setMonth(value=>shiftMonth(value,1))}
     style={{width:42,height:44,alignItems:'center',justifyContent:'center'}}>
     <ChevronRight size={21} color={colors.ink}/>
    </MatteAction>
   </View>
  </View>
  <View style={{flexDirection:'row',height:25,alignItems:'center'}}>
   {calendarWeekdays.map(label=><Text key={label} style={{
    width:'14.2857%',textAlign:'center',fontSize:11,fontWeight:'500',
    color:colors.muted}}>{label.toUpperCase()}</Text>)}
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap'}}>
   {monthCells(month).map(day=>{
    const chosen=selectedDays.includes(day);
    const outside=day.slice(0,7)!==month;
    return <View key={day} style={{width:'14.2857%',height:44,
     alignItems:'center',justifyContent:'center'}}>
     <MatteAction kind="selection" surface="modal-card" immediate
      selectionTone="accent" label={'Select '+day}
      accessibilityState={{selected:chosen}} onPress={()=>choose(day)}
      style={{width:40,height:40,borderRadius:20,
       backgroundColor:chosen?colors.accent:'transparent',
       justifyContent:'center',alignItems:'center'}}>
      <Text style={{color:chosen?'#FFFFFF':outside?colors.quiet:colors.ink,
       fontSize:16,fontWeight:chosen?'600':'400'}}>{Number(day.slice(8))}</Text>
     </MatteAction>
    </View>;
   })}
  </View>
 </View>;
}
