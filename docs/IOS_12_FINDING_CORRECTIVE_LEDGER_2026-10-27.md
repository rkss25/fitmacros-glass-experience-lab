# Native iOS / Repository Health — 12-Finding Corrective Ledger

**Date:** 2026-10-27. **Ticket:** user-authorized F01–F12 corrective campaign.
**Pinned source:** `52525586f2b4389231c4960ce0faeb85d4319b0f`, tree `15316b4a7907d51d5f35b78bbcf70f4383005b1a`.
**Delivery:** canonical Workflow A (one detached Git candidate, one guarded non-force publication only). Workflow A/B files, GitHub Actions policy and `fitmacros-prod` are **not changed**.

## Phase 0 — Independent source disposition

These are **source-only** decisions, not device acceptance. Status labels denote the exact extent of evidence.

| ID | Finding / evidence | Canonical owner | Disposition / corrective approach | Verification still open |
|---|---|---|---|---|
| F01 | Copy dispatched directly before state could commit; Move had `savePending` ref | `MealDestinationSheet` / `submissionGate`; diary callback in `app/today.tsx` | **SOURCE CORRECTED.** A single synchronous gate covers both Copy and Move. Pending and completed submissions cannot replay; failures release for retry; a fresh dialog creates a fresh gate. Preserve legitimate later Copy, original IDs/null nutrition for Move and fresh IDs for Copy. | Full screen/storage integration on iOS and other platforms |
| F02 | Permission-generation cancellation existed, but `startVoice` abort/restarted immediately without waiting for native end; old events have no session IDs | `NativeSpeech.ios.ts` | **SOURCE HARDENED / DEVICE UNVERIFIED.** One explicit phase ref, latest-request generation, queued latest restart while native stop is in progress, `end` event reconciliation, `getStateAsync` idle check and background cancellation. Browser recognizer untouched. | Physical mic/speech, late events, repeat retry/deny/background |
| F03 | Most prior tests are regex/source presence assertions, not behavior | `tests/app` | **PARTIAL.** Added behavioural tests for one-shot submission, concurrent pending operation, failure/retry and new dialog. Additional structural boundary tests remain static, explicitly not end-to-end. No new framework or CI. | Full app test suite, real gesture, native mock/instrumentation |
| F04 | Native selector already has UI-thread `Pan`, `panActive`, `didPan`, `lastCommitted`, selected prop and React state | `NativeScrubTabs.ios.tsx` | **ALREADY PARTIALLY ADDRESSED.** Live single owner preserved; avoid speculative major gesture-state rewrite without reproducible failing gesture or device trace. Material ownership consolidated in F09. | Gesture interruption/race/reverse/external selection and Reduce Motion on phone |
| F05 | Pilot duplicated `ScrubSelector` Pan, snapping and material behavior | `NativeGlassPilot.ios.tsx` | **SOURCE CORRECTED.** Pilot now imports actual `NativeScrubTabs`; keeps its independent *diagnostic screen*, Regular/Clear choice and action hold demo, without a second selector implementation. | Physical pilot material comparisons |
| F06 | FixedModal uses UIKit `onDismiss`; outgoing More is native-dismissal based. Return-to-More still uses 230ms assumption following router back | `Shell`, `ModalPresentation` | **PARTIAL / DEVICE-BLOCKED.** Preserve native modal taxonomy, 90%-iOS/95%-others, calendar 42 cells and documented return timer until real transition-end owner is proven accessible above the stack. Do not replace with another guessed timer or unreliable path observer. | Real iOS return transition / lifecycle and interrupted dismissals |
| F07 | Native camera had duplicate-invocation refs, but a previous photo/gallery/system-camera request could deliver after close, mode change or restart; app resume also restarted preview while picker active | `CameraCapture` | **SOURCE HARDENED / DEVICE UNVERIFIED.** Mounted flag and session-generation invalidation guard result callbacks and errors; skip redundant app-resume restart during an active picker; keep retry/system-camera/live preview/Photo/Barcode. No web/API redesign. | Live preview and permissions on signed iPhone; camera error logs |
| F08 | `ios/Podfile.lock` exists; no tracked JavaScript npm/yarn/pnpm lockfile at this checkpoint | dependency manifests | **OPEN (REPRODUCIBILITY BLOCKER).** Do not fabricate resolved dependency tree or change approved installation/release commands. Canonical environment must generate a real exact lockfile with registry access and verify SDK 57 pairing before accepting this gate. No arbitrary library upgrades. | Real `npm install`/lockfile generation and `expo:deps:check` in approved execution environment |
| F09 | `SlidingSelectionFill` and native selector each encoded overlapping native glass/material choices | `GlassSurface` | **SOURCE CORRECTED.** One `SlidingSelectionFill` owns genuine native Liquid Glass, fallback and material variant. Live selector and pilot pass their motion/Regular-or-Clear choice through it. Flat at rest and non-iOS fallback unchanged. | Actual light/dark optical appearance |
| F10 | Source had iOS scroll/header saturation (240px/24px) added in earlier phases | `Shell`, `ModalPresentation` | **ALREADY PARTIALLY ADDRESSED.** Do not infer frame-rate gain from source; no unproven micro-optimization added. | Xcode Instruments/physical scrolling profile |
| F11 | Current build plugin globally sets `ENABLE_USER_SCRIPT_SANDBOXING=NO` and reparents an embedded-framework signing phase; workaround necessity may be environmental | iOS plugin, prepare script, signing script | **DEVICE/BUILD-BLOCKED.** Preserve working signing, iOS project and Pods configuration; narrowing sandboxing without reproducible build evidence could break the user's accepted native install. Do not run destructive prebuild or touch workflow skills. | Repeat full signed Debug/Release/Xcode build, inspect final signing before changes |
| F12 | Native tab has VoiceOver role/label/selected state; fixed presentation and native accessibility fallback previously added | native UI component owners | **PARTIAL / DEVICE-UNVERIFIED.** Preserve existing labels and selected states. No speculative visual changes or untested focus behavior. | VoiceOver, Dynamic Type, Reduce Motion, Reduce Transparency, focus and touch size audit on real iPhone |

