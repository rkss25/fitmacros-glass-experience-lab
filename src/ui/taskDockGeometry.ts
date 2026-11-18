import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; focused/Search mode expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
export const taskDockKeyboardGap=14;

/** Shell already contributes the remaining safe-area part. Do not add
 * that again when the software keyboard moves the composer.
 */
export function taskDockKeyboardPadding(bottomInset:number):number{
 return Math.max(0,taskDockKeyboardGap-taskDockSafeAreaCompensation(bottomInset));
}
export function taskDockSafeAreaCompensation(bottomInset:number):number{
 return bottomFloatingClearance(bottomInset)-spacing.screen;
}
