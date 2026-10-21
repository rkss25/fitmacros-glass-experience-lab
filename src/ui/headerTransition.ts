// One scroll geometry for the compact header. The calendar stays in normal scroll
// flow: it is never faded or removed to fake its disappearance under the header.
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function calendarHiddenBelowFade(scrollY:number,calendarTop:number,
 calendarHeight:number,fadeBottom:number){
 return scrollY>=calendarTop+calendarHeight-fadeBottom*.48;
}
export function calendarDateProgress(scrollY:number,calendarTop:number,
 calendarHeight:number,fadeBottom:number){
 const coveredAt=calendarTop+calendarHeight-fadeBottom*.48;
 return clamp((scrollY-coveredAt)/20);
}
export function headerTransition(scrollY:number,calendarTop=78,
 calendarHeight=72,fadeBottom=65){
 const y=Math.max(0,scrollY);
 const title=clamp((y-10)/100);
 const dateOpacity=calendarDateProgress(y,calendarTop,calendarHeight,fadeBottom);
 return {title,dateOpacity,showCompactDate:calendarHiddenBelowFade(
  y,calendarTop,calendarHeight,fadeBottom)};
}
