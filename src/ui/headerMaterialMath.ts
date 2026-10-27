/** Scroll-gated optical separation: absent at rest, modest once content passes chrome. */
export const FIXED_MODAL_HEADER_HEIGHT=68;
export const IOS_FIXED_MODAL_HEADER_HEIGHT=72;

export function scrollBlurStrength(offset:number,threshold=12,travel=60):number{
 if(!Number.isFinite(offset)||!Number.isFinite(threshold)||!Number.isFinite(travel)||travel<=0)return 0;
 return Math.max(0,Math.min(1,(offset-threshold)/travel));
}
