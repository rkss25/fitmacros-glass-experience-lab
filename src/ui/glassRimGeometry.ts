/**
 * Shared, dimension-aware rim coordinates. Both edges terminate by fading through their
 * rounded corners; no vertical side border or full outline is drawn.
 */
export type RimPaths={top:string;bottom:string;topLeft:string;topRight:string;bottomLeft:string;bottomRight:string;corner:number};
export function glassRimPaths(width:number,height:number,radius:number):RimPaths|null{
 if(!Number.isFinite(width)||!Number.isFinite(height)||!Number.isFinite(radius)||width<12||height<12)return null;
 const inset=.85;
 const r=Math.max(2,Math.min(radius,width/2,height/2));
 const fmt=(n:number)=>Number(n.toFixed(3));
 const arc=fmt(r-inset);
 const xRight=fmt(width-inset),yBottom=fmt(height-inset);
 const R=fmt(r);
 return {
  corner:R,
  top:`M ${R} ${inset} H ${fmt(width-r)}`,
  bottom:`M ${R} ${yBottom} H ${fmt(width-r)}`,
  topLeft:`M ${inset} ${R} A ${arc} ${arc} 0 0 1 ${R} ${inset}`,
  topRight:`M ${fmt(width-r)} ${inset} A ${arc} ${arc} 0 0 1 ${xRight} ${R}`,
  bottomLeft:`M ${inset} ${fmt(height-r)} A ${arc} ${arc} 0 0 0 ${R} ${yBottom}`,
  bottomRight:`M ${fmt(width-r)} ${yBottom} A ${arc} ${arc} 0 0 0 ${xRight} ${fmt(height-r)}`
 };
}
