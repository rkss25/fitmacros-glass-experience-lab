import {useState} from 'react';
import {Text,View} from 'react-native';
import {FloatingModal} from './ModalPresentation';
import {GlassControl} from './GlassSurface';
import {DateCalendar} from './DateCalendar';
import {spacing,controlSizes} from './tokens';

const localToday=()=>new Date(new Date().getTime()-
 new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

/** Fixed-position, larger contextual glass calendar. No Check transaction:
 * selecting any date or Today navigates immediately. The shared floating
 * glass shell owns Apple's interactive material and native feedback.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 // A command revision, not a new calendar or a remount: Today must focus
 // the native visible month even if today was already the selected day.
 const [todayFocus,setTodayFocus]=useState({day:'',revision:0});
 const select=(day:string)=>onSelect(day);
 const jumpToToday=()=>{
  const day=localToday();
  setTodayFocus(previous=>({day,revision:previous.revision+1}));
  select(day);
 };
 return <FloatingModal variant="calendar" scrollContent={false} visible={visible} title="Go to Date"
  onClose={onClose} dismissLabel="Close date navigation" testID="logs-go-to-date-sheet">
  <View style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={visible?'open':'closed'} multiple={false}
    initialDay={selected} selectedDays={[selected]}
    focusRequest={todayFocus.revision?todayFocus.day+'#'+todayFocus.revision:undefined}
    onChange={dates=>{if(dates[0])select(dates[0]);}}/>
   <View testID="go-to-date-today-action" style={{height:68,alignItems:'center',
    justifyContent:'center'}}>
    <GlassControl variant="solidAccent" label="Today" onPress={jumpToToday}
     style={{width:168,height:controlSizes.taskAction,borderRadius:controlSizes.taskAction/2}}>
     <Text style={{fontSize:16,fontWeight:'500',color:'#FFFFFF'}}>Today</Text>
    </GlassControl>
   </View>
  </View>
 </FloatingModal>;
}
