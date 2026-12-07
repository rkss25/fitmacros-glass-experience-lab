import React from 'react';
import {Text,View} from 'react-native';
import {ChevronRight} from 'lucide-react-native';
import type {LogEntry,Meal} from '../domain/types';
import {pastMealDays,type PastMealDay} from '../domain/mealBulk';
import {dateKey} from '../domain/logic';
import {FixedModal} from './ModalPresentation';
import {ListContentRow,ListEmptyRow,ListGroup,ListSection} from './SharedList';
import {NutrientStrip} from './NutrientIcons';
import {logTaskNutrients} from './LogTaskSummary';
import {pastMealTitle} from './mealActionModel';
import {formatLogDate} from './periodNavigation';
import {colors,spacing} from './tokens';

export function PastMealSheet({meal,entries,visible,onClose,onDismissComplete,onSelect,selectionPresented=false,confirmation}:{
 meal:Meal;entries:LogEntry[];visible:boolean;onClose:()=>void;onDismissComplete:()=>void;
 onSelect:(day:PastMealDay)=>void;
 selectionPresented?:boolean;confirmation?:React.ReactNode;
}){
 const days=pastMealDays(entries,meal,dateKey());
 const sections=[...new Set(days.map(day=>day.section))];
 return <FixedModal visible={visible} title={pastMealTitle(meal)} dismissLabel="Close"
  onClose={onClose} onDismissComplete={onDismissComplete} dismissDisabled={selectionPresented}
  floatingOverlay={confirmation} testID="past-meal-sheet">
  <View pointerEvents={selectionPresented?'none':'auto'} style={{gap:spacing.md}}>
   {!days.length&&<ListGroup><ListEmptyRow message={'No '+meal.toLowerCase()+' entries logged in the last 30 days.'}/></ListGroup>}
   {sections.map(section=><ListSection key={section} title={section==='recent'?'Last 7 days':
    new Date(section+'-01T12:00:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}>
    {days.filter(day=>day.section===section).map((day,index)=>{
     const count=day.entries.length;
     const label=formatLogDate(day.day);
     const preview=day.entries[0]!.foodName+(count>1?' and '+(count-1)+' more':'');
     return <ListContentRow key={day.day} index={index} label={label+', '+count+' '+(count===1?'entry':'entries')+', '+preview}
      onPress={()=>onSelect(day)} testID={'past-meal-'+day.day}>
      <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
       <View style={{flex:1,minWidth:0,gap:spacing.xs}}>
        <Text style={{color:colors.ink,fontSize:15,fontWeight:'600'}}>{label}</Text>
        <Text style={{color:colors.muted,fontSize:13}}>{count} {count===1?'entry':'entries'} · {preview}</Text>
        <NutrientStrip nutrients={logTaskNutrients(day.entries)}/>
       </View>
       <ChevronRight size={19} color={colors.ink}/>
      </View>
     </ListContentRow>;
    })}
   </ListSection>)}
  </View>
 </FixedModal>;
}
