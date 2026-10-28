import React,{useRef,useState} from 'react';
import {Text,View} from 'react-native';
import {CalendarDays,ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {FloatingModal} from './ModalPresentation';
import {colors,flatCardSurface,spacing,radii,typography} from './tokens';
import {MatteAction} from './MatteAction';
import {FlatIconAction} from './FlatIconAction';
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
  {!compact&&<Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.ink}}>{label}</Text>}
  <View ref={trigger} collapsable={false}>
  <MatteAction kind="card" immediate testID={testID}
   label={label+': '+(options.find(x=>x.value===value)?.label??value)}
   accessibilityState={{expanded:open}} onPress={show}
   style={{...flatCardSurface,minHeight:compact?52:49,paddingHorizontal:compact?0:14,
    flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm}}>
   {compact&&<Text style={{fontSize:typography.secondary,fontWeight:'500',color:colors.ink}}>{label}</Text>}
   <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
    <Text style={{fontSize:typography.secondary,color:colors.muted}}>{options.find(x=>x.value===value)?.label??value}</Text>
    <ChevronDown size={18} color={colors.muted}/>
   </View>
  </MatteAction>
  </View>
  <FloatingModal visible={open} onClose={()=>setOpen(false)} placement="anchored"
   anchorRef={trigger} anchorRect={anchor} estimatedHeight={options.length*49+12}
   testID={testID?testID+'-options':undefined}>
   <View>{options.map(option=><MatteAction key={option.value} kind="selection" surface="floating" feedback="darken" pressMode="tap"
    label={'Choose '+option.label} accessibilityState={{selected:option.value===value}}
    onPress={()=>{onChange(option.value);setOpen(false);}}
    style={{minHeight:49,borderRadius:radii.floatingOption,paddingHorizontal:spacing.md,justifyContent:'center'}}>
    <Text style={{color:colors.ink,fontWeight:option.value===value?'700':'500'}}>{option.label}</Text>
   </MatteAction>)}</View>
  </FloatingModal>
 </View>;
}
export function DatePickerField({value,onChange,compact=false}:{value:string;onChange:(date:string)=>void;compact?:boolean}){
 const [open,setOpen]=useState(false),[month,setMonth]=useState(value.slice(0,7));
 const dates=monthCells(month);
 return <View style={{gap:compact?0:spacing.sm}}>
  {!compact&&<Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.ink}}>Date</Text>}
  <MatteAction testID="food-details-date" kind="card" immediate
   label={'Choose date, currently '+value}
   onPress={()=>{setMonth(value.slice(0,7));setOpen(true);}}
   style={{...flatCardSurface,minHeight:compact?52:49,flexDirection:'row',
    alignItems:'center',gap:10,paddingHorizontal:compact?0:14}}>
   {compact?<Text style={{fontSize:typography.secondary,fontWeight:'500',color:colors.ink,flex:1}}>Date</Text>:
    <CalendarDays size={18} color={colors.muted}/>}
   <Text style={{fontSize:typography.secondary,color:compact?colors.muted:colors.ink,
    flex:compact?undefined:1}}>{new Date(value+'T12:00:00Z').toLocaleDateString(undefined,{
    month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</Text>
   <ChevronDown size={18} color={colors.muted}/>
  </MatteAction>
  <FloatingModal visible={open} title="Choose date" onClose={()=>setOpen(false)} maxWidth={360}>
   <View style={{gap:spacing.md}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <FlatIconAction label="Previous month" onPress={()=>setMonth(m=>shiftMonth(m,-1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronLeft size={22} color={colors.ink}/>
     </FlatIconAction>
     <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>
      {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{month:'long',year:'numeric',timeZone:'UTC'})}
     </Text>
     <FlatIconAction label="Next month" onPress={()=>setMonth(m=>shiftMonth(m,1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronRight size={22} color={colors.ink}/>
     </FlatIconAction>
    </View>
    <View style={{flexDirection:'row'}}>{calendarWeekdays.map(day=><Text key={day}
     style={{flex:1,textAlign:'center',fontSize:typography.micro,color:colors.muted}}>{day}</Text>)}</View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:3}}>
     {dates.map(day=><MatteAction key={day} testID={'pick-date-'+day} kind="selection" selectionTone="accent" surface="floating" immediate
      label={'Select '+day} accessibilityState={{selected:day===value}}
      onPress={()=>{onChange(day);setOpen(false);}}
      style={{width:'14.2857%',height:41,alignItems:'center',justifyContent:'center',borderRadius:16}}>
      <Text style={{fontSize:typography.secondary,fontWeight:day===value?'700':'500',
       color:day===value?'#FFFFFF':day.slice(0,7)===month?colors.ink:colors.quiet}}>{Number(day.slice(8))}</Text>
     </MatteAction>)}
    </View>
   </View>
  </FloatingModal>
 </View>;
}
