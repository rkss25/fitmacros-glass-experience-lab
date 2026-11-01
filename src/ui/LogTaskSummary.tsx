import {Text,View} from 'react-native';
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
/** The SAME NutrientStrip used by Logs' meal Total rows. No new macro palette
 * or rounding conventions; source snapshots are read-only.
 */
export function LogTaskTotal({entries,onDetails,subtitle}:{
 entries:LogEntry[];onDetails:()=>void;subtitle?:string;
}){
 return <View testID="task-source-total" style={{height:99,paddingVertical:8,
  paddingHorizontal:9,gap:9,justifyContent:'center'}}>
  <View style={{height:26,flexDirection:'row',alignItems:'center',
   justifyContent:'space-between',gap:8}}>
   <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Total</Text>
   <MatteAction label="View Details" kind="row" immediate onPress={onDetails}
    style={{minHeight:40,paddingHorizontal:8,justifyContent:'center'}}>
    <Text style={{fontSize:14,color:colors.accent}}>View Details</Text>
   </MatteAction>
  </View>
  <NutrientStrip nutrients={logTaskNutrients(entries)}/>
  {subtitle?<Text numberOfLines={1} style={{fontSize:11,color:colors.muted}}>{subtitle}</Text>:null}
 </View>;
}
/** Full source-day/meal food list, using the Logs' existing NutrientStrip.
 * This is only displayed in the separate, scrollable floating details mode;
 * the calendar task panel itself never scrolls.
 */
export function LogTaskSourceDetails({entries,onBack}:{
 entries:LogEntry[];onBack:()=>void;
}){
 const ordered=[...entries].sort((a,b)=>a.createdAt-b.createdAt);
 return <View testID="task-log-details" style={{gap:spacing.md}}>
  <MatteAction label="Back to date selection" kind="row" immediate onPress={onBack}
   style={{height:44,alignSelf:'flex-start',paddingHorizontal:8,justifyContent:'center'}}>
   <Text style={{color:colors.accent,fontSize:15,fontWeight:'600'}}>Back to Calendar</Text>
  </MatteAction>
  <LogTaskTotal entries={entries} onDetails={onBack}/>
  {groups.map(meal=>{
   const list=ordered.filter(entry=>entry.meal===meal);
   if(!list.length)return null;
   return <View key={meal} style={{gap:9}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>
     {meal} · {list.length} {list.length===1?'entry':'entries'}
    </Text>
    {list.map(entry=><View key={entry.id} style={{
     paddingVertical:10,paddingHorizontal:10,borderBottomWidth:1,
     borderBottomColor:colors.line,gap:7}}>
     <View style={{flexDirection:'row',justifyContent:'space-between',gap:10}}>
      <Text numberOfLines={2} style={{color:colors.ink,fontSize:14.5,
       fontWeight:'500',flex:1}}>{entry.foodName}</Text>
      <Text style={{color:colors.muted,fontSize:12}}>
       {displayNumber(entry.grams)} g
      </Text>
     </View>
     <NutrientStrip nutrients={entry.nutrients}/>
    </View>)}
   </View>;
  })}
  {!ordered.length&&<Text style={{color:colors.muted}}>No logged foods.</Text>}
 </View>;
}
