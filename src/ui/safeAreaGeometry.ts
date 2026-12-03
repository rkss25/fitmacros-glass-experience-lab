import {spacing} from './tokens';

/** One native-safe outer clearance for bottom-floating controls.
 * Inset and screen gutter are ALTERNATIVES, never added together.
 * Consumed by the full-screen task Shell and calendar floating modal.
 */
export function bottomFloatingClearance(bottomInset:number):number{
 const safe=Number.isFinite(bottomInset)?Math.max(0,bottomInset):0;
 return Math.max(spacing.screen,safe);
}

/** Calendar is a distinct floating surface: 8pt inset is narrower than
 * the standard 17pt content-card gutter, so its edges stay visible.
 * Preserve the existing 560pt maximum on wider devices.
 */
export const calendarFloatingEdgeInset=spacing.sm;
export function calendarFloatingWidth(viewportWidth:number):number{
 return Math.min(560,Math.max(240,viewportWidth-2*calendarFloatingEdgeInset));
}

/** The calendar popup's bottom OUTER gap exactly matches its actual
 * horizontal inset. The remaining home-indicator clearance is reserved
 * only once INSIDE the popup. Unrelated floating modal variants are not
 * consumers of this calendar-specific geometry.
 */
export function bottomFloatingModalInsets(bottomInset:number,sideInset:number=calendarFloatingEdgeInset):{
 outer:number;inner:number;
}{
 const safe=Number.isFinite(bottomInset)?Math.max(0,bottomInset):0;
 const outer=Number.isFinite(sideInset)?Math.max(0,sideInset):calendarFloatingEdgeInset;
 return {outer,inner:Math.max(spacing.screen,safe-outer)};
}
