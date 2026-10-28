/** A small, one-axis, Plus-only glass deformation for non-iOS platforms.
 * The opposite edge remains near the original circular touch target.
 * This is deliberately not used on native iOS system Liquid Glass.
 */
export type PlusDeformation={scaleX:number;scaleY:number;offsetX:number;offsetY:number};

export function plusDeformation(dx:number,dy:number,size:number):PlusDeformation{
 const diameter=Number.isFinite(size)&&size>0?size:62;
 const x=Number.isFinite(dx)?dx:0,y=Number.isFinite(dy)?dy:0;
 const horizontal=Math.abs(x)>=Math.abs(y);
 const primary=horizontal?x:y;
 // The total material growth never exceeds 10% on a single axis.
 const growth=1+Math.min(1,Math.abs(primary)/diameter)*.10;
 return {
  scaleX:horizontal?growth:1,
  scaleY:horizontal?1:growth,
  offsetX:horizontal?Math.sign(primary)*(growth-1)*diameter/2:0,
  offsetY:horizontal?0:Math.sign(primary)*(growth-1)*diameter/2
 };
}
