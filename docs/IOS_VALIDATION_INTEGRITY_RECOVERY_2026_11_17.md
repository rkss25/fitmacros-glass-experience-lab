# iOS validation integrity recovery — 17 November 2026

**Repository:** `rkss25/fitmacros-glass-experience-lab`  
**Base:** `52aa9b722ce9906a68461dcd10963fe021466eaf`  
**Scope:** Source-contract tests and governance validators only. No application UI, Swift, data, navigation or native dependencies are modified by this recovery.

## Why this correction is required

A post-delivery audit found source-level validation asserting historical implementations removed under the current iOS-only decisions. Those assertions could fail on an intentional current implementation, or encourage reintroducing retired components merely to appease a test.

- The approved bottom Plus is `NativeTabs.Trigger name="log" role="search"` with an SF `plus`. The old `prominent` attribute and `app/(main)/log.tsx` route were retired.
- `/log` and `/log-entry` both re-export `src/ui/LogFoodScreen.tsx`, and the `/log` tab layout uses `Slot`, not a second SearchBar.
- Go to Date must update the date without dismissing; only its explicit close control dismisses it.
- Library secondary actions now use `PageHeader.actionGroup` and the shared native header. Category empty states use a shared `ListEmptyState`, flexible centering and the shared `SearchField`.
- Metrics and Insights both use `SegmentedTabs` as the canonical consumer interface, delegating to `NativePeriodTabs` on iOS.
- Notifications now has a full-page `NativeGroupedList`; the old `NotificationSettingsSheet` expectation was obsolete.
- The month/year picker is the native SwiftUI `CombinedMonthYearWheel` with `FlatWheelColumn`, not the retired UIKit `UIPickerView` or an old hard-coded 292-point height.
- Android speech source was intentionally retired from the iOS-only lab. Speech validation must cover the retained iOS recognizer instead.

## Corrected validation ownership

1. `scripts/verify-ios-only-source.mjs`: current native routes, Plus, header grouping, grouped-list consumers and calendar wheel implementation.
2. `scripts/verify-governance-consistency.mjs`: Search-role Plus and shared Log Food route invariants, retaining existing governance and workflow protections.
3. Focused `tests/app/` source contracts: current Library, native tabs, Go to Date, modal, Settings and voice semantics.
4. `tests/app/sourceReferenceIntegrity.test.ts`: fail fast if contract tests introduce direct reads of deleted repository files. Absence checks via `existsSync` remain valid.

## Preservation and remaining audit findings

Do not change Logs/Plus design, food logging, Library editor or persistence, Simulator, the original native header/menu renderer, native grouped-list geometry, or modal implementation in this validation-only correction.

The broader audit's **unresolved implementation findings** remain separate: potential native SwiftUI Menu icon extraction limitations; iPhone verification of Library top spacing and empty states; independent native List scroll/header-progress coordination; conditional React Native iOS header fallback; empty-state Create accessibility naming; documentation consumer inventory drift. Correcting test expectations does not mean those issues are fixed or accepted.

## Verification gates — evidence classification

- **Source structure and detached candidate comparison:** inspect actual old/new assertions against the pinned source and confirm only validators, tests and this note change.
- **Executable checks:** `npm ci`, `npm run agents:verify`, `npm run ios:doctor`, `npm run test:app`, `npm run typecheck`, `npm run lint`, `npm run validate` must run in a complete Node+dependencies checkout. The existing `validate` pipeline already invokes typecheck, lint, `test:app`, and `expo:deps:check` through `verify-platform-gates.mjs`. **None are claimed passed if not actually executed.**
- **Native evidence:** Xcode/Pods build, installation, visual screenshots, VoiceOver, menu icons and gestures are **PENDING** and not covered by these source contracts.
- GitHub/Vercel (retired from active iOS deployment) is not a substitute for iOS test evidence.

Never alter approved application behavior to satisfy a test written for a superseded state. If an executable check fails, inspect the actual failure and fix either the genuine product defect or the stale assertion, without masking the failure.
