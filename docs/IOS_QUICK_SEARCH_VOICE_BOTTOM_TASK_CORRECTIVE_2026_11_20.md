# Quick Search → Voice Log: bottom-floating fixed-height sheet

**Date:** 20 November 2026  
**GitHub main baseline:** `7835a0f93f5a2997d630569d5f4b6f27f8532517`  
**User's actual iPhone evidence:** two screenshots: a bottom-positioned example with the page's search dock suppressed versus fitmacros' current mid-screen Voice Log popup with Quick Search still showing behind it.

## Exact requested behavior

On tapping the existing mic in Quick Search, retain Log Food in place and hide the **entire Quick Search dock**, including the Scan glass action, before the voice sheet appears. Present the voice interface as a single fixed-size, bottom-anchored floating modal, not a centered popup or a second full-screen route. Keep its height constant as the state changes from Listening to stopped, transcript and errors. Return the one original Quick Search dock **only after the native modal dismisses** so the two bottom surfaces never visibly overlap.

## Ownership and bounded implementation

- **Canonical modal owner:** `src/ui/ModalPresentation.tsx` / `FloatingModal`. Add a semantic `variant="bottomTask"` accepting `fixedHeight`; do not introduce another Modal instance, fake backing panel or a parallel sheet/presenter. Other `default`, `anchored`, `calendar`, embedded, and FixedModal roles remain the existing paths.
- **Bottom positioning and safe area:** Voice's existing native `GlassSurface variant="popup" modalShell` uses a physical bottom and horizontal **8pt external inset**, continuous iOS curvature as before, and home-indicator-aware **internal** bottom content padding. Do not add the bottom safe inset outside and again inside. It fills the fixed shell; no content-dependent wrapper sizing.
- **Canonical voice consumer:** `src/ui/VoiceRecorderModal.tsx` uses `voiceSheetHeight=352` pt on normal iPhones. A smaller physical viewport can clamp the shell to fit; speech and transcript length never grow or move it. The original title, Close, Retry, mic circle, Listening/stopped label and Continue remain; a 72pt internal scroll viewport can display long transcripts/errors without changing the outer height. Preserve Continue disabled until nonempty transcription and keep voice processing unchanged.
- **Canonical Quick Search owner:** `src/ui/LoggingModal.tsx` only mounts `BottomTaskDockTransition` in suggestion/search states when `voiceOpen===false && voicePhase==='idle'`. The modal is opened and dock removed in the same React state transaction; on dismissal `voicePhase` stays `closing` and dock remains hidden until the existing `onDismissComplete` callback resets it to `idle`. No custom fade, screen translation, timeout or hide-overlay added.
- **Preservation:** No changes to Search / Ask / Scan, text input state, keyboard dock math, food selection/review/results, native Plus/tab transitions, other sheets, page spacing, share/calendar, data/persistence, accent or control art. It is **not** a wholesale redesign of Voice Log.

## Regression and native acceptance

Source checks verify that both iOS and shared React paths consume the one modal owner; voice has a stable 352pt role; the active/closing voice lifecycle prevents Quick Search rendering; default centered and calendar presentations are unchanged; original voice callbacks, accessibility labels and transcript handling survive; TSX remains parseable. The iOS source doctor also checks the ownership.

**Still needs a real Mac/Xcode/iPhone run:** open Mic from Log Food suggestions and Search, with and without keyboard focused. Confirm only the bottom-floating sheet appears, content and buttons are well inside the rounded edges/home-indicator area, sheet top does not jump as transcript updates, mic/Retry/Close/Continue work, and Quick Search is absent even through closing animation, then returns without a visible overlap. Test light/dark, Reduce Motion, Dynamic Type, long speech or error, and rapid re-entry. Do not call a GitHub commit or source-only check a native visual PASS.

**Important:** The previous Release build syntax correction `7835a0f` remains the base. This change does not undo that parse fix, and the full installer check should still run after this delivery.
