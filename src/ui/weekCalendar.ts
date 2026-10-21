export function moveDate(day:string,offset:number):string{
 const parts=day.split('-').map(Number);
 const y=parts[0]??1970,m=parts[1]??1,d=parts[2]??1;
 const utc=new Date(Date.UTC(y,m-1,d+offset));
 return utc.toISOString().slice(0,10);
}
export function startOfWeek(day:string):string{
 const date=new Date(day+'T12:00:00Z');
 return moveDate(day,-(date.getUTCDay()+6)%7);
}
export function weekDates(day:string):string[]{
 const monday=startOfWeek(day);
 return Array.from({length:7},(_,i)=>moveDate(monday,i));
}
export function moveWeekKeepingWeekday(day:string,weeks:number):string{
 return moveDate(day,weeks*7);
}
export function weekdayIndex(day:string):number{
 return (new Date(day+'T12:00:00Z').getUTCDay()+6)%7;
}
