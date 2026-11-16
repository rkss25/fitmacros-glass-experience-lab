import {useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {calendarWeekdays,monthCells,shiftMonth,calendarBounds,clampCalendarMonth} from './monthCalendarMath';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';
import {MonthYearWheelPicker} from './MonthYearWheelPicker';

export type DateCalendarProps={
 multiple:boolean;selectedDays:string[];initialDay:string;onChange:(days:string[])=>void;
 minDay?:string;maxDay?:string;
 /** The containing sheet may pause its scroll while this wheel is expanded. */
 onMonthYearChooserChange?:(open:boolean)=>void;
};
/** One 42-cell calendar on web/Android and older iOS binaries. The month
 * title opens a direct month/year chooser without changing selected days.
 */
export function DateCalendarFallback({multiple,selectedDays,initialDay,onChange,minDay,maxDay,onMonthYearChooserChange}:DateCalendarProps){
 const bounds=calendarBounds(minDay,maxDay);
 const {minMonth,maxMonth}=bounds;
 const clampMonth=(candidate:string)=>clampCalendarMonth(candidate,minMonth,maxMonth);
 const [month,setMonth]=useState(()=>clampMonth(initialDay.slice(0,7)));
 const [chooserOpen,setChooserOpen]=useState(false);
 const title=new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
  month:'long',year:'numeric',timeZone:'UTC'});
 const todayKey=(()=>{const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');})();
 const choose=(day:string)=>{
  if(day<bounds.minDay||day>bounds.maxDay)return;
  if(!multiple){onChange([day]);return;}
  onChange(selectedDays.includes(day)?
   selectedDays.filter(value=>value!==day):[...selectedDays,day].sort());
 };
 const setChooser=(open:boolean)=>{setChooserOpen(open);onMonthYearChooserChange?.(open);};
 const openChooser=()=>setChooser(!chooserOpen);
 return <View testID="shared-date-calendar" style={{width:'100%',height:multiple?374:350,gap:spacing.xs}}>
  <View style={{height:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <MatteAction kind="row" immediate label="Choose month and year"
    accessibilityState={{expanded:chooserOpen}} onPress={openChooser}
    style={{height:44,flexDirection:'row',alignItems:'center',gap:6,paddingHorizontal:6}}>
    <Text style={{color:colors.ink,fontSize:18,fontWeight:'600'}}>{title}</Text>
    <ChevronDown size={17} color={colors.accent}/>
   </MatteAction>
   {chooserOpen?
    <MatteAction kind="text" immediate
     label="Done choosing month and year" onPress={()=>setChooser(false)}
     style={{minWidth:58,height:44,alignItems:'flex-end',justifyContent:'center'}}>
     <Text style={{fontSize:16,fontWeight:'500',color:colors.accent}}>Done</Text>
    </MatteAction>:
    <View style={{flexDirection:'row',alignItems:'center'}}>
     <MatteAction kind="row" immediate label="Previous month"
      disabled={month<=minMonth}
      onPress={()=>setMonth(value=>clampMonth(shiftMonth(value,-1)))}
      style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
      <ChevronLeft size={21} color={colors.accent}/>
     </MatteAction>
     <MatteAction kind="row" immediate label="Next month"
      disabled={month>=maxMonth}
      onPress={()=>setMonth(value=>clampMonth(shiftMonth(value,1)))}
      style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
      <ChevronRight size={21} color={colors.accent}/>
     </MatteAction>
    </View>}
  </View>
  {chooserOpen?
   <MonthYearWheelPicker value={month} onChange={next=>setMonth(clampMonth(next))}
    minMonth={minMonth} maxMonth={maxMonth}/>:
   <>
    <View style={{flexDirection:'row',height:25,alignItems:'center'}}>
     {calendarWeekdays.map(label=><Text key={label} style={{
      width:'14.2857%',textAlign:'center',fontSize:11,fontWeight:'500',
      color:colors.muted}}>{label.toUpperCase()}</Text>)}
    </View>
    <View style={{flexDirection:'row',flexWrap:'wrap'}}>
     {monthCells(month).map(day=>{
      const chosen=selectedDays.includes(day);
      const isToday=day===todayKey;
      const outside=day.slice(0,7)!==month;
      const unavailable=day<bounds.minDay||day>bounds.maxDay;
      return <View key={day} style={{width:'14.2857%',height:44,
       alignItems:'center',justifyContent:'center'}}>
       <MatteAction kind="selection" surface="modal-card" immediate indicatorSize={40}
        selectionTone="accent" label={'Select '+day+(isToday?', today':'')}
        accessibilityState={{selected:chosen,disabled:unavailable}} disabled={unavailable} onPress={()=>choose(day)}
        style={{width:44,height:44,borderRadius:22,
         justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:chosen?'#FFFFFF':isToday?colors.accent:outside?colors.quiet:colors.ink,
         fontSize:16,fontWeight:chosen?'600':'400'}}>{Number(day.slice(8))}</Text>
       </MatteAction>
      </View>;
     })}
    </View>
   </>}
  {multiple?<Text accessibilityLabel={`${selectedDays.length} dates selected`}
   style={{fontSize:13,color:colors.muted,marginTop:6}}>{selectedDays.length} selected</Text>:null}
 </View>;
}
