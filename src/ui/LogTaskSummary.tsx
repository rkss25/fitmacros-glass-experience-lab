import {useState,type ReactNode} from 'react';
import type {LogEntry,Meal} from '../domain/types';
import {applyLoggedPortion,confirmationNutrients,loggedMeasureUnit,snapshotFood} from '../domain/confirmationDraft';
import {entryPortionDraft,entryReferenceAmount,samePortion,type PortionDraft} from '../domain/servingAmount';
import {ConfirmationContent,type ConfirmationItem} from './FoodDetailsContent';
import {useConfirmationPortion,type OverallPortion} from './useConfirmationPortion';

export const logTaskNutrients=confirmationNutrients;
const groups:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
/** Pending edits keyed by stable diary ID. Filtering source meals does not
 * discard pending edits, and removing an entry never mutates its source. */
export function useLogTaskDraft(source:LogEntry[],sourceMeals?:Meal[]){
 const [removed,setRemoved]=useState<string[]>([]);
 const [portions,setPortions]=useState<Record<string,PortionDraft>>({});
 const selected=source.filter(entry=>!removed.includes(entry.id)&&(!sourceMeals||sourceMeals.includes(entry.meal)));
 const ordered=[...selected].sort((a,b)=>groups.indexOf(a.meal)-groups.indexOf(b.meal)||a.createdAt-b.createdAt);
 const items:ConfirmationItem[]=ordered.map(original=>{
  const unit=loggedMeasureUnit(original);
  return {key:original.id,original,food:snapshotFood(original),portion:portions[original.id]??entryPortionDraft(original,unit),
   reference:entryReferenceAmount(original,unit),
   onPortionChange:portion=>setPortions(old=>({...old,[original.id]:portion})),
   onRemove:()=>setRemoved(old=>[...old,original.id])};
 });
 const overall=useConfirmationPortion(items,changes=>setPortions(old=>({...old,...changes})));
 const changes=items.map(item=>applyLoggedPortion(item.original!,item.portion));
 const dirty=overall.dirty||removed.length>0||source.some(entry=>portions[entry.id]&&!samePortion(portions[entry.id]!,entryPortionDraft(entry,loggedMeasureUnit(entry))));
 return {items,overall,entries:changes.filter((entry):entry is LogEntry=>entry!==null),valid:overall.valid&&changes.length>0&&changes.every(Boolean),dirty};
}
export function LogTaskTotal({items,overall,children,feedback,groupByMeal=false}:{
 items:ConfirmationItem[];overall:OverallPortion;children?:ReactNode;feedback?:ReactNode;groupByMeal?:boolean;
}){
 return <ConfirmationContent items={items} overall={overall} children={children} feedback={feedback}
  groupByMeal={groupByMeal} summaryTestID="task-source-total"/>;
}
