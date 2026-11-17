import {LayoutAnimation,Platform,Text,View} from 'react-native';
import {useReducedMotion} from './motionPreference';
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
 const reduceMotion=useReducedMotion();
 const resizePickerShell=()=>{
  // Animate the native layout, including the glass modal boundary and its
  // bottom-anchored position, not merely the SwiftUI content swap. Collapse
  // follows the same geometry path. Reduce Motion uses an immediate resize.
  if(Platform.OS==='ios'&&!reduceMotion){
   LayoutAnimation.configureNext({duration:260,
    update:{type:LayoutAnimation.Types.easeInEaseOut}});
  }
 };
 const select=(day:string)=>{
  onSelect(day);
 };
 return <FloatingModal variant="calendar" scrollContent={false} visible={visible} title="Go to Date"
  onClose={onClose} dismissLabel="Close date navigation" testID="logs-go-to-date-sheet">
  <View style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar key={visible?'open':'closed'} multiple={false}
    initialDay={selected} selectedDays={[selected]}
    onMonthYearChooserChange={resizePickerShell}
    onChange={dates=>{if(dates[0])select(dates[0]);}}/>
   <View testID="go-to-date-today-action" style={{height:68,alignItems:'center',
    justifyContent:'center'}}>
    <GlassControl variant="solidAccent" label="Today" onPress={()=>select(localToday())}
     style={{width:168,height:controlSizes.taskAction,borderRadius:controlSizes.taskAction/2}}>
     <Text style={{fontSize:16,fontWeight:'500',color:'#FFFFFF'}}>Today</Text>
    </GlassControl>
   </View>
  </View>
 </FloatingModal>;
}
