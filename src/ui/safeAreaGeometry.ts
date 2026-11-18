import {spacing} from './tokens';

/** One native-safe outer clearance for bottom-floating controls.
 * Inset and screen gutter are ALTERNATIVES, never added together.
 * Consumed by the full-screen task Shell and calendar floating modal.
 */
export function bottomFloatingClearance(bottomInset:number):number{
 const safe=Number.isFinite(bottomInset)?Math.max(0,bottomInset):0;
 return Math.max(spacing.screen,safe);
}

/** Content-sized floating modal: match its outer bottom clearance to the
 * SAME horizontal screen gutter. Reserve the balance of home-indicator
 * clearance *inside* the popup once, instead of adding safe area twice.
 * The action's own vertical centering remains independently owned.
 */
export function bottomFloatingModalInsets(bottomInset:number):{
 outer:number;inner:number;
}{
 const safe=Number.isFinite(bottomInset)?Math.max(0,bottomInset):0;
 return {outer:spacing.screen,
  inner:Math.max(spacing.screen,safe-spacing.screen)};
}
