import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronLeft,ChevronRight} from 'lucide-react-native';
import {FixedModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {colors,flatSelectionColor,spacing} from './tokens';

/** Reuse the canonical UTC-only month arithmetic; navigating changes only
 * the diary's existing selected date and never mutates food entries.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 const [month,setMonth]=useState(selected.slice(0,7));
 const days=monthCells(month);
 const header=new Date(month+'-01T12:00:00Z').toLocaleDateString('en-US',{
  month:'long',year:'numeric',timeZone:'UTC'});
 const select=(day:string)=>{onSelect(day);onClose();};
 return <FixedModal visible={visible} title="Go to Date" rightAction="none" onClose={onClose}
  scrollContent={false} testID="logs-go-to-date-sheet">
  <View style={{gap:12}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <MatteAction kind="row" label="Previous month" onPress={()=>setMonth(shiftMonth(month,-1))}
     style={{width:46,height:46,alignItems:'center',justifyContent:'center'}}>
     <ChevronLeft size={22} color={colors.ink}/>
    </MatteAction>
    <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>{header}</Text>
    <MatteAction kind="row" label="Next month" onPress={()=>setMonth(shiftMonth(month,1))}
     style={{width:46,height:46,alignItems:'center',justifyContent:'center'}}>
     <ChevronRight size={22} color={colors.ink}/>
    </MatteAction>
   </View>
   <View style={{flexDirection:'row',width:'100%'}}>
    {calendarWeekdays.map(day=><Text key={day} style={{width:'14.2857%',textAlign:'center',color:colors.muted,fontSize:12,fontWeight:'600'}}>{day}</Text>)}
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap'}}>
    {days.map(day=>{
     const active=day===selected,other=day.slice(0,7)!==month;
     return <View key={day} style={{width:'14.2857%',minHeight:48,alignItems:'center',justifyContent:'center'}}>
      <MatteAction kind="row" label={'Go to '+day} onPress={()=>select(day)}
       accessibilityState={{selected:active}}
       style={{width:44,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center',
        backgroundColor:active?flatSelectionColor:'transparent'}}>
       <Text style={{fontSize:15,color:other?colors.muted:colors.ink,fontWeight:active?'700':'500'}}>{Number(day.slice(-2))}</Text>
      </MatteAction>
     </View>;
    })}
   </View>
   <MatteAction kind="row" label="Go to today" onPress={()=>select(new Date(new Date().getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10))}
    style={{minHeight:48,alignItems:'center',justifyContent:'center',marginTop:spacing.sm}}>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.accent}}>Today</Text>
   </MatteAction>
  </View>
 </FixedModal>;
}
