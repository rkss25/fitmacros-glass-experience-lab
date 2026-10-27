# fitmacros Glass Lab — Phase 3 iOS reliability hardening
**27 October 2026.** Workflow A. Parent `57561e06aa8e575a37d72d401bf2eb20710fbf4f`.
**Status:** source hardening only. One consolidated physical iPhone verification deferred by explicit user instruction.

## Scope and owners
- Widget Manager: repeated up/down moves of the same metric now replay the native moving-row highlight using row index. iOS continues direct keyed reorder, without FLIP/LayoutAnimation mixing; web/PWA/Android keep existing FLIP.
- CameraCapture: iOS synchronous guard refs prevent double photo capture, concurrent gallery pickers and repeated system-camera launch while a previous request is pending. Existing preview restart, native mount-error notice, on-resume reset, permissions and system-camera fallback are preserved. No automatic assertion that a blank view is repaired.
- NativeSpeech iOS adapter: generation-gates asynchronous permission resolution, preventing an old permission callback from starting speech after retry/cancel. Existing native speech callbacks and platform-specific use remain. **Late native recognition events cannot be reliably attributed to sessions without event identifiers; this remains a real-device verification issue.**
- Correct stale `iosNativeEnhancementContract` to assert current ownership of Reduce Motion by `NativeScrubTabs.ios.tsx` rather than the retired legacy provider listener. New scope-specific source tests.

## Explicitly still open
- Root cause of previously reported Widget Manager native crash requires Xcode exception details.
- Physical photo preview black frames and barcode/scan lifecycle require the user's device.
- Actual spoken transcripts, rapid stop/restart, denial recovery, and stale native-event sequencing require the user's device.
- This phase does not change product logic, curated food catalog, nutrients, backend, web/PWA/Android camera/voice behavior or dependencies.

## Consolidated iPhone acceptance
30+ Widget Manager directional reorders, repeated same row, save/reopen; open and close live camera ten times, photo capture double taps, gallery and system-camera fallback, barcode scanning and interruption; speech permissions, cancel/retry, transcript accuracy and no callbacks after dismiss. Capture Xcode stack and device recording for failures before signing off.
