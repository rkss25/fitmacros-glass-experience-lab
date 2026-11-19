# Quick Search first-entry dock jump: root-safe-area correction — 19 November 2026

**Pinned source:** `9a6e6e3d0d79269f2cf6362df1b5819c910a3cdd`  
**Issue:** When entering Log Food, the native Quick Search glass pill and barcode control appear too high and then descend to the correct approved resting position. This corrective changes only the safe-area INPUT used by the existing dock. Source-level candidate; physical device confirmation remains open.

## Evidence and root-owner analysis

1. A prior actual-iPhone observation in `IOS_LOG_FOOD_TRANSITION_AND_VERCEL_GATE_2026_11_18.md` recorded the same symptom as the native Search-role tab bar disappeared and the tab content viewport expanded. The current `app/(main)/_layout.ios.tsx` has one `NativeTabs.hidden` owner, with tab-press pre-hide and route reconciliation; native visibility does not guarantee that a newly mounted tab page observes its final layout on its first frame.
2. At the pinned SHA, `BottomTaskDockTransition.tsx` called `useSafeAreaInsets()` **inside the NativeTabs scene**, making its resting `bottom` depend on that scene's safe-area value. The scene can expose additional tab-bar clearance before native hide completes; its inset need not equal the physical home-indicator inset while navigating. This is a concrete unstable input in the source, not a measured runtime inset trace.
3. `app/_layout.tsx` places the one `LoggingProvider` above the root Stack / NativeTabs and inside the root `SafeAreaProvider`. `LoggingProvider` already called `useSafeAreaInsets()`, but did not use its result. Its root-provider bottom inset is the correct existing device-safe-area input for this one full-screen dock.
4. The source correction passes that root `insets.bottom` into `BottomTaskDockTransition` as `rootBottomInset`. The sole absolute owner still uses `taskDockSafeAreaCompensation(rootBottomInset)` when unfocused, and `taskDockKeyboardPadding()` when focused. Thus a changing tab-scene inset no longer directly moves the dock.

The final viewport height could also change independently as UIKit completes tab hiding. With no Xcode/iPhone runtime access in this execution path, **the source evidence is insufficient to assert that first-frame screen-space Y is stable**. Do not promote this candidate to a verified visual fix until both contributions are measured on an iPhone.

## Exact file ownership and protected invariants

- `LoggingModal.tsx`: reuse its pre-existing root-provider `insets.bottom` once; pass it into the dock; do not change food states, camera/voice/Scan/Ask, review, Search pages, `KeyboardAvoidingView`, or its single `flex:1` content viewport.
- `BottomTaskDockTransition.tsx`: keep one transparent absolute View and 48pt minimum, native controls and 17pt screen-gutter system; remove **only** its second tab-scene safe-area read. No new wrapper, material, animation, hard footer or additional keyboard padding.
- `taskDockGeometry.ts` and `safeAreaGeometry.ts`: **unchanged**. Unfocused rest is still `max(0, physicalBottomInset - spacing.screen)`, which is 17pt when the physical inset is 34pt. Focused gap remains 16pt regardless of safe-area source.
- `Shell.tsx`: **unchanged**, including `fullScreenTask?0` bottom padding and content-only scroll clearance. `app/(main)/_layout.ios.tsx` and `modalChromeVisibility.ts`: **unchanged**, preserving the genuine SF Plus Search role and one native tab hide owner.
- `/log` and `/log-entry` continue using the same `LogFoodScreen` and `LoggingProvider`. Library, Logs, Insights, FixedModal, Calendar, buttons, styling, and business logic are untouched.

## Rejected approaches

No timeout, idle callback, `requestAnimationFrame`, delayed opacity reveal, transform/translation, extra absolute layer, backing strip, keyboard-parent anchoring, speculative fixed safe-area number, nor changing settled bottom/side margins. Do not equate a static expression with proof of a no-jump native transition.

## Source checks and open runtime gates

Source regression checks now enforce root-provider-to-dock prop ownership, forbid tab-scene `useSafeAreaInsets` in the dock, preserve its absolute/transparent structure, 48pt controls, 16pt focused gap, scroll-behind and NativeTabs role/visibility ownership. Existing safe-area arithmetic tests still cover 0–47pt physical insets, and a dedicated negative test models changing tab-scene inset values that must not become dock inputs. `ios:doctor` uses the same updated source contract.

**Source QA is not device QA.** On an actual iPhone, record for the first visible frame and settled frame: dock screen-space Y, root physical bottom inset, native tab-scene inset, KAV inner viewport height, native tab hidden state, inputFocused and dock bottom. Compare native Plus entry, Logs → Add Food (/log-entry), close/reopen, light/dark, focused keyboard open/close, both Search pages, scan/photo/mic/Ask, and scrolling underneath. Preserve the exact settled Y and measure the 16pt keyboard gap. If any jump remains, investigate native viewport resize separately; do not hide it with an animation.

**Acceptance state:** SOURCE CANDIDATE; Xcode compile, installed iPhone rendering, initial-frame stability, accessibility, and user approval **PENDING**.
