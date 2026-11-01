import {useEffect,useState} from 'react';
import {Text,View} from 'react-native';
import {FloatingModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {DateCalendar} from './DateCalendar';
import {colors,spacing} from './tokens';

const localToday=()=>new Date(new Date().getTime()-
 new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

/** Go to Date now shares the same X / title / Check bottom-task contract.
 * Selecting a day is draft-only; X cancels, Check commits the navigation.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 const [draft,setDraft]=useState(selected);
 useEffect(()=>{if(visible)setDraft(selected);},[visible,selected]);
 return <FloatingModal variant="bottom-task" visible={visible} title="Go to Date"
  onClose={onClose} onConfirm={()=>{onSelect(draft);onClose();}}
  confirmLabel="Go to selected date" dismissLabel="Cancel date selection"
  testID="logs-go-to-date-sheet">
  <View style={{gap:spacing.md}}>
   <DateCalendar multiple={false} initialDay={selected} selectedDays={[draft]}
    onChange={dates=>{if(dates[0])setDraft(dates[0]);}}/>
   <MatteAction kind="row" label="Select today" immediate
    onPress={()=>setDraft(localToday())}
    style={{alignSelf:'center',minHeight:48,paddingHorizontal:24,
     borderRadius:24,alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.accent}}>Today</Text>
   </MatteAction>
  </View>
 </FloatingModal>;
}
