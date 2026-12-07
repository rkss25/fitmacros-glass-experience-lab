import {useSyncExternalStore} from 'react';

/** Shared vertical geometry for major-screen chrome on every platform. */
export const MAIN_SCREEN_HEADER_HEIGHT=74;
/** Compact secondary-page header; its visible row and content reserve agree. */
export const SECONDARY_SCREEN_HEADER_HEIGHT=62;
export const HEADER_ACTION_PILL_HEIGHT=44;
/** Shared icon and slot anatomy for main and secondary headers.
 * The native capsule renders with SwiftUI and fixed page actions render with
 * GlassControl, but all have the same 44pt target and Lucide optical box.
 */
export const HEADER_ACTION_SIZE=HEADER_ACTION_PILL_HEIGHT;
export const HEADER_ACTION_GAP=7;
export const HEADER_ACTION_GROUP_INSET=6;
export const HEADER_ACTION_ICON_SIZE=22;
export const HEADER_ACTION_ICON_STROKE=2.35;
export function headerPillWidth(count:number){
 if(!Number.isFinite(count)||count<=0)return 0;
 const n=Math.floor(count);
 return n===1?HEADER_ACTION_SIZE:
  n*HEADER_ACTION_SIZE+(n-1)*HEADER_ACTION_GAP+2*HEADER_ACTION_GROUP_INSET;
}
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
/** The shared pill is laid out in the same root window as its modal. Keep the
 * last measured frame in one tiny external store instead of re-rendering the
 * entire navigation tree on every header width animation. */
export type HeaderPillBounds=Readonly<{top:number;height:number}>;
let headerPillBounds:HeaderPillBounds|null=null;
const headerPillSubscribers=new Set<()=>void>();
const subscribeHeaderPill=(listener:()=>void)=>{
 headerPillSubscribers.add(listener);
 return ()=>{headerPillSubscribers.delete(listener);};
};
const currentHeaderPill=()=>headerPillBounds;
export function useHeaderPillBounds(){
 return useSyncExternalStore(subscribeHeaderPill,currentHeaderPill,()=>null);
}
export function publishHeaderPillBounds(top:number,height:number){
 if(!Number.isFinite(top)||!Number.isFinite(height)||height<=0)return;
 if(headerPillBounds?.top===top&&headerPillBounds.height===height)return;
 headerPillBounds={top,height};
 headerPillSubscribers.forEach(listener=>listener());
}
export function clearHeaderPillBounds(){
 if(headerPillBounds===null)return;
 headerPillBounds=null;
 headerPillSubscribers.forEach(listener=>listener());
}
export function fixedModalTop(insetTop:number,ios:boolean,measuredTop?:number|null){
 const safeTop=Math.max(8,insetTop);
 const headerPillTop=typeof measuredTop==='number'&&Number.isFinite(measuredTop)?measuredTop:
  safeTop+centeredHeaderOffset(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT)-(ios?6:0);
 return Math.max(safeTop+8,headerPillTop-1);
}
/** Match horizontal clearance to the visible shell-to-action top clearance.
 * Continuous iOS and circular fallback shells both contain a round button
 * inside the outer corner. The corner lower bound derives from circle geometry,
 * rather than an arbitrary side-padding token. Hit/layout slots stay 44pt.
 */
export function modalHeaderSideInset(shellRadius:number,rowHeight:number,controlSize=44,topPadding=0){
 const topClearance=Math.max(0,topPadding)+centeredHeaderOffset(rowHeight,controlSize);
 const cornerClearance=Math.ceil(Math.max(0,shellRadius-controlSize/2)*(1-Math.SQRT1_2));
 return Math.max(topClearance,cornerClearance);
}
export const FIXED_MODAL_HEADER_HEIGHT=68;
export const IOS_FIXED_MODAL_HEADER_HEIGHT=78;
/** Same scroll chrome geometry for Logs and every FixedModal.
 * Initial content starts past the header; the optical feather ends BELOW
 * the header (never at its straight bottom edge). No extra layout wrapper.
 */
export const SCROLL_HEADER_FADE_TAIL=28;
export function scrollHeaderGeometry(headerExtent:number,contentGap=16){
 const safeExtent=Number.isFinite(headerExtent)?Math.max(0,headerExtent):0;
 const safeGap=Number.isFinite(contentGap)?Math.max(0,contentGap):0;
 return {
  contentStart:safeExtent+safeGap,
  fadeBottom:safeExtent+SCROLL_HEADER_FADE_TAIL
 };
}
/** One cross-modal optical clearance, without changing either modal's height.
 * For native iOS we retain the existing 17pt clearance from the 78pt row.
 * Asymmetric *internal* padding centers controls at the same clearance
 * in both FixedModal and calendar FloatingModal, with stable 44pt hitboxes.
 */
export const MODAL_FALLBACK_ACTION_CLEARANCE=16;
export const CALENDAR_HEADER_TOP_PADDING=12;
/** Preserve the established large floating-calendar radius on fallback. */
export function largeModalRadius(width:number){
 return Math.min(44,Math.max(32,Math.round(width*0.10)));
}
/** iOS NativeTabs draws its system capsule, but RN task sheets cannot access
 * that system-owned path. Give their continuous corners a concentric relationship
 * to the phone's rounded screen edge instead of sizing by window width.
 * The top safe-area is a device-specific proxy, not a private UIKit radius.
 * A floating sheet inset from the screen receives a correspondingly smaller
 * inner corner. Small anchored menus keep their separate compact shape. */
export function iosModalCornerRadius(safeTop:number,horizontalInset=0){
 const screenEdge=Math.max(44,Math.min(64,Number.isFinite(safeTop)?safeTop:0));
 const inset=Number.isFinite(horizontalInset)?Math.max(0,horizontalInset):0;
 return Math.max(28,Math.round(screenEdge-inset));
}
export function modalHeaderVerticalPadding(ios:boolean,rowHeight:number,controlSize=44,externalTopPadding=0){
 const target=ios?centeredHeaderOffset(IOS_FIXED_MODAL_HEADER_HEIGHT,controlSize):MODAL_FALLBACK_ACTION_CLEARANCE;
 const unadjusted=externalTopPadding+centeredHeaderOffset(rowHeight,controlSize);
 const correction=2*(target-unadjusted);
 return {top:Math.max(0,correction),bottom:Math.max(0,-correction)};
}

export function scrollBlurStrength(offset:number,threshold=12,travel=60):number{
 if(!Number.isFinite(offset)||!Number.isFinite(threshold)||!Number.isFinite(travel)||travel<=0)return 0;
 return Math.max(0,Math.min(1,(offset-threshold)/travel));
}
