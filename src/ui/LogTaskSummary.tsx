import {useState,type ReactNode} from 'react';
import {Text,View} from 'react-native';
import {ChevronDown,ChevronUp} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {nutrientKeys} from '../domain/types';
import {sumNutrient} from '../domain/logic';
import {NutrientStrip} from './NutrientIcons';
import {MatteAction} from './MatteAction';
import {colors,spacing,fixedModalCardFill,sectionStackGap} from './tokens';
import {FoodNutrientSections,Ingredients} from './FoodDetailsContent';
import {ListGroup,ListValueRow,managerListRowStyle,ManagerSectionHeading} from './SharedList';
import {entryPortionDraft,entryMeasureUnit,entryReferenceAmount,measuredToGrams} from '../domain/servingAmount';
import {scaleComposition} from '../domain/personalLibrary';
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
/** The same grouped confirmation anatomy as FoodDetailsContent. Copy/move
 * deliberately reviews saved snapshots, not editable catalog quantities. */
export function LogTaskTotal({entries,subtitle,onExpand,children,feedback}:{entries:LogEntry[];subtitle?:string;onExpand?:()=>void;children?:ReactNode;feedback?:ReactNode}){
 const [expanded,setExpanded]=useState(false);
 const toggle=()=>{if(!expanded)onExpand?.();setExpanded(value=>!value);};
 const single=entries.length===1?entries[0]:undefined;
 const unit=single&&entryMeasureUnit(single)==='mL'&&Number.isFinite(measuredToGrams(1,'mL',single.gramsPerMl))?'mL':'g';
 const portion=single?entryPortionDraft(single,unit):null;
 const referenceMass=single?measuredToGrams(entryReferenceAmount(single,unit),unit,single.gramsPerMl):0;
 const composition=single?.composition&&Number.isFinite(referenceMass)&&referenceMass>0?
  scaleComposition(single.composition,single.grams/referenceMass):[];
 return <View testID="task-source-total" style={{width:'100%',gap:sectionStackGap}}>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
   <View style={managerListRowStyle(0)}>
    {single?<View style={{flex:1,minWidth:0}}><FoodEntryContent name={single.foodName} grams={single.grams}
     measureUnit={unit} gramsPerMl={single.gramsPerMl} nutrients={single.nutrients}/></View>:
    <View style={{flex:1,minWidth:0,gap:spacing.xs}}>
     <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>Total · {entries.length} foods</Text>
     <NutrientStrip nutrients={logTaskNutrients(entries)}/>
    </View>}
   </View>
   {!single&&<MatteAction grouped label={expanded?'Collapse Total':'Expand Total'} kind="row" feedback="darken" immediate
    accessibilityState={{expanded}} onPress={toggle} style={{...managerListRowStyle(1),justifyContent:'space-between'}}>
    <Text style={{fontSize:14.5,color:colors.muted}}>{expanded?'Hide Foods':'Show Foods'}</Text>
    {expanded?<ChevronUp size={17} color={colors.muted}/>:<ChevronDown size={17} color={colors.muted}/>}
   </MatteAction>}
   {subtitle?<Text style={{fontSize:13,color:colors.muted,paddingHorizontal:spacing.md,paddingBottom:spacing.sm}}>{subtitle}</Text>:null}
  </ListGroup>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
   {children}
   {single&&portion&&<>
    <ListValueRow manager index={2} label={unit==='mL'?'Weight (ml)':'Weight (g)'} value={portion.weight}/>
    <ListValueRow manager index={3} label="Serving" value={portion.serving}/>
   </>}
  </ListGroup>
  {feedback}
  <Ingredients items={composition}/>
  {expanded&&!single?<LogTaskSourceDetails entries={entries}/>:null}
  <FoodNutrientSections nutrients={single?single.nutrients:logTaskNutrients(entries)}/>
 </View>;
}
/** Task source detail reuses the exact Logs food-row content owner. */
export function LogTaskSourceDetails({entries}:{entries:LogEntry[]}){
 const ordered=[...entries].sort((a,b)=>a.createdAt-b.createdAt);
 return <View testID="task-log-details" style={{gap:spacing.sm,paddingTop:spacing.sm}}>
  {groups.map(meal=>{
   const list=ordered.filter(entry=>entry.meal===meal);
   if(!list.length)return null;
   return <View key={meal}>
    <ManagerSectionHeading label={meal}/>
    <ListGroup style={{backgroundColor:fixedModalCardFill}}>
     {list.map((entry,index)=><View key={entry.id} style={managerListRowStyle(index)}>
      <View style={{flex:1,minWidth:0}}><FoodEntryContent name={entry.foodName} grams={entry.grams}
       measureUnit={entry.measureUnit} gramsPerMl={entry.gramsPerMl} nutrients={entry.nutrients}/></View>
     </View>)}
    </ListGroup>
   </View>;
  })}
  {!ordered.length&&<Text style={{color:colors.muted}}>No logged foods.</Text>}
 </View>;
}
