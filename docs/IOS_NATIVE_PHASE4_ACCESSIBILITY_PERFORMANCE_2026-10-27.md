# fitmacros Glass Lab — Phase 4 native iOS accessibility and performance
**27 October 2026.** Workflow A. Parent `76f52f90f0205e10b2a123ac5ba1ef7921eb61e5`.
**Status:** source-level correction. Full physical iPhone verification is deliberately deferred to one consolidated campaign.

## Source changes and ownership
- `src/ui/Shell.tsx`: native-only 0–240pt saturation for JS scroll state so prolonged scrolling no longer triggers a full React page update every frame after header material/title/date transitions finish. Actual content scroll positions are untouched. Non-iOS is unchanged.
- `src/ui/ModalPresentation.tsx`: native-only scroll blur state saturates at the original 24pt optical travel; `Animated.Value` still receives the complete scroll offset and title motion is unchanged. Non-iOS keeps raw scroll values and feedback.
- `src/ui/NativeScrubTabs.ios.tsx`: the native selector's compact single-line captions may shrink modestly to fit width; full names and selected-state remain accessible to VoiceOver, with hints describing drag and activation.
- `tests/app/iosNativePhase4Contract.test.ts`: focused positive and negative source assertions.

## Protected behavior
No web, mobile-web, PWA or Android appearance/animation change; no sheet heights, new glass style, nutrition/data changes, Firebase, packages, build configuration or production modification.

## Deferred device acceptance
VoiceOver after drag and repeated rapid taps, large Dynamic Type, Reduce Motion and Reduce Transparency, real light/dark appearance, screen-edge overflow, 44pt actions, keyboard plus FixedModal geometry, iPhone performance frame traces, and no new accessibility/console warnings. Static assertions are not device PASS.
