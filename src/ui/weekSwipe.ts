import {moveWeekKeepingWeekday} from './weekCalendar';

export function swipeWeekDecision(selected:string,dx:number,vx:number,viewport:number){
 const moved=Math.abs(dx)>=Math.max(28,viewport*.2);
 const flicked=Math.abs(dx)>12&&Math.abs(vx)>=.5;
 const delta=(moved||flicked)?(dx<0?1:-1):0;
 return {delta,selected:delta?moveWeekKeepingWeekday(selected,delta):selected};
}
