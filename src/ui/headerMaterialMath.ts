/** Shared vertical geometry for major-screen chrome on every platform. */
export const MAIN_SCREEN_HEADER_HEIGHT=74;
export const HEADER_ACTION_PILL_HEIGHT=44;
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
/** Align a fixed sheet 1 logical point above the visible header pill, never
 * into the status-bar / Dynamic Island safe area. Both values use the same
 * geometry as Shell's single persistent header, without hiding that header.
 */
export function fixedModalTop(insetTop:number,ios:boolean){
 const safeTop=Math.max(8,insetTop);
 const headerPillTop=safeTop+centeredHeaderOffset(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT)-(ios?6:0);
 return Math.max(safeTop+8,headerPillTop-1);
}
/** Keep X and right actions clear of the Apple sheet silhouette, with mirrored
 * horizontal padding. This does not alter any child card radius.
 */
export function modalHeaderSideInset(shellRadius:number){
 return Math.max(20,Math.ceil(shellRadius/2));
}
export const FIXED_MODAL_HEADER_HEIGHT=68;
export const IOS_FIXED_MODAL_HEADER_HEIGHT=78;

export function scrollBlurStrength(offset:number,threshold=12,travel=60):number{
 if(!Number.isFinite(offset)||!Number.isFinite(threshold)||!Number.isFinite(travel)||travel<=0)return 0;
 return Math.max(0,Math.min(1,(offset-threshold)/travel));
}
