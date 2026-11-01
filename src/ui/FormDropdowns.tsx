import React,{useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {ChevronsUpDown,ChevronLeft,ChevronRight} from 'lucide-react-native';
import {FloatingModal} from './ModalPresentation';
import {SelectionField} from './SelectionField';
import {NativeValueMenu} from './NativeValueMenu';
import {colors,radii} from './tokens';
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
 const displayValue=options.find(option=>option.value===value)?.label??value;
 const show=()=>{
  if(trigger.current?.measureInWindow)trigger.current.measureInWindow((x,y,width,height)=>{
   setAnchor({x,y,width,height});setOpen(true);
  });
  else setOpen(true);
 };
 return <View>
  <SelectionField label={label} compact={compact} testID={testID}>
   {Platform.OS==='ios'?
    <NativeValueMenu valueLabel={displayValue} selected={[value]}
     options={options} onSelect={onChange} accessibilityName={label+': '+displayValue}/>:
    <View ref={trigger} collapsable={false}>
     <MatteAction kind="row" immediate
      label={label+': '+displayValue} accessibilityState={{expanded:open}}
      onPress={show}
      style={{minWidth:148,minHeight:44,flexDirection:'row',alignItems:'center',
       justifyContent:'flex-end',gap:8}}>
      <Text numberOfLines={1} style={{fontSize:14,color:colors.muted,flexShrink:1}}>
       {displayValue}
      </Text>
      <ChevronsUpDown size={17} color={colors.muted}/>
     </MatteAction>
    </View>}
  </SelectionField>
  <FloatingModal visible={Platform.OS!=='ios'&&open} onClose={()=>setOpen(false)}
   placement="anchored" anchorRef={trigger} anchorRect={anchor}
   estimatedHeight={options.length*49+12}
   testID={testID?testID+'-options':undefined}>
   <View>{options.map(option=><MatteAction key={option.value} kind="selection" surface="floating" feedback="darken" pressMode="tap"
    label={'Choose '+option.label} accessibilityState={{selected:option.value===value}}
    onPress={()=>{onChange(option.value);setOpen(false);}}
    style={{minHeight:49,borderRadius:radii.floatingOption,paddingHorizontal:12,justifyContent:'center'}}>
    <Text style={{color:colors.ink,fontWeight:option.value===value?'700':'500'}}>{option.label}</Text>
   </MatteAction>)}</View>
  </FloatingModal>
 </View>;
}
export function DatePickerField({value,onChange,compact=false}:{value:string;onChange:(date:string)=>void;compact?:boolean}){
 const [open,setOpen]=useState(false),[month,setMonth]=useState(value.slice(0,7));
 const dates=monthCells(month);
 return <View>
  <SelectionField label="Date" compact={compact} testID="food-details-date">
   <MatteAction kind="row" immediate label={'Choose date, currently '+value}
    onPress={()=>{setMonth(value.slice(0,7));setOpen(true);}}
    style={{minHeight:44,minWidth:148,flexDirection:'row',
     alignItems:'center',justifyContent:'flex-end',gap:8}}>
    <Text numberOfLines={1} style={{fontSize:14,color:colors.muted}}>
     {new Date(value+'T12:00:00Z').toLocaleDateString(undefined,{
      month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}
    </Text>
    <ChevronsUpDown size={17} color={colors.muted}/>
   </MatteAction>
  </SelectionField>
  <FloatingModal visible={open} title="Choose date" onClose={()=>setOpen(false)} maxWidth={360}>
   <View style={{gap:12}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <FlatIconAction label="Previous month" onPress={()=>setMonth(m=>shiftMonth(m,-1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronLeft size={22} color={colors.ink}/>
     </FlatIconAction>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
      {new Date(month+'-01T12:00:00Z').toLocaleDateString(undefined,{month:'long',year:'numeric',timeZone:'UTC'})}
     </Text>
     <FlatIconAction label="Next month" onPress={()=>setMonth(m=>shiftMonth(m,1))}
      style={{minWidth:44,minHeight:44,justifyContent:'center',alignItems:'center'}}>
      <ChevronRight size={22} color={colors.ink}/>
     </FlatIconAction>
    </View>
    <View style={{flexDirection:'row'}}>{calendarWeekdays.map(day=><Text key={day}
     style={{flex:1,textAlign:'center',fontSize:11,color:colors.muted}}>{day}</Text>)}</View>
    <View style={{flexDirection:'row',flexWrap:'wrap',rowGap:3}}>
     {dates.map(day=><MatteAction key={day} testID={'pick-date-'+day} kind="selection" selectionTone="accent" surface="floating" immediate
      label={'Select '+day} accessibilityState={{selected:day===value}}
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
