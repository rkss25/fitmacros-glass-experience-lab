import React,{useRef,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {CalendarDays,ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {FloatingModal} from './ModalPresentation';
import {colors,flatCardSurface,spacing} from './tokens';
import type {Rect} from './modalGeometry';

type Option<T extends string>={value:T;label:string};
/** One anchored field-menu implementation, reusing canonical FloatingModal. */
export function SelectDropdown<T extends string>({label,value,options,onChange,testID,compact=false}:{
 label:string;value:T;options:readonly Option<T>[];onChange:(next:T)=>void;testID?:string;
 compact?:boolean;
}){
 const [open,setOpen]=useState(false),[anchor,setAnchor]=useState<Rect|null>(null);
 const trigger=useRef<View>(null);
 const show=()=>{
  if(trigger.current?.measureInWindow)trigger.current.measureInWindow((x,y,width,height)=>{
   setAnchor({x,y,width,height});setOpen(true);
  });
  else setOpen(true);
 };
 return <View style={{gap:compact?0:spacing.sm}}>
  {!compact&&<Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>{label}</Text>}
  <Pressable ref={trigger} testID={testID} accessibilityRole="button"
   accessibilityLabel={label+': '+(options.find(x=>x.value===value)?.label??value)}
   accessibilityState={{expanded:open}} onPress={show}
   style={{...flatCardSurface,minHeight:compact?52:49,paddingHorizontal:compact?0:14,
    flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
   {compact&&<Text style={{fontSize:14,fontWeight:'500',color:colors.ink}}>{label}</Text>}
   <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
    <Text style={{fontSize:14,color:colors.muted}}>{options.find(x=>x.value===value)?.label??value}</Text>
    <ChevronDown size={18} color={colors.muted}/>
   </View>
  </Pressable>
  <FloatingModal visible={open} onClose={()=>setOpen(false)} placement="anchored"
   anchorRef={trigger} anchorRect={anchor} estimatedHeight={options.length*49+12}
   testID={testID?testID+'-options':undefined}>
   <View>{options.map(option=><Pressable key={option.value}
    accessibilityRole="button" accessibilityLabel={'Choose '+option.label}
    accessibilityState={{selected:option.value===value}}
    onPress={()=>{onChange(option.value);setOpen(false);}}
    style={{minHeight:49,borderRadius:12,paddingHorizontal:12,
     justifyContent:'center',backgroundColor:option.value===value?'rgba(157,162,171,.19)':'transparent'}}>
    <Text style={{color:colors.ink,fontWeight:option.value===value?'700':'500'}}>{option.label}</Text>
   </Pressable>)}</View>
  </FloatingModal>
 </View>;
}
const dayOfWeek=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const iso=(date:Date)=>date.toISOString().slice(0,10);
function monthCells(month:string){
 const first=new Date(month+'-01T12:00:00Z');
 const firstWeekday=(first.getUTCDay()+6)%7;
 const start=Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),1-firstWeekday,12);
 return Array.from({length:42},(_,i)=>iso(new Date(start+i*86400000)));
}
function shiftMonth(month:string,delta:number){
 const d=new Date(month+'-01T12:00:00Z');
 return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+delta,1,12))).slice(0,7);
}
export function DatePickerField({value,onChange,compact=false}:{value:string;onChange:(date:string)=>void;compact?:boolean}){
 const [open,setOpen]=useState(false),[month,setMonth]=useState(value.slice(0,7));
 const dates=monthCells(month);
 return <View style={{gap:compact?0:spacing.sm}}>
  {!compact&&<Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>Date</Text>}
  <Pressable testID="food-details-date" accessibilityRole="button"
   accessibilityLabel={'Choose date, currently '+value}
   onPress={()=>{setMonth(value.slice(0,7));setOpen(true);}}
   style={{...flatCardSurface,minHeight:compact?52:49,flexDirection:'row',
    alignItems:'center',gap:10,paddingHorizontal:compact?0:14}}>
   {compact?<Text style={{fontSize:14,fontWeight:'500',color:colors.ink,flex:1}}>Date</Text>:
    <CalendarDays size={18} color={colors.muted}/>}
   <Text style={{fontSize:14,color:compact?colors.muted:colors.ink,
    flex:compact?undefined:1}}>{new Date(value+'T12:00:00Z').toLocaleDateString(undefined,{
    month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</Text>
   <ChevronDown size={18} color={colors.muted}/>
  </Pressable>
  <FloatingModal visible={open} title="Choose date" onClose={()=>setOpen(false)} maxWidth={360}>
   <View style={{gap:12}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Previous month" onPress={()=>setMonth(m=>shiftMonth(m,-1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronLeft size={22} color={colors.ink}/>
     </Pressable>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
      {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{month:'long',year:'numeric',timeZone:'UTC'})}
     </Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Next month" onPress={()=>setMonth(m=>shiftMonth(m,1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronRight size={22} color={colors.ink}/>
     </Pressable>
    </View>
    <View style={{flexDirection:'row'}}>{dayOfWeek.map(day=><Text key={day}
     style={{flex:1,textAlign:'center',fontSize:11,color:colors.muted}}>{day}</Text>)}</View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:3}}>
     {dates.map(day=><Pressable key={day} testID={'pick-date-'+day} accessibilityRole="button"
      accessibilityLabel={'Select '+day} accessibilityState={{selected:day===value}}
      onPress={()=>{onChange(day);setOpen(false);}}
      style={{width:'14.2857%',height:41,alignItems:'center',justifyContent:'center',borderRadius:16,
       backgroundColor:day===value?colors.accent:'transparent'}}>
      <Text style={{fontSize:13,fontWeight:day===value?'700':'500',
       color:day===value?'#FFFFFF':day.slice(0,7)===month?colors.ink:colors.quiet}}>{Number(day.slice(8))}</Text>
     </Pressable>)}
    </View>
   </View>
  </FloatingModal>
 </View>;
}
