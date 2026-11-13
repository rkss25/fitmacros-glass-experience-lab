/** Shared UTC-only monthly calendar arithmetic; independent of presentation. */
/** Canonical date-only calendar browsing bounds, shared by fallback and
 * the native SwiftUI wheel. DOB uses its own age-constrained domain. */
export const CALENDAR_MIN_DAY='1900-01-01';
export const CALENDAR_MAX_DAY='2100-12-31';
export function calendarBounds(minDay?:string,maxDay?:string){
 const requestedLow=minDay&&minDay>CALENDAR_MIN_DAY?minDay:CALENDAR_MIN_DAY;
 const earliest=requestedLow>CALENDAR_MAX_DAY?CALENDAR_MAX_DAY:requestedLow;
 const requestedHigh=maxDay&&maxDay<CALENDAR_MAX_DAY?maxDay:CALENDAR_MAX_DAY;
 const latest=requestedHigh<CALENDAR_MIN_DAY?CALENDAR_MIN_DAY:requestedHigh;
 // Invalid ranges are a caller error; recover to one deterministic day
 // rather than producing an unselectable month wheel.
 const low=earliest<=latest?earliest:latest;
 return {minDay:low,maxDay:latest,minMonth:low.slice(0,7),maxMonth:latest.slice(0,7)};
}
/** Strict calendar-day validation, so a syntactically valid 31 February
 * can never be accepted as a DOB or a calendar selection. */
export function isRealCalendarDay(value:string):boolean{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const parsed=new Date(value+'T12:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
}
export function clampCalendarMonth(candidate:string,minMonth:string,maxMonth:string):string{
 return candidate<minMonth?minMonth:candidate>maxMonth?maxMonth:candidate;
}

/** Safe wheel index used by month/year selectors, including their final item. */
export function wheelIndexAt(offset:number,rowHeight:number,length:number):number{
 if(!Number.isFinite(offset)||!Number.isFinite(rowHeight)||rowHeight<=0||length<=0)return 0;
 return Math.max(0,Math.min(length-1,Math.round(Math.max(0,offset)/rowHeight)));
}
export const calendarWeekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] as const;
const iso=(date:Date)=>date.toISOString().slice(0,10);
export function monthCells(month:string):string[]{
 const first=new Date(month+'-01T12:00:00Z');
 const firstWeekday=(first.getUTCDay()+6)%7;
 const start=Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),1-firstWeekday,12);
 // Always render six complete Mon–Sun rows (42 real dates).
 // A shorter month extends into adjacent months without moving content below the calendar.
 return Array.from({length:42},(_,i)=>iso(new Date(start+i*86400000)));
}
export function shiftMonth(month:string,delta:number):string{
 const day=new Date(month+'-01T12:00:00Z');
 return iso(new Date(Date.UTC(day.getUTCFullYear(),day.getUTCMonth()+delta,1,12))).slice(0,7);
}
