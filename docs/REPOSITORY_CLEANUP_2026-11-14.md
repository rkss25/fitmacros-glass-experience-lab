# Repository cleanup and engineering hardening — 14 November 2026

**Repository:** rkss25/fitmacros-glass-experience-lab  
**Pinned base:** `13aafb998331cc7fb11a8363ac56fde060b574ad`  
**Scope:** Native iOS-only source/legacy cleanup; no active feature rewrite and no production changes.  
**Evidence:** GitHub pinned source/tree review, static import/consumer classification, exact candidate Git diff. This environment cannot run the complete npm/Expo/Xcode project; unexecuted gates are not PASS.

## Verified baseline and classification

The pinned tree has **468 tracked blobs**: 116 `src/`, 25 `app/`, 66 `tests/`, 153 `docs/`, 35 `ios/`, 28 `.agents/` and the remaining assets/config/scripts. The repository preserves 8 agents, 20 canonical skills and the original Workflow A/B skill hashes.

- **KEEP:** active Expo Router and three native tabs + Plus, source-domain nutrition/persistence/37 nutrients, meal/logging/Copy/Move/Copy Day, native calendar Swift module and podspec, camera/barcode/voice, Simulator/calculations/PDF, settings, deep links, Xcode assets/Podfile.lock and Vercel ignore guard.
- **CONSOLIDATE:** repeated contradictory chronology in active instructions. Existing active versions are archived; concise authority/owner/quality/handoff files replace them.
- **RETIRE (source-isolated):** detached Plus family and its unused visual wrapper chain, retired generic weekly strip, date grid/wheel, obsolete swipe helper, and obsolete web E2E scaffolding.
- **RETIRE (tests):** source-shape visual/fallback/phase-checkpoint suites not in the supported iOS functional gate and locking superseded UI internals.
- **CORRECT:** stale governance tests assuming a five-tab route and a deleted Vercel deployment checker; keep actual workflow/governance tests.
- **PENDING VALIDATION:** installed Expo module discovery, CocoaPods lock regeneration, iOS Host intrinsic sizing, native headers/sheets/feedback, retained generic resolver helpers, camera/voice lifecycle, device accessibility/performance.

## Exact source retirement ledger

| Retired paths | Why | Preserved owner / verification |
| --- | --- | --- |
| `src/ui/LiquidAccentAction.tsx`, `src/ui/LiquidAccentAction.ios.tsx`, `src/ui/LiquidPlusAction.tsx`, `src/ui/LiquidPlusAction.ios.tsx`, `src/ui/NativeDetachedLogAction.tsx`, `src/ui/NativeDetachedLogAction.ios.tsx` | Closed legacy detached-Plus import island; no active app/root imports found. | Apple `NativeTabs.Trigger name="log" prominent` remains in `app/(main)/_layout.ios.tsx`; existing full-screen LoggingProvider retained. Source graph only, iPhone NOT TESTED. |
| `src/ui/DateCalendarFallback.tsx`, `src/ui/MonthYearWheelPicker.tsx` | Old handcrafted month/year/date UI has no supported rendering target. | `DateCalendar.ios.tsx` retains native Apple pickers with `DateCalendar.types.ts` holding the shared contract; generic `DateCalendar.tsx` is a compile-time-only guard. Swift link NOT TESTED. |
| `src/ui/weekSwipe.ts` | Only used by retired generic date-strip and its legacy test; native compact DatePicker has no custom swipe controller. | `DayCarousel.ios.tsx` retained unchanged. |
| `tests/e2e/app.spec.ts` | Browser-only E2E references `../browser/support/fixtures`, absent from pinned tree; web/PWA tests are outside current iOS scope. | iOS domain/governance test commands preserved. |
| `@playwright/test`, `serve` dev dependencies | No active E2E/server script after browser test removal. | Expo/React Native/native dependencies unchanged. Dependency install NOT TESTED. |

**TypeScript resolution:** generic `DayCarousel.tsx` and `PeriodNavPill.tsx` retain identical callable signatures but now throw when accidentally executed. They no longer contain unapproved RN UI/physics; iOS still resolves sibling `.ios.tsx` implementations. `DateCalendar.types.ts` separates the ISO calendar props from the deleted fallback renderer. Static type/Metro resolution remains NOT TESTED until local validation.

## Historical visual and checkpoint tests retired

The following `tests/app/` files were specifically classified as obsolete source-pattern/UI-geometry/history assertions, rather than genuine executed device acceptance:

