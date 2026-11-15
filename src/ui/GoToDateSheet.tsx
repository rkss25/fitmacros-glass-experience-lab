import {useState} from 'react';
import {View} from 'react-native';
import {FloatingModal} from './ModalPresentation';
import {Button as SwiftButton,Host} from '@expo/ui/swift-ui';
import {buttonStyle,controlSize,tint} from '@expo/ui/swift-ui/modifiers';
import {DateCalendar} from './DateCalendar';
import {colors,spacing} from './tokens';

const localToday=()=>new Date(new Date().getTime()-
 new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

/** Go to Date keeps the X / title / Check on a content-sized floating calendar.
 * Selecting a day is draft-only; X cancels, Check commits the navigation.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 const [draft,setDraft]=useState(selected);
 const [calendarJump,setCalendarJump]=useState(0);
 // The sheet stays mounted after closing. Refresh only on a new opening,
 // not while the user edits a date; no effect-driven visual reset.
 const [wasVisible,setWasVisible]=useState(visible);
 if(wasVisible!==visible){
  setWasVisible(visible);
  if(visible)setDraft(selected);
 }
 const cancel=()=>{setDraft(selected);onClose();};
 return <FloatingModal variant="calendar" scrollContent={false} visible={visible} title="Go to Date"
  onClose={cancel} onConfirm={()=>{onSelect(draft);onClose();}}
  confirmLabel="Go to selected date" dismissLabel="Cancel date selection"
  testID="logs-go-to-date-sheet">
  <View style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={calendarJump+(visible?'-open':'-closed')}
    multiple={false} initialDay={draft} selectedDays={[draft]}
    onChange={dates=>{if(dates[0])setDraft(dates[0]);}}/>
   <View testID="go-to-date-today-action" style={{height:68,alignItems:'center',
    justifyContent:'center'}}>
     <Host matchContents>
      <SwiftButton label="Today"
       onPress={()=>{setDraft(localToday());setCalendarJump(value=>value+1);}}
       modifiers={[buttonStyle('borderedProminent'),controlSize('large'),tint(colors.accent)]}/>
     </Host>
   </View>
  </View>
 </FloatingModal>;
}
