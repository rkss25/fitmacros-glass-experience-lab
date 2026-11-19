import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; focused/Search mode expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
export const taskDockKeyboardGap=spacing.base;
/** Scroll clearance is content-only; the 48pt dock is a transparent overlay,
 * never a solid footer below the scroll viewport.
 */
export const taskDockScrollClearance=48+taskDockKeyboardGap+spacing.xxl;

/** KeyboardAvoidingView owns the keyboard displacement. It MUST retain
 * an independent, non-zero visual gap above the keyboard; the Shell's
 * HOME INDICATOR compensation cannot be subtracted from this gap.
 */
export function taskDockKeyboardPadding():number{
 return taskDockKeyboardGap;
}
export function taskDockSafeAreaCompensation(bottomInset:number):number{
 return bottomFloatingClearance(bottomInset)-spacing.screen;
}
