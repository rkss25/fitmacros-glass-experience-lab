import {spacing} from './tokens';

/** One native-safe outer clearance for bottom-floating controls.
 * Inset and screen gutter are ALTERNATIVES, never added together.
 * Consumed by the full-screen task Shell and calendar floating modal.
 */
export function bottomFloatingClearance(bottomInset:number):number{
 const safe=Number.isFinite(bottomInset)?Math.max(0,bottomInset):0;
 return Math.max(spacing.screen,safe);
}
