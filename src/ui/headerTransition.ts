// One timeline for the sticky title, compact date and weekly carousel.
// The weekly selector must be invisible before the compact date can appear.
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function headerTransition(scrollY:number){
 const y=Math.max(0,scrollY);
 const title=clamp((y-10)/100);
 const weeklyOpacity=1-clamp((y-6)/62);
 const dateOpacity=clamp((y-100)/32);
 return {title,weeklyOpacity,dateOpacity,showCompactDate:y>100,
  weeklyInteractive:y<62};
}
