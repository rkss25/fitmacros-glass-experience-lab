import React,{useRef,useState} from 'react';
import {Text,View} from 'react-native';
import {CalendarDays,ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {FloatingModal} from './ModalPresentation';
import {colors,flatCardSurface,flatSelectionColor,pressOverlayFill,spacing} from './tokens';
import {MatteAction} from './MatteAction';
import type {Rect} from './modalGeometry';
import {calendarWeekdays,monthCells,shiftMonth} from './monthCalendarMath';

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
  <View ref={trigger} collapsable={false}>
  <MatteAction kind="card" immediate testID={testID}
   label={label+': '+(options.find(x=>x.value===value)?.label??value)}
   accessibilityState={{expanded:open}} onPress={show}
   style={{...flatCardSurface,minHeight:compact?52:49,paddingHorizontal:compact?0:14,
    flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
   {compact&&<Text style={{fontSize:14,fontWeight:'500',color:colors.ink}}>{label}</Text>}
   <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
    <Text style={{fontSize:14,color:colors.muted}}>{options.find(x=>x.value===value)?.label??value}</Text>
    <ChevronDown size={18} color={colors.muted}/>
   </View>
  </MatteAction>
  </View>
  <FloatingModal visible={open} onClose={()=>setOpen(false)} placement="anchored"
   anchorRef={trigger} anchorRect={anchor} estimatedHeight={options.length*49+12}
   testID={testID?testID+'-options':undefined}>
   <View>{options.map(option=><MatteAction key={option.value} kind="selection" immediate
    label={'Choose '+option.label} accessibilityState={{selected:option.value===value}}
    restFill={option.value===value?flatSelectionColor:'transparent'}
    pressedFill={option.value===value?colors.selectionPressed:pressOverlayFill}
    onPress={()=>{onChange(option.value);setOpen(false);}}
    style={{minHeight:49,borderRadius:12,paddingHorizontal:12,justifyContent:'center'}}>
    <Text style={{color:colors.ink,fontWeight:option.value===value?'700':'500'}}>{option.label}</Text>
   </MatteAction>)}</View>
  </FloatingModal>
 </View>;
}
export function DatePickerField({value,onChange,compact=false}:{value:string;onChange:(date:string)=>void;compact?:boolean}){
 const [open,setOpen]=useState(false),[month,setMonth]=useState(value.slice(0,7));
 const dates=monthCells(month);
 return <View style={{gap:compact?0:spacing.sm}}>
  {!compact&&<Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>Date</Text>}
  <MatteAction testID="food-details-date" kind="card" immediate
   label={'Choose date, currently '+value}
   onPress={()=>{setMonth(value.slice(0,7));setOpen(true);}}
   style={{...flatCardSurface,minHeight:compact?52:49,flexDirection:'row',
    alignItems:'center',gap:10,paddingHorizontal:compact?0:14}}>
   {compact?<Text style={{fontSize:14,fontWeight:'500',color:colors.ink,flex:1}}>Date</Text>:
    <CalendarDays size={18} color={colors.muted}/>}
   <Text style={{fontSize:14,color:compact?colors.muted:colors.ink,
    flex:compact?undefined:1}}>{new Date(value+'T12:00:00Z').toLocaleDateString(undefined,{
    month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</Text>
   <ChevronDown size={18} color={colors.muted}/>
  </MatteAction>
  <FloatingModal visible={open} title="Choose date" onClose={()=>setOpen(false)} maxWidth={360}>
   <View style={{gap:12}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <MatteAction kind="row" immediate label="Previous month" onPress={()=>setMonth(m=>shiftMonth(m,-1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronLeft size={22} color={colors.ink}/>
     </MatteAction>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
      {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{month:'long',year:'numeric',timeZone:'UTC'})}
     </Text>
     <MatteAction kind="row" immediate label="Next month" onPress={()=>setMonth(m=>shiftMonth(m,1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronRight size={22} color={colors.ink}/>
     </MatteAction>
    </View>
    <View style={{flexDirection:'row'}}>{calendarWeekdays.map(day=><Text key={day}
     style={{flex:1,textAlign:'center',fontSize:11,color:colors.muted}}>{day}</Text>)}</View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:3}}>
     {dates.map(day=><MatteAction key={day} testID={'pick-date-'+day} kind="selection" immediate
      label={'Select '+day} accessibilityState={{selected:day===value}}
      restFill={day===value?colors.accent:'transparent'}
      pressedFill={day===value?colors.accentPressed:pressOverlayFill}
      onPress={()=>{onChange(day);setOpen(false);}}
      style={{width:'14.2857%',height:41,alignItems:'center',justifyContent:'center',borderRadius:16}}>
      <Text style={{fontSize:13,fontWeight:day===value?'700':'500',
       color:day===value?'#FFFFFF':day.slice(0,7)===month?colors.ink:colors.quiet}}>{Number(day.slice(8))}</Text>
     </MatteAction>)}
    </View>
   </View>
  </FloatingModal>
 </View>;
}
