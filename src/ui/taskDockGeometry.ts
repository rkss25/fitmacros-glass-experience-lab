import {spacing} from './tokens';
import {bottomFloatingClearance} from './safeAreaGeometry';

/** Resting search dock is optically narrower; typing/voice interaction expands
 * to the app's standard side gutter. One owner for both page variants.
 */
export function taskDockExtraSideInset(active:boolean):number{
 return active?0:spacing.md;
}
/** Inline Quick Search reserves the measured Plus/Ask hitboxes. The passive
 * text measure always uses this width, even while the visible editor occupies
 * a full-width row, so shrinking back never oscillates. Long drafts scroll
 * inside this SAME glass input after four visible lines, with no expand affordance.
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
/** Native glass proximity is separate from the 8pt physical control gap.
 * Keep search controls individually rounded at rest; retain native morphing. */
export const searchGlassMergeDistance=spacing.xs;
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
/** Native iOS TextInput is a UITextView; only its *visible frame* is sized
 * here. A passive native Text layout supplies actual wrapped line heights at
 * the FULL expanded width. Never use the current TextInput frame height as
 * the basis for its next size — that caused a perpetually one-line editor.
 * Keep 2pt of baseline room without forcing a 44pt-tall editable region.
 */
export const quickSearchInputMinHeight=30;
export const quickSearchVisibleLineLimit=4;
export const quickSearchInputMaxHeight=quickSearchInputMinHeight+
 (quickSearchVisibleLineLimit-1)*quickSearchEditorMetrics.lineHeight;
export function quickSearchInputGeometry(lines:readonly {height:number}[]):{
 height:number;scrollEnabled:boolean;
}{
 const first=lines[0]?.height;
 const measured=typeof first==='number'&&Number.isFinite(first)&&first>0?
  first:quickSearchEditorMetrics.lineHeight;
 const lineHeight=Math.max(quickSearchEditorMetrics.lineHeight,Math.ceil(measured));
 const count=Math.max(1,lines.length);
 return {
  height:lineHeight*Math.min(quickSearchVisibleLineLimit,count)+
   (quickSearchInputMinHeight-quickSearchEditorMetrics.lineHeight),
  scrollEnabled:count>quickSearchVisibleLineLimit
 };
}
/** Measure at the actual expanded field width (including UIKit TextInput's
 * same 12pt side padding) rather than the narrow compact-text width.
 */
export function quickSearchExpandedTextWidth(composerWidth:number):number{
 if(!Number.isFinite(composerWidth)||composerWidth<=0)return 0;
 return Math.max(1,composerWidth-2*(quickSearchComposerInset+
  quickSearchEditorMetrics.expandedHorizontalInset));
}
// Both native search docks sit closer to the keyboard than to the physical bottom.
export const taskDockKeyboardGap=spacing.sm;
/** Scroll clearance is content-only; the 48pt dock is a transparent overlay,
 * never a solid footer below the scroll viewport.
 */
// Preserve the existing result-list and empty-state reserve independent of the smaller keyboard gap.
export const taskDockScrollClearance=48+spacing.base+spacing.xxl;

/** The result list must scroll fully above the actual growing composer.
 * The compact bar still consumes only its original 48pt clearance.
 */
export function taskDockContentClearance(inputHeight:number,stacked=false,actionRowHeight=quickSearchLeadingActionWidth):number{
 if(!stacked)return taskDockScrollClearance;
 // The expanded glass has its own writing-area insets and a gap before the
 // action row. Account for its FULL physical height above the result list.
 const compactHeight=48;
 const expandedHeight=Math.max(quickSearchInputMinHeight,inputHeight)+Math.max(quickSearchLeadingActionWidth,actionRowHeight)+
  quickSearchEditorMetrics.expandedTopInset+quickSearchEditorMetrics.expandedBottomInset+
  quickSearchEditorMetrics.expandedActionGap;
 return taskDockScrollClearance+expandedHeight-compactHeight;
}
/** Empty search centers within the keyboard-RESIZED visible ScrollView.
 * Keep only the standard dock clearance here: reserving the maximum four-line
 * editor steals another 122pt from this already shortened viewport and pushes
 * "No Results Found" unnecessarily high when the keyboard is shown.
 * This value stays constant while typing or deleting. Populated results still
 * use taskDockContentClearance(actualInputHeight,stacked) to scroll clear of
 * the full dock. Never tie this empty-state center to the live composer height.
 */
export const taskDockEmptySearchClearance=taskDockScrollClearance;

/** Native SwiftUI owns keyboard displacement on iOS. Keyboard clearance
 * is independent of the physical home-indicator clearance.
 */
export function taskDockKeyboardPadding():number{
 return taskDockKeyboardGap;
}
export function taskDockSafeAreaCompensation(bottomInset:number):number{
 return bottomFloatingClearance(bottomInset)-spacing.screen;
}

/** One vertical clearance policy for both native bottom search placements. */
export function taskDockBottomClearance(rootBottomInset:number,keyboardPresented:boolean,active=keyboardPresented):number{
 // At rest the physical bottom matches the total horizontal gutter (17+12).
 // Respect larger safe-area compensation; the keyboard has its own 8pt gap.
 return keyboardPresented?taskDockKeyboardPadding():Math.max(spacing.screen+taskDockExtraSideInset(active),taskDockSafeAreaCompensation(rootBottomInset));
}
