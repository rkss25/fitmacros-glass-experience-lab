import type {LogEntry,Meal} from './types';
import {isActualLoggedEntry} from './logFoodDiscovery';

/** Bulk actions are always selected from the active diary day and meal. */
export function mealEntryIds(entries:LogEntry[],day:string,meal:Meal):string[]{
 return entries.filter(entry=>entry.date===day&&entry.meal===meal).map(entry=>entry.id);
}
function isISODate(day:string):boolean{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
 const date=new Date(day+'T12:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===day;
}
const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
/** Copy destination Cartesian product in a stable order, including a deliberately
 * selected original date and meal. Every destination gets fresh IDs and snapshots. */
export function copyMealEntriesCartesian(foods:LogEntry[],destinationDays:string[],
 destinationMeals:Meal[],sourceDay:string,salt:string,timestamp:number):LogEntry[]{
 const dates=[...new Set(destinationDays)].filter(isISODate);
 const meals=[...new Set(destinationMeals)].filter(meal=>MEALS.includes(meal));
 const source=foods.filter(food=>food.date===sourceDay);
 let ordinal=0;
 return dates.flatMap(date=>meals.flatMap(meal=>source.map(food=>{
  const n=ordinal++;
  return {...food,id:'log-copy-'+salt+'-'+n,date,meal,
   nutrients:{...food.nutrients},createdAt:timestamp+n};
 })));
}
/** Backward-compatible one-meal convenience API. */
export function copyMealEntries(foods:LogEntry[],destinationDays:string[],sourceDay:string,salt:string,
 timestamp:number):LogEntry[]{
 const meal=foods.find(entry=>entry.date===sourceDay)?.meal;
 return meal?copyMealEntriesCartesian(foods,destinationDays,[meal],sourceDay,salt,timestamp):[];
}
export type CopyStamp={salt:string;timestamp:number};
export function newCopyStamp():CopyStamp{
 const timestamp=Date.now();
 return {salt:timestamp.toString(36)+'-'+Math.random().toString(36).slice(2),timestamp};
}
export function copyMealEntriesForDestinations(foods:LogEntry[],destinationDays:string[],
 destinationMeals:Meal[],sourceDay:string,stamp=newCopyStamp()):LogEntry[]{
 return copyMealEntriesCartesian(foods,destinationDays,destinationMeals,sourceDay,stamp.salt,stamp.timestamp);
}
/** Clock and unique IDs live outside a render function; invoked only by Copy. */
export function copyMealEntriesForDays(foods:LogEntry[],destinationDays:string[],sourceDay:string):LogEntry[]{
 const now=Date.now();
 return copyMealEntries(foods,destinationDays,sourceDay,
  now.toString(36)+'-'+Math.random().toString(36).slice(2),now);
}
/** Copy an entire source day without moving any entry between meal categories.
 * Each destination receives each source entry once, in source order. This is
 * deliberately NOT the Copy Meal Cartesian-product helper.
 */
export function copyDayEntries(foods:LogEntry[],destinationDays:string[],sourceDay:string,
 salt:string,timestamp:number):LogEntry[]{
 const days=[...new Set(destinationDays)].filter(isISODate).sort();
 const source=foods.filter(entry=>entry.date===sourceDay);
 let ordinal=0;
 return days.flatMap(day=>source.map(entry=>{
  const id='log-day-copy-'+salt+'-'+ordinal;
  const createdAt=timestamp+ordinal++;
  return {...entry,id,date:day,meal:entry.meal,nutrients:{...entry.nutrients},createdAt};
 }));
}
export function copyDayEntriesForDates(foods:LogEntry[],destinationDays:string[],sourceDay:string,stamp=newCopyStamp()):LogEntry[]{
 return copyDayEntries(foods,destinationDays,sourceDay,stamp.salt,stamp.timestamp);
}

/** Move original logged snapshots, retaining stable IDs and all reported/null nutrients. */
export function moveMealEntries(entries:LogEntry[],destinationDay:string,destinationMeal:Meal):LogEntry[]{
 if(!isISODate(destinationDay)||!MEALS.includes(destinationMeal))return [];
 return entries.map(entry=>({...entry,date:destinationDay,meal:destinationMeal,
  nutrients:{...entry.nutrients}}));
}

/** Last 30 local calendar dates, including today. No catalog lookups. */
export type PastMealDay={day:string;entries:LogEntry[];section:string};
export function pastMealDays(entries:readonly LogEntry[],meal:Meal,today:string):PastMealDay[]{
 if(!isISODate(today))return [];
 const previous=(days:number)=>new Date(Date.parse(today+'T12:00:00Z')-days*86400000).toISOString().slice(0,10);
 const earliest=previous(29),recent=previous(6);
 const byDay=new Map<string,LogEntry[]>();
 for(const entry of entries){
  if(entry.meal!==meal||!isActualLoggedEntry(entry)||!isISODate(entry.date)||entry.date<earliest||entry.date>today)continue;
  const list=byDay.get(entry.date)??[];
  list.push(entry);byDay.set(entry.date,list);
 }
 return [...byDay].sort(([a],[b])=>b.localeCompare(a)).map(([day,list])=>({
  day,entries:list.sort((a,b)=>a.createdAt-b.createdAt),
  section:day>=recent?'recent':day.slice(0,7)
 }));
}
