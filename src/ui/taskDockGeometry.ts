import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; focused/Search mode expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
/** Inline Quick Search reserves the measured Plus/Ask hitboxes. The passive
 * text measure always uses this width, even while the visible editor occupies
 * a full-width row, so shrinking back never oscillates. Long drafts scroll
 * inside this SAME glass input beyond five lines, with no expand affordance.
 */
/** One editor typography and inset contract, shared by the actual native
 * TextInput and the passive compact-width Text measure. Do not change one
 * without the other or the wrap threshold and visible text will disagree.
 */
export const quickSearchEditorMetrics={
 fontSize:18,
 lineHeight:26,
 compactVerticalInset:spacing.hair,
 expandedTopInset:spacing.sm,
 expandedBottomInset:spacing.hair,
 expandedHorizontalInset:spacing.md,
 expandedActionGap:spacing.sm
} as const;
export const quickSearchLeadingActionWidth=44;
export const quickSearchComposerInset=4;
export function quickSearchCompactTextWidth(composerWidth:number,trailingWidth:number):number{
 if(!Number.isFinite(composerWidth)||composerWidth<=0)return 0;
 const trailing=Number.isFinite(trailingWidth)?Math.max(44,trailingWidth):44;
 return Math.max(1,composerWidth-2*quickSearchComposerInset-
  quickSearchLeadingActionWidth-trailing-2*spacing.xs);
}
/** A compact line becomes a full-width writing row as soon as text would
 * wrap or overflow between its existing Plus and Ask/Mic controls.
 * The width remains the COMPACT measured width in both presentation modes.
 */
export function quickSearchNeedsExpandedComposer(query:string,
 lines:readonly {width:number}[],compactWidth:number):boolean{
 if(!query.length||!Number.isFinite(compactWidth)||compactWidth<=0)return false;
 return query.includes('\n')||lines.length>1||
  lines.some(line=>Number.isFinite(line.width)&&line.width>compactWidth+1);
}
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
 * The baseline 48pt dock keeps its approved clearance; once the action
 * buttons move beneath the field, include that row and the added text height.
 */
export function taskDockContentClearance(inputHeight:number,stacked=false):number{
 if(!stacked)return taskDockScrollClearance;
 // The expanded glass has its own writing-area insets and a gap before the
 // action row. Account for its FULL physical height above the result list.
 const compactHeight=quickSearchInputMinHeight+2*quickSearchEditorMetrics.compactVerticalInset;
 const expandedHeight=quickSearchInputHeight(inputHeight)+quickSearchLeadingActionWidth+
  quickSearchEditorMetrics.expandedTopInset+quickSearchEditorMetrics.expandedBottomInset+
  quickSearchEditorMetrics.expandedActionGap;
 return taskDockScrollClearance+expandedHeight-compactHeight;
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
