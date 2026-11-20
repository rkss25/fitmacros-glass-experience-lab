> **Superseded sizing behavior, 21 November 2026:** The old height-only `onContentSizeChange` contract described here did NOT fully solve the real-device problem: the compact native multiline text remained top-aligned and long text remained on a single visible line. The succeeding [native multiline one-row-per-wrap corrective](IOS_QUICK_SEARCH_NATIVE_LINE_BY_LINE_2026_11_21.md) retains the approved 18pt/26pt typography and glass spacing but changes **only text-frame sizing and vertical centering**. Its current editing-frame minimum is 30pt (not 44pt); the outer compact glass pill remains 48pt. Preserve this earlier design history rather than silently overwriting it.

# Quick Search full-width composer — typography and inner-spacing correction

**Date:** 21 November 2026  
**Baseline GitHub main:** `dedf76cf59f98c21569c636d8b89c34a9d5995f2`.  
**iPhone evidence:** User screenshot `IMG_6850.png` after the full-width reflow. The outer two-row layout now activates, and the all-source no-results state renders as intended; however, the user rejected the expanded editor's **tiny lettering and poorly aligned text**. The visible input was still `fontSize:15, lineHeight:21`, with `paddingVertical:0` and only `2pt` on the glass container. The first line sat nearly against the upper glass curve while the controls were substantially lower. These are typography and **inner content geometry** defects, not a request to redo Quick Search, search results, Voice or the native glass treatment.

## Source-driven corrective scope

One canonical `quickSearchEditorMetrics` in `src/ui/taskDockGeometry.ts` now defines:

| Role | Metric |
|---|---|
| Compact AND expanded editor font | **18pt**, normal weight |
| Matching TextInput and passive wrap-measure line height | **26pt** |
| Compact outer vertical padding | **2pt top / bottom**, preserving the 48pt compact pill |
| Expanded outer top padding | **8pt** |
| Expanded outer bottom padding | **2pt**, preserving bottom-control-to-edge spacing |
| Expanded input side insets | **12pt** within the existing 4pt glass inset = 16pt visual clearance from each side |
| Separation between expanded writing area and bottom action row | **8pt** |
| Existing bottom Plus/Ask/Mic action row | **44pt** |
| One TextInput input-height bounds | **44pt–132pt**; overflow scrolls internally |
| Focused dock-to-keyboard clearance | **16pt unchanged** |

`LoggingModal` reuses the exact metrics for **both the visible native TextInput and its noninteractive hidden Text wrap measurement**. This is critical: adjusting just the editor would desynchronize horizontal wrap detection and could reintroduce expansion/collapse jitter. The full-width typing row retains `textAlignVertical='top'`; the compact field retains `textAlignVertical='center'`. The expanded visual margin is owned by the canonical GlassSurface **not** by another wrapper, forced overlay, or new text entry field.

The expanded glass's true outer height is its measured input height plus the 44pt controls row, 8pt top, 2pt bottom and 8pt separation. The compact glass remains the original 44pt field plus 2pt top and bottom. `taskDockContentClearance()` must track the difference (**58pt extra at 44pt text height, up to 146pt extra at 132pt text height**) so the final result can still scroll above the composer. This replaces the prior scroll calculation that ignored the newly added top/bottom and control gap.

## Preserve without rework

- Correct auto-reflow: compact input first, then one full-width text region **above** Plus/Ask when compact width overflows; automatic contraction on deletion; no expand control
- One unchanged, native Apple Liquid Glass `GlassSurface`, one mounted `TextInput`, existing keyboard focus and cursor, existing icons/actions
- Separate scan/X circle, 16pt focused keyboard gap, absolute dock and root-safe-area owner
- Globally centered no-results state, all five results categories when applicable, food selection/caps, page one
- Voice Log bottom-floating modal, native Plus navigation, Library/Settings grouped rows, other modals and gameplay/domain code
- No hard borders, colored backing, fake glass, timers, extra visibility transitions, duplicate action rows, new APIs or hidden input

## Validation and device acceptance

Focused regression checks cover matching typography for the hidden wrap measurer and visible TextInput, compact 48pt unchanged, expanded 8pt/2pt/8pt vertical insets/gap, 16pt side clearance, 44pt action row, updated dynamic results scroll clearance, 16pt keyboard gap and the existing one-TextInput / one-glass state owner.

**Source checks alone do not validate the rendered iPhone proportions.** Run the installed Mac `ios:doctor`, TypeScript/test/lint gates, full Release build and real device review. With keyboard open, inspect one short query in compact mode; type until expansion; compare font and first-line clearance against the previously supplied Foodnoms expanded composer reference; add/deleting lines; check right-edge caret and long unbroken words; inspect bottom controls' breathing room and last search result scrollability. Repeat dark/light and large Dynamic Type. Treat actual phone acceptance as open until verified; do not mark the design perfect from source-only checks.
