import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; focused/Search mode expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
/** A compact single-line Quick Search expands and contracts with its text.
 * Long drafts scroll inside this SAME native glass field beyond five lines,
 * rather than growing through the keyboard or adding an expand affordance.
 */
export const quickSearchInputMinHeight=44;
export const quickSearchInputMaxHeight=132;
export function quickSearchInputHeight(contentHeight:number):number{
 if(!Number.isFinite(contentHeight))return quickSearchInputMinHeight;
 return Math.min(quickSearchInputMaxHeight,Math.max(quickSearchInputMinHeight,Math.ceil(contentHeight)));
}
export const taskDockKeyboardGap=spacing.base;
/** Scroll clearance is content-only; the 48pt dock is a transparent overlay,
 * never a solid footer below the scroll viewport.
 */
export const taskDockScrollClearance=48+taskDockKeyboardGap+spacing.xxl;

/** Results must be scrollable beyond the grown composer, not hidden by it.
 * The baseline 48pt dock keeps its approved clearance; only extra input
 * height adds to that existing space.
 */
export function taskDockContentClearance(inputHeight:number):number{
 return taskDockScrollClearance+quickSearchInputHeight(inputHeight)-quickSearchInputMinHeight;
}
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
