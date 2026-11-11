import {useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';

export type DateCalendarProps={
 multiple:boolean;selectedDays:string[];initialDay:string;onChange:(days:string[])=>void;
};
const MONTHS=['January','February','March','April','May','June',
 'July','August','September','October','November','December'];
/** One 42-cell calendar on web/Android and older iOS binaries. The month
 * title opens a direct month/year chooser without changing selected days.
 */
export function DateCalendarFallback({multiple,selectedDays,initialDay,onChange}:DateCalendarProps){
 const [month,setMonth]=useState(initialDay.slice(0,7));
 const [chooserOpen,setChooserOpen]=useState(false);
 const [yearDraft,setYearDraft]=useState(initialDay.slice(0,4));
 const title=new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{
  month:'long',year:'numeric',timeZone:'UTC'});
 const todayKey=(()=>{const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');})();
 const choose=(day:string)=>{
  if(!multiple){onChange([day]);return;}
  onChange(selectedDays.includes(day)?
   selectedDays.filter(value=>value!==day):[...selectedDays,day].sort());
 };
 const chooseMonth=(number:number)=>{
  const year=Number(yearDraft);
  if(!Number.isInteger(year)||year<1900||year>2100)return;
  setMonth(String(year).padStart(4,'0')+'-'+String(number).padStart(2,'0'));
  setChooserOpen(false);
 };
 const openChooser=()=>{
  if(!chooserOpen)setYearDraft(month.slice(0,4));
  setChooserOpen(value=>!value);
 };
 return <View testID="shared-date-calendar" style={{width:'100%',height:350,gap:spacing.xs}}>
  <View style={{height:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <MatteAction kind="row" immediate label="Choose month and year"
    accessibilityState={{expanded:chooserOpen}} onPress={openChooser}
    style={{height:44,flexDirection:'row',alignItems:'center',gap:6,paddingHorizontal:6}}>
    <Text style={{color:colors.ink,fontSize:18,fontWeight:'600'}}>{title}</Text>
    <ChevronDown size={17} color={colors.accent}/>
   </MatteAction>
   <View style={{flexDirection:'row',alignItems:'center'}}>
    <MatteAction kind="row" immediate label="Previous month"
     onPress={()=>{setChooserOpen(false);setMonth(value=>shiftMonth(value,-1));}}
     style={{width:42,height:44,alignItems:'center',justifyContent:'center'}}>
     <ChevronLeft size={21} color={colors.ink}/>
    </MatteAction>
    <MatteAction kind="row" immediate label="Next month"
     onPress={()=>{setChooserOpen(false);setMonth(value=>shiftMonth(value,1));}}
     style={{width:42,height:44,alignItems:'center',justifyContent:'center'}}>
     <ChevronRight size={21} color={colors.ink}/>
    </MatteAction>
   </View>
  </View>
  {chooserOpen?
   <View testID="calendar-direct-month-year-chooser" style={{gap:8,paddingHorizontal:6}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:12}}>
     <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>Year</Text>
     <TextInput value={yearDraft} onChangeText={setYearDraft} maxLength={4}
      keyboardType="number-pad" accessibilityLabel="Calendar year"
      selectTextOnFocus style={{flex:1,height:43,borderWidth:1,
       borderColor:colors.line,borderRadius:12,paddingHorizontal:12,
       fontSize:16,color:colors.ink}}/>
    </View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:6}}>
     {MONTHS.map((name,index)=><View key={name} style={{width:'25%',paddingHorizontal:2}}>
      <MatteAction kind="selection" surface="modal-card" immediate
       label={'Show '+name+' '+yearDraft} onPress={()=>chooseMonth(index+1)}
       accessibilityState={{selected:month.slice(5)===String(index+1).padStart(2,'0')
        &&yearDraft===month.slice(0,4)}}
       style={{minHeight:48,borderRadius:13,alignItems:'center',justifyContent:'center'}}>
       <Text style={{fontSize:13,color:colors.ink}}>{name.slice(0,3)}</Text>
      </MatteAction>
     </View>)}
    </View>
   </View>:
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
      return <View key={day} style={{width:'14.2857%',height:44,
       alignItems:'center',justifyContent:'center'}}>
       <MatteAction kind="selection" surface="modal-card" immediate
        selectionTone="accent" label={'Select '+day}
        accessibilityState={{selected:chosen}} onPress={()=>choose(day)}
        style={{width:40,height:40,borderRadius:20,
         backgroundColor:chosen?colors.accent:'transparent',
         justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:chosen?'#FFFFFF':isToday?colors.accent:outside?colors.quiet:colors.ink,
         fontSize:16,fontWeight:chosen?'600':'400'}}>{Number(day.slice(8))}</Text>
       </MatteAction>
      </View>;
     })}
    </View>
   </>}
 </View>;
}
