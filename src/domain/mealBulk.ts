import type {LogEntry,Meal} from './types';

/** All bulk actions are strictly scoped to the active diary date and meal. */
export function mealEntryIds(entries:LogEntry[],day:string,meal:Meal):string[]{
 return entries.filter(entry=>entry.date===day&&entry.meal===meal).map(entry=>entry.id);
}
function isISODate(day:string):boolean{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
 const date=new Date(day+'T12:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===day;
}
/** Copy the complete immutable nutrient snapshot; never recalculate from a newer catalog. */
export function copyMealEntries(foods:LogEntry[],destinationDays:string[],sourceDay:string,salt:string,
 timestamp:number):LogEntry[]{
 const dates=[...new Set(destinationDays)].filter(date=>isISODate(date)&&date!==sourceDay);
 const uniqueFoods=foods.filter(food=>food.date===sourceDay);
 return dates.flatMap((date,dayIndex)=>uniqueFoods.map((food,index)=>({
  ...food,id:'log-copy-'+salt+'-'+dayIndex+'-'+index,date,
  nutrients:{...food.nutrients},createdAt:timestamp+dayIndex*uniqueFoods.length+index
 })));
}

/** Clock and unique IDs live outside a render function; invoked only by the Copy event. */
export function copyMealEntriesForDays(foods:LogEntry[],destinationDays:string[],sourceDay:string):LogEntry[]{
 const now=Date.now();
 return copyMealEntries(foods,destinationDays,sourceDay,
  now.toString(36)+'-'+Math.random().toString(36).slice(2),now);
}

/** Move original logged snapshots, retaining stable IDs and every reported/null nutrient. */
export function moveMealEntries(entries:LogEntry[],destinationDay:string,destinationMeal:Meal):LogEntry[]{
 if(!isISODate(destinationDay))return [];
 return entries.map(entry=>({...entry,date:destinationDay,meal:destinationMeal,
  nutrients:{...entry.nutrients}}));
}
