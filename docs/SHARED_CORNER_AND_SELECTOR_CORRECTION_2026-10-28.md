# Shared corners, anchored picker and selector material — 28 October 2026

**Source checkpoint:** `4de7e285098be68a05cd6b11bbb87157363b9f2e`. Approved Workflow A, one guarded direct-main commit. Scope: four approved issues only.

## Correction register

1. Copy/Move picker — remove the iOS-only inline row list and render the existing anchored FloatingModal on every platform. Keep Copy multi-select, Move single-select, calendar, confirmation gate, and touch/dismiss semantics unchanged.
2. Floating selection corners — use 23pt FloatingModal and 6pt inset with the shared 17pt option radius; coherent nested curves and spacing, no arbitrary row-specific hardcodes.
3. Radius system — audit the app's screen/component corner roles. Shared `radii` tokens: button/card 22, sheet 30, fixedModalTop 28, floating 23, inset 6, option 17, field 16, innerCard 20, listRow 17, row 13, panel 24. Adopt tokens for equivalent FloatingModal, FormDropdowns, MealDestinationSheet, MealSection, MoreSheet, LoggingModal, PersonalLibraryEditor, SettingsPage, Library, Food Log, Metric and Simulator roles. Retain existing visual values and approved exceptions for varying sized chips, circular date cells, pills, camera overlay, distinct hero cards and sheet top silhouette.
4. Navigation and metric selectors — preserve non-iOS translation animation, but remove web/PWA/Android simulated glass and elastic scaling entirely. Native iOS uses its existing single UI-thread scrub owner with a permanent flat base and always-mounted real system GlassView, crossfaded only during actual movement (55ms in/70ms out); no synthetic stretch peak/return or JS material swapping. Preserve one release commit and the established 285ms non-iOS nav glide/metric spring.

## Design-system invariants

Same role = same radius token; different roles need consciously different curves. Popup outer radius must exceed option radius by its physical inset. Never override calendar's circular selected date or other size-driven pill geometry with a popup row corner. Do not override approved scroll header shrink/tagline, shared fixed-modal sizing, Plus/Check feedback, app theme, data, billing or Android/iOS-specific controls outside the ticket.

## Validation boundary

Source-contract and radius arithmetic checks can be verified without a native runtime. iOS nested modal presentation, optical composition, scrub/glide visuals, Android/web/PWA responsiveness and human signoff require separate real runtime evidence. No code-only test establishes native visual parity.
