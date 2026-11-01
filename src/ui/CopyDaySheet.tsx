import {useEffect,useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FloatingModal} from './ModalPresentation';
import {DateCalendar} from './DateCalendar';
import {createSubmissionGate} from './submissionGate';
import {colors,fixedModalCardSurface,spacing,radii} from './tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const amountLabel=(food:LogEntry)=>{
 const ml=food.measureUnit==='mL'&&food.gramsPerMl&&food.gramsPerMl>0;
 const value=ml?food.grams/food.gramsPerMl!:food.grams;
 return Math.round(value*10)/10+(ml?' mL':' g');
};

/** Copy ALL source-day entries exactly once per selected date. The preview
 * is read-only, grouped by original meal, and never changes destination meals.
 */
export function CopyDaySheet({visible,sourceDay,entries,onClose,onCopy,onDismissComplete}:{
 visible:boolean;sourceDay:string;entries:LogEntry[];onClose:()=>void;
 onCopy:(days:string[])=>void|Promise<void>;onDismissComplete?:()=>void;
}){
 const [selectedDays,setSelectedDays]=useState<string[]>([]);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const gate=useRef(createSubmissionGate());
 useEffect(()=>{
  if(!visible)return;
  setSelectedDays([]);setError('');setSaving(false);
  gate.current=createSubmissionGate();
 },[visible]);
 const sorted=[...entries].sort((a,b)=>a.createdAt-b.createdAt);
 const count=selectedDays.length*entries.length;
 const dateLabel=new Date(sourceDay+'T12:00:00Z').toLocaleDateString(undefined,{
  weekday:'short',month:'short',day:'numeric',timeZone:'UTC'});
 const confirm=async()=>{
  if(!count||gate.current.locked)return;
  setSaving(true);setError('');
  try{await gate.current.run(()=>onCopy([...selectedDays].sort()));}
  catch{setError('Could not copy this day. Try again.');}
  finally{setSaving(false);}
 };
 return <FloatingModal variant="bottom-task" visible={visible} title="Copy Day" onClose={()=>{
   if(!gate.current.locked)onClose();
  }} onDismissComplete={onDismissComplete}
  onConfirm={confirm} confirmDisabled={!count||saving}
  confirmLabel="Confirm Copy Day" dismissLabel="Close Copy Day"
  testID="logs-copy-day-modal">
  <View style={{width:'100%',maxWidth:480,alignSelf:'center',gap:spacing.md}}>
   <View testID="copy-day-calendar" style={{...fixedModalCardSurface,
    borderRadius:radii.card,padding:spacing.sm}}>
    <DateCalendar multiple initialDay={sourceDay}
     selectedDays={selectedDays}
     onChange={days=>{setError('');setSelectedDays(days);}}/>
   </View>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Foods to Copy</Text>
    <Text style={{fontSize:12.5,color:colors.muted}}>{dateLabel}</Text>
   </View>
   <View testID="copy-day-food-preview" style={{...fixedModalCardSurface,
    borderRadius:radii.card,paddingHorizontal:spacing.md,paddingVertical:spacing.sm}}>
    {meals.map(meal=>{
     const foods=sorted.filter(entry=>entry.meal===meal);
     if(!foods.length)return null;
     return <View key={meal} style={{paddingVertical:7,gap:6}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
       <Text style={{fontSize:14.5,fontWeight:'600',color:colors.ink}}>{meal}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>
        {foods.length} {foods.length===1?'food':'foods'}
       </Text>
      </View>
      {foods.map(food=><View key={food.id} style={{flexDirection:'row',gap:12,
       alignItems:'center',minHeight:26}}>
       <Text numberOfLines={1} style={{flex:1,fontSize:13.5,color:colors.ink}}>
        {food.foodName}
       </Text>
       <Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>
        {amountLabel(food)} · {food.nutrients.calories===null?'—':
         Math.round(food.nutrients.calories)} kcal
       </Text>
      </View>)}
     </View>;
    })}
    {!sorted.length&&<Text style={{paddingVertical:20,fontSize:14,color:colors.muted,
     textAlign:'center'}}>No foods logged for this day.</Text>}
   </View>
   <Text testID="copy-day-selection-summary" accessibilityRole={error?'alert':undefined}
    style={{fontSize:12.5,color:error?colors.danger:colors.muted,
     marginBottom:spacing.md}}>
    {error||(!entries.length?'Nothing to copy':
     !selectedDays.length?'Select one or more destination dates':
     entries.length+' '+(entries.length===1?'food':'foods')+' × '+
     selectedDays.length+' '+(selectedDays.length===1?'day':'days')+
     ' · '+count+' new '+(count===1?'entry':'entries'))}
   </Text>
  </View>
 </FloatingModal>;
}