## Source changes and protected consumers

- F01: `src/ui/MealDestinationSheet.tsx`, new `src/ui/submissionGate.ts`, behavioural `tests/app/submissionGate.test.ts`.
- F02: `src/ui/NativeSpeech.ios.ts` — native module only. `LoggingModal.tsx` retains the browser Web Speech path and existing native adapter call.
- F05/F09: `src/ui/NativeScrubTabs.ios.tsx`, its non-iOS type-only counterpart, `src/ui/native/NativeGlassPilot.ios.tsx`, `src/ui/GlassSurface.tsx`. Live iOS selector geometry/motion and actual destinations unchanged; pilot still tests alternative materials. `SlidingSelectionFill` still returns matte outside eligible iOS movement.
- F07: `src/ui/CameraCapture.tsx` — iOS request lifecycle. Existing gallery/system camera and barcode controls retained.
- Tests: targeted behavioural and static negative guards updated to reflect the **actual** canonical implementation, without weakening tests to force green.
- No edits to Workflow A, Workflow B, governance/agent skills, production Firebase, nutrition calculations, demos, network integration, native signing or GitHub Actions.

## Validation evidence and limits

- **Executed, narrow algorithm tests:** Four Node 22 `node --experimental-strip-types --test` tests passed in an isolated temporary mirror of `submissionGate.ts` (with only the import specifier adjusted for native Node resolution). This is not `npm run test:app` on a checked-out repository and cannot prove the UI/storage integration.
- **Source safeguards:** Exact pinned Git blobs and candidate changed-file inventory are verified prior to publication. These are source assertions, not device simulation.
- **Not executed here:** `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run data:verify`, `npm run expo:deps:check`, browser/PWA/Android and Xcode/simulator/device test. Existing Vercel deployment only provides its declared web-build evidence after GitHub publication; it must not be called native QA.
- **Known non-closed risks:** F06 timing assumption, F08 lack of JS lock, F11 native workaround compatibility, prior Widget Manager native crash, black-camera preview, speech event provenance and gesture/accessibility acceptance.

## Remaining practical sequencing without changing either workflow

1. **Source QA gate:** Verify candidate and Vercel typecheck/lint/web build. Any actual mandatory compile/lint error needs correction; a Ready web deployment cannot establish iOS runtime.
2. **Approved local native gate:** From the user's existing Mac checkout after preserving local uncommitted state, fast-forward to the published SHA; run existing `test:app`, `expo:deps:check`, iOS Pod preparation and Xcode signed Release. Only there can a reproducible npm lockfile be produced/verified. Do not regenerate native project or modify signing without evidence.
3. **One consolidated device session:** Copy/Move repeated taps and retries, swipe/drag selectors, pilot Regular/Clear light glass, More return, quick modal reopen, camera gallery/preview across mode/background, microphone permission cancellation/rapid retry, Widget Manager crash, accessibility, Dynamic Type and scroll performance.
4. **Independent code review:** Challenge cancellation edge cases, tests, duplicate state, iOS-only imports and full platform diffs before assigning native acceptance.

**Quality judgment (provisional and source scoped):** Shared ownership improved by removal of one duplicated gesture/material path and correction of two asynchronous flows. A meaningful full repository/native score cannot be regraded from those checks alone. **Final gate: CONDITIONAL SOURCE DELIVERY, NATIVE ACCEPTANCE OPEN** (not a runtime PASS). The pending F06/F08/F11 findings are not silently reclassified as fixed.

## Post-publication lint correction record

The initial Git-linked Vercel build for commit `51b3492e3478166e52dcf2bbb4be528370962de2` **FAILED lint** (TypeScript passed): strict React hooks exhaustive-deps warns about incrementing mutable refs directly inside cleanup closures. The next scoped correction replaces direct cleanup ref mutation with stable `useCallback` invalidation functions in `CameraCapture.tsx` and `NativeSpeech.ios.ts`, retaining cancellation semantics and existing platform boundaries. The new commit's build result must be checked independently; never relabel the failed initial build PASS.

### Strict compiler follow-up

The next deployment (commit `6b71bfa233809af5fa1f5b5e6a06d4a41cf12bbb`) passed TypeScript but identified remaining `react-hooks/immutability` errors in the camera module: direct `session.current++` mutations elsewhere after the ref had been captured by the new stable helper. All camera session invalidations now go through the single `invalidateSession` callback, with appropriate effect dependencies; no lint bypass or extra state owner was introduced. Build status remains independently pending on the following corrective SHA.
