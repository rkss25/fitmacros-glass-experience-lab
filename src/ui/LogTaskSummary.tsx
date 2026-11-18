import {useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronDown,ChevronUp} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {nutrientKeys} from '../domain/types';
import {sumNutrient} from '../domain/logic';
import {NutrientStrip} from './NutrientIcons';
import {MatteAction} from './MatteAction';
import {colors,spacing,radii} from './tokens';
import {FoodEntryContent} from './FoodEntryContent';

const groups:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
export function logTaskNutrients(entries:LogEntry[]):Nutrients{
 const totals={} as Nutrients;
 for(const key of nutrientKeys){
  const value=sumNutrient(entries,key);
  totals[key]=entries.length>0&&value.missing===entries.length?null:value.value;
 }
 return totals;
}
/** Total uses the same neutral outline field as Destination. Its contents
 * expand inside the existing FixedModal scroll area, never a second modal.
 */
export function LogTaskTotal({entries,subtitle,onExpand}:{entries:LogEntry[];subtitle?:string;onExpand?:()=>void}){
 const [expanded,setExpanded]=useState(false);
 const toggle=()=>{if(!expanded)onExpand?.();setExpanded(value=>!value);};
 return <View testID="task-source-total" style={{width:'100%',borderWidth:1,
  borderColor:colors.line,borderRadius:radii.field,backgroundColor:'transparent',
  paddingVertical:8,paddingHorizontal:spacing.md,gap:10}}>
  <View style={{minHeight:40,flexDirection:'row',alignItems:'center',
   justifyContent:'space-between',gap:8}}>
   <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>Total</Text>
   <MatteAction label={expanded?'Collapse Total':'Expand Total'} kind="text" immediate
    accessibilityState={{expanded}} onPress={toggle}
    style={{minHeight:40,paddingHorizontal:4,justifyContent:'center',
     flexDirection:'row',alignItems:'center',gap:5}}>
    <Text style={{fontSize:13.5,color:colors.muted}}>{expanded?'Hide Foods':'Show Foods'}</Text>
    {expanded?<ChevronUp size={15} color={colors.muted}/>:
     <ChevronDown size={15} color={colors.muted}/>}
   </MatteAction>
  </View>
  <NutrientStrip nutrients={logTaskNutrients(entries)}/>
  {subtitle?<Text numberOfLines={2} style={{fontSize:12,color:colors.muted}}>
   {subtitle}</Text>:null}
  {expanded?<LogTaskSourceDetails entries={entries}/>:null}
 </View>;
}
/** Task source detail reuses the exact Logs food-row content owner. */
export function LogTaskSourceDetails({entries}:{entries:LogEntry[]}){
 const ordered=[...entries].sort((a,b)=>a.createdAt-b.createdAt);
 return <View testID="task-log-details" style={{gap:spacing.sm,paddingTop:spacing.sm}}>
  {groups.map(meal=>{
   const list=ordered.filter(entry=>entry.meal===meal);
   if(!list.length)return null;
   return <View key={meal} style={{gap:7}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:8,marginTop:7}}>
     <View style={{height:1,flex:1,backgroundColor:colors.line}}/>
     <Text style={{fontSize:12,fontWeight:'500',color:colors.muted}}>{meal}</Text>
     <View style={{height:1,flex:1,backgroundColor:colors.line}}/>
    </View>
    {list.map(entry=><View key={entry.id} style={{paddingVertical:8}}>
     <FoodEntryContent name={entry.foodName} grams={entry.grams}
      measureUnit={entry.measureUnit} gramsPerMl={entry.gramsPerMl}
      nutrients={entry.nutrients}/>
    </View>)}
   </View>;
  })}
  {!ordered.length&&<Text style={{color:colors.muted}}>No logged foods.</Text>}
 </View>;
}
