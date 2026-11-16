> **16 NOVEMBER 2026 — PHASES 4–8 NATIVE iOS SOURCE CANDIDATE.** The shared `FixedModal` now selects a SwiftUI system BottomSheet on iOS while preserving its RN editor contracts; contextual/bottom floating glass uses native UIKit presentation instead of stacked JavaScript entrance/drag effects; isolated Check/Today/camera/voice glass actions share the UIKit GlassView owner. Read [the source implementation and mandatory native evidence ledger](IOS_ONLY_PHASES_4_TO_8_IMPLEMENTATION_2026_11_16.md). **Source changes are not native build, installation, touch, accessibility or visual PASS.** The checked-in iOS Pods lock remains unverified for the new calendar. This note supersedes contradictory historical native-modal and duplicate-button claims below.

> **Current Phase 4 source status (12 November):** The 7 November entries below are historical, especially any claim that fallback 1.13x bloom/190ms glass imitation remains locked. The latest explicit user decision supersedes those optical rules. Phase 2/3 consolidated; Phase 4 fallback implementation documented in [new source ledger](PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md). Phases 5–6 and combined native/device/visual acceptance remain pending. This note does not alter historical evidence.

> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

# Glass Experience Lab — Development completion register

**Review date:** 7 November 2026. **Pinned implementation base:** `0eece205080db102de05a525ed3e21138a93a4f1` on `rkss25/fitmacros-glass-experience-lab/main`. Recheck live main on each subsequent phase.

**User sequencing:** finish all approved Lab development first, then run the consolidated full regression, browser, physical iOS/Android, accessibility and visual acceptance campaign. Small source/build safeguards still apply to every development release. This register does **not** authorize production features or imply platform/device PASS.

## Current implementation and protected baselines

| Area | Source owner(s) | Current status |
| --- | --- | --- |
| Native iOS 5-tab navigation and SwiftUI Liquid Glass header | `app/(main)/_layout.ios.tsx`, `src/ui/NativeAdaptiveHeader.ios.tsx` | Source present; preserve genuine OS material, physical-device gate deferred |
| Whole-capsule fallback header motion, 1–4 actions | `src/ui/Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts` | **User accepted 7 November**; locked, no redesign |
| Header-aligned FixedModal and calendar FloatingModal | `src/ui/ModalPresentation.tsx`, `headerMaterialMath.ts` | Source present; 44pt controls, 16/17pt clearance, title-owned drag; visual/device acceptance pending |
| Logs, diary copy/move/day tasks, nutrient totals | `app/(main)/today.tsx`, shared task/domain owners | Source present; domain/nutrient behavior preserved |
| Library, custom foods/recipes/meals | `app/(main)/library.tsx`, `PersonalLibraryEditor.tsx` | Source present; no product/domain change in this phase |
| Outlook scenarios and A4 PDF export | `app/(main)/outlook.tsx`, `app/simulator.tsx`, `src/ui/simulatorPdfExport.ts` | Source present; native PDF device gate pending |
| Voice Log — supported iOS | `src/ui/NativeSpeech.ios.ts` | Existing source preserved, native-device gate pending |
| Voice Log — browser | `src/ui/LoggingModal.tsx` browser SpeechRecognition path | Existing source preserved, browser support depends on browser |
| **Voice Log — Android** | **`src/ui/NativeSpeech.android.ts`**, `src/ui/LoggingModal.tsx` | **Source-complete this phase:** platform-native recognizer, permission check, serialized retries, stale-permission cancellation, cleanup; **native Android binary/device NOT TESTED** |
| **Pages / Help & Resources / About** | **`app/pages.tsx`, `app/resources.tsx`, `app/about.tsx`** | **Source-complete this phase:** functional in-app destinations/help, accurate local-demo boundaries, no fictional support or product links |
| Appearance explanatory copy | `app/appearance.tsx` | Updated to approved neutral light/black dark surfaces; no palette or behavior change |

## What was intentionally not introduced

- No new password/account, Firebase/cloud sync, payments, HealthKit/Health Connect, AI nutrition estimation, web support provider, legal policy or external support URL. Those are distinct production/approval decisions, not unfinished pieces of this isolated Lab.
- No UI redesign of the Voice composer: its final presentation/state transitions were not approved. The Android work reuses the current voice surface and food-review path.
- No change to native SwiftUI glass, accepted header motion, native tabs, modal geometry, calendar/date selector, food/diary data model, nutrition snapshots, app icons or theme accent.

## Release and pending work

This phase is an **implementation increment**, not declaration of full Lab feature-completeness or device QA. Complete any further concretely identified and user-approved Lab functionality before the final campaign; do not invent new screens to fill a phase. Investigate real source gaps against the latest approval before changing code.

Native Android recognizer availability and speech services vary by device. The existing `expo-speech-recognition` config plugin in `app.json` supplies Android speech visibility/permission setup; a new Android binary is required for runtime verification. Source assertions cannot validate permission prompts, real transcription, retry after native abort, Android backgrounding or speech availability. Native iOS/web paths must be regression-tested separately later.

**Final campaign remaining:** complete npm app/unit/parity suites, browser/PWA Playwright, compiled iOS/Android builds, real devices, screen readers, reduced motion/transparency, visual comparison of modals and accepted header, real camera/barcode, voice, PDF and demo persistence. Until executed, classify as **NOT TESTED / PENDING**.

See [current decisions](DECISIONS.md), [quality gates](QUALITY_GATES.md), [handoff](HANDOFF.md) and [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md).
