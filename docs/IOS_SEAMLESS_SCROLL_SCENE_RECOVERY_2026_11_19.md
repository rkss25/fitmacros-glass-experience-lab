# iOS seamless scroll scene recovery — Library top / Log Food bottom

**Pinned source of truth:** `d3f29413c7c7ffcf7266f72f7702240965ac220b`.  
**Physical evidence:** the user's latest iPhone screenshots `IMG_6828.png`, `IMG_6830.png` and `IMG_6831.png` show Library's grouped menu scrolling into a hard rectangular header cutoff and Log Food's lower scroll viewport ending at a solid boundary above its floating search controls. User's instruction is explicit: **Logs is the visual reference; only the shared top glass belongs over scrolling content. There must be no structural filled black/colored strip at either boundary.**

## Why previous fixes failed

- **Library:** it ran a SwiftUI `List` (its own viewport) inside `Shell` (the React Native header owner). The attempted top-padding variant clipped its viewport immediately below the header. The alternative `nativeScrollUnderHeader` mode placed the List under the header but tried to reserve the initial card position using `listSectionMargins`, which is a *section spacing* control, not scroll-view content clearance. These approaches alternated between the first card being hidden and the initial list overlapping the header; adjusting section gap values could never solve the two-viewport problem.
- **Log Food:** its `Shell` `fullScreenTask` parent had `paddingBottom:taskDockSafeAreaCompensation(insets.bottom)`. That padding reduced the height of the inner `KeyboardAvoidingView` and the `ShellContentScrollView` viewport. Rows therefore clipped at its **straight bottom edge**, even though the dock was an absolutely floating transparent surface. The search dock, which the user has since confirmed works, was not itself the source of the opaque boundary.
- **Do not restore the rejected two-layer modal gradients or create new backing glass surfaces.** Existing `EdgeBlur` at the top of `Shell` remains the single scroll-gated Liquid Glass treatment, exactly as Logs.

## One approved scroll owner per main experience

**Logs and Library:** both use `Shell`'s one full-scene React Native `ScrollView`, including the same `contentTop` and `EdgeBlur` owner. Library now renders the existing approved `ListGroup` and `ListRow` shared menu primitives inside that scroller instead of mounting a second SwiftUI `List` viewport. It retains all existing Library Foods/Recipes/Meals routes, counts, action icons, Recently Added, empty message, Edit/Create actions, theme colors and `sectionStackGap=14`. **Tradeoff:** these Library-home *rows* are now React Native, not SwiftUI List rows; the header remains native iOS Liquid Glass, and the hybrid app's native controls are unchanged. Other screens still using the shared `NativeGroupedList` are unmodified and require separate physical QA if a similar cutoff is reported. No new list/card visual system is introduced.

**Plus / Log Food:** its three existing `ShellContentScrollView` pages keep their full-scene top inset and `flex:1` keyboard-resized viewport. The `fullScreenTask` parent now uses **zero bottom padding**, so there is no short rigid viewport or opaque footer beneath results. The existing `BottomTaskDockTransition` alone owns resting home-indicator clearance via the same `taskDockSafeAreaCompensation(insets.bottom)` formula *previously applied to the parent*. When the keyboard is focused, the dock still uses its independent 16pt gap and KAV movement. On an iPhone with a 34pt bottom inset, the old resting bottom offset was `17 + 0 = 17pt`; the new is `0 + 17 = 17pt`. Thus the preapproved dock's resting geometry is preserved while content can scroll behind it all the way down. The 48pt native glass pill/scan controls, horizontal inset, input actions and top header are untouched.

## Non-negotiable design contract

1. **No hard clipping border** from an inner scroll viewport, parent bottom padding, or painted structural wrapper. A legitimate content card retains its own rounded contour.
2. **One scroll owner per experience**: use the Logs `Shell` flow for its sibling Library; a screen with a floating dock must scroll beneath the dock, with clearance INSIDE scroll content rather than outside the viewport.
3. **One native top glass layer only**, scroll gated by the already approved Shell header. Never add bottom blur strips, secondary material, black gradient overlays or clipping masks.
4. Preserve working Quick Search native glass controls, 48pt size, keyboard gap and behavior. Do not alter fixed-modal height, calendar, date selection, native tabs, nutrition, or repository release settings.
5. Keep full native iOS/React Native hybrid honesty: a native glass header does not imply every row is SwiftUI.

## Verification / honest status

Focused source tests and the updated native-source doctor enforce the one-scroller Library, the uninterrupted full-screen task viewport, transferring (not duplicating) bottom clearance to the floating dock, and no new material. Run executable typecheck, lint, test suite, native Xcode build and *actual iPhone* scroll/keyboard tests before acceptance. **None of those native gates can be passed from this GitHub-only source environment.**

**Required screenshots and interactions:** Library at top and scrolling until the first row passes under the title, returning to top, switching tabs and back; Plus Page 1/2 at rest, mid-scroll, last visible search row and Manual Entry, keyboard active and inactive, horizontal dock width, 16pt keyboard gap, light/dark; Logs and Insights comparison; Android/web is out of scope for this native iOS lab. If any hard horizontal content edge remains, capture runtime view bounds; don't substitute speculative opacity or padding patches.
