/** Consistent count of chart ticks, with values recomputed from the visible period only. */
export type AxisPoint={value:number;known:boolean};
export type PeriodAxis='Weekly'|'Monthly'|'Yearly';
export function chartAxis(points:AxisPoint[]){
 const observed=points.filter(p=>p.known&&Number.isFinite(p.value)&&p.value>=0)
  .map(p=>p.value);
 const peak=Math.max(0,...observed);
 if(peak<=0)return {min:0,max:3,step:1,ticks:[0,1,2,3]};
 const rawStep=peak/3;
 const magnitude=10**Math.floor(Math.log10(rawStep));
 const scaled=rawStep/magnitude;
 const rounded=[1,2,2.5,5,10].find(n=>n>=scaled-1e-10)??10;
 const step=rounded*magnitude;
 const decimals=Math.max(0,Math.ceil(-Math.log10(step))+1);
 const round=(n:number)=>Number(n.toFixed(Math.min(8,decimals)));
 return {min:0,max:round(step*3),step:round(step),
  ticks:[0,1,2,3].map(i=>round(step*i))};
}
export function visibleXAxisTicks(labels:string[],period:PeriodAxis,width:number){
 const indices=period==='Weekly'?labels.map((_,i)=>i):
  period==='Monthly'?labels.map((_,i)=>i).filter(i=>i===0||((i+1)%5===0)):
  labels.map((_,i)=>i).filter(i=>i%2===0);
 // Keep chronological reference labels; reduce density on very narrow layouts.
 const spaced=width<260&&period==='Monthly'?indices.filter((_,i)=>i%2===0):
  width<260&&period==='Yearly'?indices.filter((_,i)=>i%2===0):indices;
 return spaced.map(index=>({index,label:labels[index]!}));
}
