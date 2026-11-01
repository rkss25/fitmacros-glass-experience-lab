import {Text,View} from 'react-native';
import {FixedModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {DateCalendar} from './DateCalendar';
import {colors,spacing} from './tokens';

const localToday=()=>new Date(new Date().getTime()-
 new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);

/** Native graphical SwiftUI DatePicker on iOS; one shared fallback elsewhere.
 * Choosing a date retains the existing immediate navigation behavior.
 */
export function GoToDateSheet({visible,selected,onClose,onSelect}:{
 visible:boolean;selected:string;onClose:()=>void;onSelect:(day:string)=>void;
}){
 const select=(day:string)=>{onSelect(day);onClose();};
 return <FixedModal visible={visible} title="Go to Date" rightAction="none"
  onClose={onClose} scrollContent={false} testID="logs-go-to-date-sheet">
  <View style={{gap:spacing.md}}>
   <DateCalendar multiple={false} initialDay={selected} selectedDays={[selected]}
    onChange={dates=>{if(dates[0])select(dates[0]);}}/>
   <MatteAction kind="row" label="Go to today" immediate
    onPress={()=>select(localToday())}
    style={{alignSelf:'center',minHeight:48,paddingHorizontal:24,
     borderRadius:24,alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.accent}}>Today</Text>
   </MatteAction>
  </View>
 </FixedModal>;
}
