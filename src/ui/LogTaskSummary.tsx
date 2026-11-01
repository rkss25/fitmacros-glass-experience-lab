import {useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronDown,ChevronUp} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {nutrientKeys} from '../domain/types';
import {sumNutrient} from '../domain/logic';
import {NutrientStrip} from './NutrientIcons';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';
import {displayNumber} from './metricMath';

const groups:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
export function logTaskNutrients(entries:LogEntry[]):Nutrients{
 const totals={} as Nutrients;
 for(const key of nutrientKeys){
  const value=sumNutrient(entries,key);
  totals[key]=entries.length>0&&value.missing===entries.length?null:value.value;
 }
 return totals;
}
/** Inline Total expansion never changes the modal into a second presentation.
 * Both modes show the same nutrient strip and exact selected source snapshots.
 */
export function LogTaskTotal({entries,subtitle}:{entries:LogEntry[];subtitle?:string}){
 const [expanded,setExpanded]=useState(false);
 return <View testID="task-source-total" style={{width:'100%',paddingVertical:8,
  paddingHorizontal:9,gap:9}}>
  <View style={{minHeight:40,flexDirection:'row',alignItems:'center',
   justifyContent:'space-between',gap:8}}>
   <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
   <MatteAction label={expanded?'Collapse Total':'Expand Total'} kind="row" immediate
    accessibilityState={{expanded}} onPress={()=>setExpanded(v=>!v)}
    style={{minHeight:40,paddingHorizontal:8,justifyContent:'center',
     flexDirection:'row',alignItems:'center',gap:5}}>
    <Text style={{fontSize:14,color:colors.accent}}>{expanded?'Hide Foods':'Show Foods'}</Text>
    {expanded?<ChevronUp size={17} color={colors.accent}/>:
     <ChevronDown size={17} color={colors.accent}/>}
   </MatteAction>
  </View>
  <NutrientStrip nutrients={logTaskNutrients(entries)}/>
  {subtitle?<Text numberOfLines={2} style={{fontSize:12,color:colors.muted}}>
   {subtitle}</Text>:null}
  {expanded?<LogTaskSourceDetails entries={entries}/>:null}
 </View>;
}
/** Read-only logged-food detail rows; rendered inside the same scrolling task. */
export function LogTaskSourceDetails({entries}:{entries:LogEntry[]}){
 const ordered=[...entries].sort((a,b)=>a.createdAt-b.createdAt);
 return <View testID="task-log-details" style={{gap:spacing.md,paddingTop:spacing.sm}}>
  {groups.map(meal=>{
   const list=ordered.filter(entry=>entry.meal===meal);
   if(!list.length)return null;
   return <View key={meal} style={{gap:9}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>
     {meal} · {list.length} {list.length===1?'entry':'entries'}
    </Text>
    {list.map(entry=><View key={entry.id} style={{
     paddingVertical:10,paddingHorizontal:10,borderBottomWidth:1,
     borderBottomColor:colors.line,gap:7}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',gap:10}}>
      <Text numberOfLines={2} style={{color:colors.ink,fontSize:14.5,
       fontWeight:'500',flex:1}}>{entry.foodName}</Text>
      <Text style={{color:colors.muted,fontSize:12}}>
       {displayNumber(entry.measureUnit==='mL'&&entry.gramsPerMl?
        entry.grams/entry.gramsPerMl:entry.grams)} {entry.measureUnit==='mL'?'mL':'g'}
      </Text>
     </View>
     <NutrientStrip nutrients={entry.nutrients}/>
    </View>)}
   </View>;
  })}
  {!ordered.length&&<Text style={{color:colors.muted}}>No logged foods.</Text>}
 </View>;
}
