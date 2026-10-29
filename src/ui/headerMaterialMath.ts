/** Shared vertical geometry for major-screen chrome on every platform. */
export const MAIN_SCREEN_HEADER_HEIGHT=74;
export const HEADER_ACTION_PILL_HEIGHT=52;
export function centeredHeaderOffset(rowHeight:number,controlHeight:number){
 if(!Number.isFinite(rowHeight)||!Number.isFinite(controlHeight))return 0;
 return Math.max(0,(rowHeight-controlHeight)/2);
}
/** Title is vertically centered at rest; the existing scroll progress
 * lifts/shrinks it while revealing the reserved subtitle line. */
export function headerTitlePresentation(progress:number){
 const t=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 return {titleShiftY:11*(1-t),taglineOpacity:t,taglineShiftY:4*(1-t)};
}
/** Scroll-gated optical separation: absent at rest, modest once content passes chrome. */
export const FIXED_MODAL_HEADER_HEIGHT=68;
export const IOS_FIXED_MODAL_HEADER_HEIGHT=72;

export function scrollBlurStrength(offset:number,threshold=12,travel=60):number{
 if(!Number.isFinite(offset)||!Number.isFinite(threshold)||!Number.isFinite(travel)||travel<=0)return 0;
 return Math.max(0,Math.min(1,(offset-threshold)/travel));
}
