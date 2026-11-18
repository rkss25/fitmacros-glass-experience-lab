import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; focused/Search mode expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
export const taskDockKeyboardGap=spacing.base;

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
