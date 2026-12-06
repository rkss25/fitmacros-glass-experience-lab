import React,{useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check} from 'lucide-react-native';
import {DisclosureChevron} from './Disclosure';
import {FloatingModal} from './ModalPresentation';
import {SelectionField} from './SelectionField';
import {NativeValueMenu} from './NativeValueMenu';
import {colors} from './tokens';
import {managerMenuRow} from './SharedList';
import {GroupedMenu,sharedMenuRowStyle,sharedMenuEstimatedHeight} from './ContextualMenu';
import {MatteAction} from './MatteAction';
import type {Rect} from './modalGeometry';
import {DateCalendar} from './DateCalendar';

type Option<T extends string>={value:T;label:string};
/** One anchored field-menu implementation, reusing canonical FloatingModal. */
export function SelectDropdown<T extends string>({label,value,options,onChange,testID,compact=false,groupIndex}:{
 label:string;value:T;options:readonly Option<T>[];onChange:(next:T)=>void;testID?:string;
 compact?:boolean;groupIndex?:number;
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
  <SelectionField label={label} compact={compact} testID={testID} groupIndex={groupIndex}>
   {Platform.OS==='ios'?
    <NativeValueMenu groupedValue={groupIndex!==undefined} valueLabel={displayValue} selected={[value]}
     options={options} onSelect={onChange} accessibilityName={label+': '+displayValue}/>:
    <View ref={trigger} collapsable={false}>
     <MatteAction kind="row" immediate
      label={label+': '+displayValue} accessibilityState={{expanded:open}}
      onPress={show}
      style={{minWidth:148,minHeight:44,flexDirection:'row',alignItems:'center',
       justifyContent:'flex-end',gap:8}}>
      <Text numberOfLines={1} style={{...(groupIndex!==undefined?managerMenuRow.value:{fontSize:14}),color:colors.muted,flexShrink:1}}>
       {displayValue}
      </Text>
      <DisclosureChevron expanded={open} size={17} color={groupIndex!==undefined?colors.muted:undefined}/>
     </MatteAction>
    </View>}
  </SelectionField>
  <FloatingModal visible={Platform.OS!=='ios'&&open} onClose={()=>setOpen(false)}
   placement="anchored" anchorRef={trigger} anchorRect={anchor}
   estimatedHeight={sharedMenuEstimatedHeight(options.length,49)}
   testID={testID?testID+'-options':undefined}>
   <GroupedMenu>{options.map((option,index)=><MatteAction grouped key={option.value}
    kind="selection" surface="floating" feedback="darken" pressMode="tap"
    label={'Choose '+option.label} accessibilityState={{selected:option.value===value}}
    onPress={()=>{onChange(option.value);setOpen(false);}}
    style={sharedMenuRowStyle(index,49)}>
    <Text style={{color:colors.ink,fontWeight:'400',flex:1}}>{option.label}</Text>
    {option.value===value&&<Check size={16} color={colors.accent}/>}
   </MatteAction>)}</GroupedMenu>
  </FloatingModal>
 </View>;
}
const formatFieldDate=(value:string)=>new Date(value+'T12:00:00Z').toLocaleDateString(undefined,{
 month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
/** Same grouped date row for creation and bulk tasks. Single dates commit on
 * selection; multi-date edits commit only on the existing calendar Check. */
export function DateSelectionField({selectedDays,initialDay,multiple,onChange,compact=false,groupIndex,testID='food-details-date'}:{
 selectedDays:string[];initialDay:string;multiple:boolean;onChange:(days:string[])=>void;
 compact?:boolean;groupIndex?:number;testID?:string;
}){
 const [open,setOpen]=useState(false),[draft,setDraft]=useState<string[]>([]);
 const value=selectedDays.length===0?'Select dates':selectedDays.length===1?
  formatFieldDate(selectedDays[0]!):selectedDays.length+' selected';
 return <View>
  <SelectionField label="Date" compact={compact} testID={testID} groupIndex={groupIndex}>
   <MatteAction kind="row" immediate label={'Choose '+(multiple?'dates':'date')+', currently '+value}
    onPress={()=>{setDraft([...selectedDays]);setOpen(true);}}
    style={{minHeight:44,minWidth:148,flexDirection:'row',
     alignItems:'center',justifyContent:'flex-end',gap:8}}>
    <Text numberOfLines={1} style={{...(groupIndex!==undefined?managerMenuRow.value:{fontSize:14}),color:colors.muted}}>{value}</Text>
    <DisclosureChevron expanded={open} size={17} color={groupIndex!==undefined?colors.muted:undefined}/>
   </MatteAction>
  </SelectionField>
  <FloatingModal visible={open} title={multiple?'Choose dates':'Choose date'} onClose={()=>setOpen(false)} maxWidth={400}
   variant={multiple?'calendar':'default'} compactDialog={false} onConfirm={multiple?()=>{onChange(draft);setOpen(false);}:undefined}
   confirmLabel="Confirm dates">
   <DateCalendar key={open?'date-open':'date-closed'} multiple={multiple} selectedDays={multiple?draft:selectedDays}
    initialDay={selectedDays[0]??initialDay}
    onChange={dates=>{if(multiple)setDraft(dates);else if(dates[0]){onChange(dates);setOpen(false);}}}/>
  </FloatingModal>
 </View>;
}
export function DatePickerField({value,onChange,compact=false,groupIndex}:{
 value:string;onChange:(date:string)=>void;compact?:boolean;groupIndex?:number;
}){
 return <DateSelectionField selectedDays={[value]} initialDay={value} multiple={false}
  onChange={dates=>{if(dates[0])onChange(dates[0]);}} compact={compact} groupIndex={groupIndex}/>;
}
