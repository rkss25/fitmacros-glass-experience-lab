# fitmacros Glass Lab — Phase 2 native Liquid Glass, gesture and motion
**27 October 2026.** Workflow A. Initial base: `291d7f7c7fe324f8185b567717c4b3c15bd78d2f`.
**Status:** source candidate; physical iPhone testing deferred until the user's one combined verification campaign.

## Source corrections
- The canonical iOS-only `NativeScrubTabs.ios.tsx` selector now uses shared UI-thread `panActive` and `didPan` flags for gesture arbitration. Failed Pan recognizers that never activated no longer animate the indicator back over a successful Pressable tap. A completed drag retains a consumed marker until the next new touch; a second rapid tap while the spring is settling is permitted. Selection still commits only on gesture release.
- `HeaderChrome.tsx` now consults the existing shared `useReduceTransparency` hook before mounting native `GlassView`; no new material owner, artificial light tint or web/Android redesign is introduced.
- The `FloatingModal` shared owner applies a restrained 6-point native iOS vertical entrance and no entrance/exit scaling; web/Android retain their existing spring-and-scale behavior. This is source-directed motion restraint, **not** iPhone-approved timing.
- Updated old live-integration source contracts and added scoped negative/positive source assertions.

## Explicitly protected
Native bottom and metric selectors share one owner and remain flat at rest with native glass while moving when available. Hold previews remain intact. Non-iOS route transitions, indicator timing, press feedback, appearance and modal presentations remain untouched. No dependency, data, auth, backend, billing, camera, speech or release configuration changes.

## Final device acceptance, deferred
Physically drag between distant destinations and periods; interrupt a drag, do rapid taps during spring settling, hold long-press icon previews, and use VoiceOver, Reduce Motion and Reduce Transparency. Review native light glass over dark/light content and check scroll header. Check popup geometry and dismiss gestures. Capture failure videos and native warnings. Static code contracts are not runtime testing.
