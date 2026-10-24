/** Shared UTC-only monthly calendar arithmetic; independent of presentation. */
export const calendarWeekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] as const;
const iso=(date:Date)=>date.toISOString().slice(0,10);
export function monthCells(month:string):string[]{
 const first=new Date(month+'-01T12:00:00Z');
 const firstWeekday=(first.getUTCDay()+6)%7;
 const start=Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),1-firstWeekday,12);
 const daysInMonth=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
 const cells=Math.ceil((firstWeekday+daysInMonth)/7)*7;
 return Array.from({length:cells},(_,i)=>iso(new Date(start+i*86400000)));
}
export function shiftMonth(month:string,delta:number):string{
 const day=new Date(month+'-01T12:00:00Z');
 return iso(new Date(Date.UTC(day.getUTCFullYear(),day.getUTCMonth()+delta,1,12))).slice(0,7);
}
