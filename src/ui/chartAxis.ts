/** Consistent count of chart ticks, with values recomputed from the visible period only. */
export type AxisPoint={value:number;known:boolean};
export type PeriodAxis='Weekly'|'Monthly'|'Yearly';
export function chartAxis(points:AxisPoint[],target:number|null=null){
 const observed=points.filter(p=>p.known&&Number.isFinite(p.value)&&p.value>=0)
  .map(p=>p.value);
 const goal=target!=null&&Number.isFinite(target)&&target>0?target:0;
 const peak=Math.max(0,goal,...observed);
 // Only the visible period and positive goal affect the Y-axis; avoid coarse ceiling rounding.
 const max=peak>0?Number((peak*1.085).toPrecision(10)):3;
 const step=max/3;
 return {min:0,max,step,ticks:[0,step,step*2,max]};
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