- `approvedTenDeliverablesContract.test.ts`, `blueAccentContract.test.ts`, `canonicalMealSelectorContract.test.ts`, `copyDayNativeCalendarFocusedContract.test.ts`, `darkElevationContract.test.ts`, `developmentCompletionVoiceAndResourcesContract.test.ts`, `fixedModalViewportContract.test.ts`.
- `iosDetachedPlusAndModalGeometryContract.test.ts`, `iosNativeEnhancementContract.test.ts`, `iosNativePhase1Contract.test.ts`, `iosNativePhase2Contract.test.ts`, `iosNativePhase3Contract.test.ts`, `iosNativePhase5Contract.test.ts`, `iosNativeRecoveryContract.test.ts`.
- `mainShortcutContract.test.ts`, `metricDetailLayoutContract.test.ts`, `modalActionDeduplicationContract.test.ts`, `modalCornerAndThemeGeometryContract.test.ts`, `modalOwnershipNovember3.test.ts`.
- `nativeCorrectiveBatches23Contract.test.ts`, `nativeSystemTabsProductionContract.test.ts`, `nativeFloatingMenusAndHeaderMorphContract.test.ts`, `nativeFullGlassCampaignContract.test.ts`, `nativeGlassLibraryCorrection.test.ts`, `nativeGlassLiveIntegrationContract.test.ts`, `nativeIosFirstOwnershipContract.test.ts`, `nativeLintRecoveryContract.test.ts`.
- `recoveryGovernanceContract.test.ts`, `repositoryHealthFollowup.test.ts`, `retrospectiveOwnershipGate.test.ts`, `weekSwipe.test.ts`.

The retired `nativeSystemTabsProductionContract.test.ts` specifically asserted obsolete generic `<Slot/>`, synthetic segment font-weight styling and the deleted `LiquidPlusAction` source; it was not an iOS runtime test.

Each is recoverable from the pinned Git history. Several were already inconsistent with current Apple system defaults, no longer exercised by `test:ios:core`, and/or directly referenced deleted fallback implementations. No replacement UI-shape snapshots are added.

**Retain:** actual domain, math, persistent diary, mealBulk, scenario/report, serving, submission gate, calendar math, widget, choice-preset, header registration, native tap reliability and governance/workflow tests. The eight `test:ios:core` entries and `npm test` governance entry remain unchanged. Their outcome is NOT TESTED here.

## Governing instructions and test-harness correction

- Preserve historical active-doc bodies in `docs/archive/*_PRE_CLEANUP_2026-11-14.md`; replace confusing active versions with concise current policy/owner/status/quality/handoff documentation.
- Do **not** change either upstream workflow skill. Normalize current directives in all eight existing agent roles to native iOS only, without changing their required section contracts. Correct legacy cross-platform role/QA/release instructions; retain historic 11 November provenance as explicitly superseded. Normalize relevant editable skill headers and active procedures from ambiguous `LATEST USER-APPROVED` and four-tab/fallback claims to current Apple-standard policy. Keep exactly eight role files and twenty canonical skill directories.
- `tests/governance-consistency.test.mjs`: mutate the actually existing `library` tab rather than removed `outlook`, and expect current governance error messages.
- `tests/harness.test.mjs`: remove the Vercel deployment-validator test pointing to a nonexistent script; keep live frontmatter, workflow, entrypoint tests.
- `package.json` drops unused Playwright/server dev tooling, but retains all Expo and native dependencies; `vercel.json` continues to **ignore** deployments.


**Governance drift independently detected during candidate review:** Eight canonical role files still described the prior web/Android scope and a four-destination-plus-detached-Plus UX. Active role directions and the iOS-focused adaptive, Liquid Glass, design, HIG, accessibility, cleanup and TypeScript skill procedures were reconciled. Original role/skill versions remain recoverable via the immutable base commit. Neither upstream Workflow A/B skill was edited.

## Preservation and source inspection evidence

All active app routes, logged record-ID/ISO dates, nutrition/domain/data files, native calendar Swift and podspec, native tabs, existing camera/voice flows, Simulator computation and export remain unchanged. Cleaned generic resolver files deliberately fail closed on an unsupported platform rather than silently render a replacement UI.

The source review located the only production imports for the retired helper chain within that same chain. Candidate review must confirm every deleted path is absent from remaining active imports and kept tests; this is a static source check, **not** proof that all runtime behavior is preserved. Do not manually rewrite `ios/Podfile.lock` or delete unvalidated iOS assets.

## Open P1/P2 and actual acceptance gates

The previously classified native P1 blockers remain: calendar autolinking/CocoaPods, Shell/header native-toolbar ownership, ModalPresentation native-sheet ownership, and RN/native feedback arbitration. P2 include keyboard and safe-area coordination, SwiftUI Host intrinsic sizing, date bounds/time zones, VoiceOver/Dynamic Type, and scroll performance. See [native engineering audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).

| Evidence category | Status for this cleanup |
| --- | --- |
| GitHub SHA/tree inventory and source-graph review | SOURCE INSPECTED |
| Complete candidate Git comparison and changed-file review | Required before publication; exact result in the published commit |
| Modified source syntax/JSON and document relative-link checks | Static checks available only |
| `npm run typecheck`, `npm run lint`, `npm test`, functional suite, `npm run ios:bundle` | NOT TESTED (private repository cannot be cloned into execution environment) |
| `npm run ios:prepare` / CocoaPods / native module linking | NOT TESTED |
| Swift/Xcode compilation, iPhone/VoiceOver, performance, user visual acceptance | NOT TESTED / PENDING |

Do not call this app production-ready or the native experience finished. The objective of this delivery is reduced dead-source/test and governing-document debt, not premature native UI approval.
