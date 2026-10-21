// One timeline for the sticky title, compact date and weekly carousel.
// The weekly selector must be invisible before the compact date can appear.
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function headerTransition(scrollY:number){
 const y=Math.max(0,scrollY);
 const title=clamp((y-10)/100);
 const weeklyOpacity=1-clamp((y-55)/50);
 const dateOpacity=clamp((y-125)/35);
 return {title,weeklyOpacity,dateOpacity,showCompactDate:y>125,
  weeklyInteractive:y<98};
}
