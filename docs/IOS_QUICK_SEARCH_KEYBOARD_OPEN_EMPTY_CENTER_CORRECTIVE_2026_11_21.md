# Quick Search — keyboard-open No Results center correction

**Date:** 21 November 2026  
**Pinned GitHub main:** `de431de2231cb26e71040dada7e8dfbd1169e7e8`  
**User evidence:** Actual iPhone screenshot `IMG_6860.png`: with keyboard open and a short no-match query (`shahaha`), the `No Results Found` icon/title/description appear much too high despite the empty state being center-aligned in its container. The request is only to correct that position—not to change the content, inputs, native Liquid Glass, search behavior or other UI.

## Exact root cause

The existing `LoggingModal` contains one `KeyboardAvoidingView` surrounding the scroll viewport and its absolute floating Quick Search dock. iOS reduces that viewport while the keyboard is open. `ListSearchEmptyState` is already `flex:1`, `alignItems:'center'`, `justifyContent:'center'` within `ShellContentScrollView`. The all-empty branch also gives the ScrollView `flexGrow:1` and a **constant** `taskDockEmptySearchClearance` so its center does not shift as the composer grows. However, the prior constant was equal to `taskDockContentClearance(quickSearchInputMaxHeight,true)`: it reserved the *entire maximum four-line editor + action row* even when the actual composer was short. This adds **122pt of unnecessary padding** on top of the keyboard's own viewport reduction, pulling the center **61pt upward** relative to the normal-dock reserve at the same keyboard state.

## Exact corrective

- In the canonical `src/ui/taskDockGeometry.ts` only, change `taskDockEmptySearchClearance` to the existing `taskDockScrollClearance`. This is still one **constant value** independent of `searchInputHeight` and `composerStacked`. The reusable `ListSearchEmptyState` stays centered and unboxed, without introducing any absolute overlay or second scroll owner.
- Preserve the `LoggingModal` all-empty conditional and `flexGrow:1`, the single `KeyboardAvoidingView`, existing float dock positioning, 16pt focused keyboard gap and physical safe-area behavior. Its other branch still applies `taskDockContentClearance(searchInputHeight,composerStacked)` to **populated search-result lists** so their final rows can scroll clear of the grown composer.
- Preserve Quick Search's native multiline editor and 4-line limit, auto shrink, focus/caret, native glass grouping, scanner, voice, camera fixed modal, and all existing page sections.
- The empty-state center should now lie closer to the center of the **visible area above the keyboard**, rather than unnecessarily high from a permanently reserved 4-line editor. This does **not** pin the text to the physical screen center while the keyboard is covering the bottom: KAV still changes the usable viewport. It prevents the *additional artificial offset* in the user's screenshot.
- Keep the shared empty-state icon, text, font, copy, accessibility and responsive ScrollView semantics. No invented offsets, timers, material wrappers, fixed device coordinates or direct manipulation of keyboard view height.

## Validation/acceptance

The focused `quickSearchAutosizeAndUnifiedEmpty.test.ts` checks the new constant matches standard dock clearance; the old four-line clearance remains `122pt` greater and is still used for populated-result scrolling; the empty-state value stays constant for 1–4 typing lines. The iOS source doctor asserts the new ownership and rejects the superseded maximum reserve.

**Actual device QA remains open.** On the user's iPhone, with keyboard open and a nonmatching short query, compare `No Results Found` with `IMG_6860.png`; it should sit visibly lower and read as centered within the practical space above the composer. Type to 2, 3 and 4 text rows, and delete: the empty state must **not move with the composer**, must not be covered by the maximum-height glass, and its last line must remain readable. Repeat for keyboard dismissed, smaller/rotated device, large accessibility fonts and nonempty result lists. If an extremely small viewport does not have enough room to show both the message and the four-line composer, the existing ScrollView remains the fallback; do not silently change the global layout. Native TypeScript/test/lint gates, Xcode build, installation and visual QA must not be labeled passed based on GitHub source inspection alone.

**Supersedes:** Only the empty-state reserved-padding choice in `IOS_QUICK_SEARCH_FOUR_LINE_CAP_AND_STABLE_EMPTY_2026_11_21.md`. The approved four-line cap and fixed-while-typing requirement are unchanged.
