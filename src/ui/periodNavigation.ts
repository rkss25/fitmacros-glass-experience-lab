import type {Period} from './widgetMath';
import {monthEnd} from './widgetMath';
import {startOfWeek} from './weekCalendar';
import {shiftDate} from './metricMath';

/** Consistent US-English label; use the logged entry's ISO date, not the visible diary state. */
export function formatLogDate(iso:string):string{
 return new Date(iso+'T12:00:00Z').toLocaleDateString('en-US',{
  month:'short',day:'numeric',year:'numeric',timeZone:'UTC'
 });
}
/** Stable metric-selection date across iOS, Android and browsers. ISO input is
 * interpreted in UTC so the selected calendar day cannot shift by timezone.
 * This matches the existing en-US period-navigation date convention. */
export function formatSelectedMetricDate(iso:string,yearOnly=false):string{
 const day=new Date(iso+'T12:00:00Z');
 return yearOnly?day.toLocaleDateString('en-US',{
  month:'long',year:'numeric',timeZone:'UTC'
 }):day.toLocaleDateString('en-US',{
  weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'
 });
}
const short=(iso:string)=>new Date(iso+'T12:00:00Z').toLocaleDateString('en-US',{
 month:'short',day:'numeric',timeZone:'UTC'
});
export function shiftPeriodAnchor(iso:string,period:Period,delta:number):string{
 if(period==='Weekly')return shiftDate(iso,delta*7);
 const [year,month,day]=iso.split('-').map(Number);
 const first=new Date(Date.UTC(year!,month!-1+(period==='Monthly'?delta:delta*12),1));
 const firstISO=first.toISOString().slice(0,10);
 const days=Number(monthEnd(firstISO).slice(8));
 return firstISO.slice(0,8)+String(Math.min(day!,days)).padStart(2,'0');
}
export function periodRangeLabel(anchor:string,period:Period):string{
 if(period==='Weekly'){
  const start=startOfWeek(anchor),end=shiftDate(start,6);
  return short(start).replace(/, \d{4}$/,'')+' – '+short(end).replace(/, \d{4}$/,'');
 }
 if(period==='Monthly')return new Date(anchor+'T12:00:00Z').toLocaleDateString('en-US',{
  month:'long',year:'numeric',timeZone:'UTC'
 });
 const start=shiftPeriodAnchor(anchor,'Monthly',-11);
 return new Date(start.slice(0,7)+'-01T12:00:00Z').toLocaleDateString('en-US',{
  month:'short',year:'numeric',timeZone:'UTC'
 })+' – '+new Date(anchor.slice(0,7)+'-01T12:00:00Z').toLocaleDateString('en-US',{
  month:'short',year:'numeric',timeZone:'UTC'
 });
}
