import type {LogEntry,NutrientKey} from '../domain/types';
import {moveDate,weekDates} from './weekCalendar';

export type Contributor={id:string;name:string;amount:number;percent:number;count:number};
export type Contributors={top:Contributor[];others:Contributor|null;all:Contributor[];total:number;missing:number};
export function foodContributors(entries:LogEntry[],metric:NutrientKey,limit=10):Contributors{
 const groups=new Map<string,{name:string;amount:number;count:number}>();
 let total=0,missing=0;
 for(const entry of entries){
  const value=entry.nutrients[metric];
  if(value===null||!Number.isFinite(value)){missing++;continue;}
  const id=entry.foodId;
  const prev=groups.get(id);
  groups.set(id,{name:entry.foodName,amount:(prev?.amount??0)+value,count:(prev?.count??0)+1});
  total+=value;
 }
 const all=[...groups].map(([id,group])=>({
  id,name:group.name,amount:group.amount,count:group.count,
  percent:total>0?group.amount/total*100:0
 })).sort((a,b)=>b.amount-a.amount||a.name.localeCompare(b.name));
 const top=all.slice(0,limit),rest=all.slice(limit);
 const otherAmount=rest.reduce((sum,item)=>sum+item.amount,0);
 return {top,others:rest.length?{id:'others',name:'Others',amount:otherAmount,
  percent:total>0?otherAmount/total*100:0,count:rest.reduce((sum,item)=>sum+item.count,0)}:null,
  all,total,missing};
}
export type Period='Weekly'|'Monthly'|'Yearly';
export type Interval={label:string;start:string;end:string};
export function monthEnd(first:string):string{
 const [y,m]=first.split('-').map(Number);
 return new Date(Date.UTC(y??2026,m??1,0)).toISOString().slice(0,10);
}
export function chartIntervals(anchor:string,period:Period):Interval[]{
 if(period==='Weekly')return weekDates(anchor).map((day,i)=>({
  label:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]!,start:day,end:day
 }));
 if(period==='Monthly'){
  const first=anchor.slice(0,7)+'-01',last=monthEnd(first),count=Number(last.slice(8));
  return Array.from({length:count},(_,i)=>{
   const date=moveDate(first,i);
   return {label:String(i+1),start:date,end:date};
  });
 }
 return Array.from({length:12},(_,i)=>{
  const [y,m]=anchor.slice(0,7).split('-').map(Number);
  const first=new Date(Date.UTC(y??2026,(m??1)-12+i,1)).toISOString().slice(0,10);
  return {label:new Date(first+'T12:00:00Z').toLocaleDateString(undefined,{month:'short',timeZone:'UTC'}),
   start:first,end:monthEnd(first)};
 });
}
export function entriesInRange(entries:LogEntry[],start:string,end:string):LogEntry[]{
 return entries.filter(entry=>entry.date>=start&&entry.date<=end);
}
export function macroDistribution(entries:LogEntry[]){
 const keys=['protein','carbohydrates','total_fat'] as const;
 const kcal=keys.map((key,i)=>entries.reduce((total,entry)=>{
  const amount=entry.nutrients[key];return total+(amount??0)*([4,4,9][i]??0);
 },0));
 const total=kcal.reduce((sum,val)=>sum+val,0);
 return {kcal,total,percent:kcal.map(v=>total>0?v/total*100:0),
  incomplete:entries.some(e=>keys.some(k=>e.nutrients[k]===null))};
}

export type MacroStack={label:string;parts:[number,number,number];total:number;known:boolean;partial:boolean};
export function macroStacksForIntervals(entries:LogEntry[],intervals:Interval[]):MacroStack[]{
 return intervals.map(interval=>{
  const subset=entriesInRange(entries,interval.start,interval.end);
  const calculated=macroDistribution(subset);
  const observedDays=new Set(subset.map(entry=>entry.date)).size;
  const denominator=Math.max(1,observedDays);
  const parts=calculated.kcal.map(n=>n/denominator) as [number,number,number];
  return {label:interval.label,parts,total:parts.reduce((sum,n)=>sum+n,0),
   known:subset.some(e=>['protein','carbohydrates','total_fat'].some(k=>
    e.nutrients[k as 'protein'|'carbohydrates'|'total_fat']!==null)),
   partial:calculated.incomplete};
 });
}
