import {useState} from 'react';
import {Text,View} from 'react-native';
import {FloatingModal} from './ModalPresentation';
import {GlassControl} from './GlassSurface';
import {DateCalendar} from './DateCalendar';
import {spacing,controlSizes} from './tokens';

const localToday=()=>new Date(new Date().getTime()-
 new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

/** Go to Date keeps the X / title / Check on a content-sized floating calendar.
 * Selecting a day is draft-only; X cancels, Check commits the navigation.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 const [draft,setDraft]=useState(selected);
 // The visible month changes on explicit navigation, not on every day selection.
 const [calendarAnchor,setCalendarAnchor]=useState(selected);
 const [calendarJump,setCalendarJump]=useState(0);
 // The sheet stays mounted after closing. Refresh only on a new opening,
 // not while the user edits a date; no effect-driven visual reset.
 const [wasVisible,setWasVisible]=useState(visible);
 if(wasVisible!==visible){
  setWasVisible(visible);
  if(visible)setDraft(selected);
  if(visible)setCalendarAnchor(selected);
 }
 const cancel=()=>{setDraft(selected);onClose();};
 return <FloatingModal variant="calendar" scrollContent={false} visible={visible} title="Go to Date"
  onClose={cancel} onConfirm={()=>{onSelect(draft);onClose();}}
  confirmLabel="Go to selected date" dismissLabel="Cancel date selection"
  testID="logs-go-to-date-sheet">
  <View style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={calendarJump+(visible?'-open':'-closed')}
    multiple={false} initialDay={calendarAnchor} selectedDays={[draft]}
    onChange={dates=>{if(dates[0])setDraft(dates[0]);}}/>
   <View testID="go-to-date-today-action" style={{height:68,alignItems:'center',
    justifyContent:'center'}}>
    <GlassControl variant="solidAccent" label="Today" onPress={()=>{const today=localToday();setDraft(today);setCalendarAnchor(today);setCalendarJump(value=>value+1);}}
     style={{width:168,height:controlSizes.taskAction,borderRadius:controlSizes.taskAction/2}}>
     <Text style={{fontSize:16,fontWeight:'500',color:'#FFFFFF'}}>Today</Text>
    </GlassControl>
   </View>
  </View>
 </FloatingModal>;
}
