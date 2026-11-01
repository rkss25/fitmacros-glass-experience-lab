import {useRef,useState} from 'react';
import {Text,View} from 'react-native';
import type {LogEntry,Meal} from '../domain/types';
import {FloatingModal} from './ModalPresentation';
import {DateCalendar} from './DateCalendar';
import {LogTaskTotal,LogTaskSourceDetails} from './LogTaskSummary';
import {createSubmissionGate} from './submissionGate';
import {colors,spacing} from './tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
/** Exact Copy Day snapshots, one shared native date selector, no internal
 * scrolling in the task. All source food details are available in the same
 * FloatingModal's alternate details presentation (not nested native Modals).
 */
export function CopyDaySheet({visible,sourceDay,entries,onClose,onCopy,onDismissComplete}:{
 visible:boolean;sourceDay:string;entries:LogEntry[];onClose:()=>void;
 onCopy:(days:string[])=>void|Promise<void>;onDismissComplete?:()=>void;
}){
 const [selectedDays,setSelectedDays]=useState<string[]>([]);
 const [showDetails,setShowDetails]=useState(false);
 const [error,setError]=useState('');
 const [saving,setSaving]=useState(false);
 const gate=useRef(createSubmissionGate());
 const count=selectedDays.length*entries.length;
 const confirm=async()=>{
  if(!count||gate.current.locked)return;
  setSaving(true);setError('');
  try{await gate.current.run(()=>onCopy([...selectedDays].sort()));}
  catch{setError('Could not copy this day. Try again.');}
  finally{setSaving(false);}
 };
 const close=()=>{
  if(showDetails){setShowDetails(false);return;}
  if(!gate.current.locked)onClose();
 };
 const groups=meals.map(meal=>{
  const amount=entries.filter(entry=>entry.meal===meal).length;
  return amount?meal+' '+amount:null;
 }).filter(Boolean).join(' · ');
 return <FloatingModal variant={showDetails?'default':'bottom-task'}
  visible={visible} title={showDetails?'Logged Foods':'Copy Day'}
  onClose={close} onDismissComplete={onDismissComplete}
  scrollContent={showDetails} onConfirm={showDetails?undefined:confirm}
  confirmDisabled={!count||saving}
  confirmLabel="Confirm Copy Day" dismissLabel="Cancel"
  testID="logs-copy-day-modal">
  {showDetails?<LogTaskSourceDetails entries={entries}
   onBack={()=>setShowDetails(false)}/>:
  <View testID="copy-day-task-content" style={{width:'100%',gap:spacing.sm}}>
   <DateCalendar multiple initialDay={sourceDay} selectedDays={selectedDays}
    onChange={days=>{setError('');setSelectedDays(days);}}/>
   <View testID="copy-day-food-preview" style={{height:104,justifyContent:'center'}}>
    <LogTaskTotal entries={entries} onDetails={()=>setShowDetails(true)}
     subtitle={groups}/>
    {error?<Text accessibilityRole="alert"
     style={{color:colors.danger,fontSize:12}}>{error}</Text>:null}
   </View>
  </View>}
 </FloatingModal>;
}
