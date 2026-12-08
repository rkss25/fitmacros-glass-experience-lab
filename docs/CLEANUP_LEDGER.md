> **08 DEC 2026 — Canonical QuickSearch.** Log Food and all Library categories now share one glass search dock and inline speech owner. Separate active session, native keyboard presentation and recording state; editable transcript requires an explicit Ask to interpret food. Retire duplicate dock/voice modal only; keep standalone search and existing domain/presentation owners. Source delivery; dependency-backed checks and device acceptance remain open. [Decision and acceptance checklist](IOS_CANONICAL_QUICK_SEARCH_2026_12_08.md).

> **25 NOV 2026 — GLOBAL NATIVE iOS MODAL CURVATURE (MANDATORY POLICY; BLOCKED IMPLEMENTATION).** All four outer corners of standard/immersive/compact FixedModal and every floating modal role must follow Apple's native adaptive geometry at the actual surface boundary. FixedModal keeps zero exterior side/bottom padding; floating insets and all existing geometry, native material, layout, motion and behavior stay intact. Shared presenter ownership is not proof of a matching visible contour. Existing safe-area radius proxies are unresolved migration debt. No device-radius estimates, private APIs, synthetic masks or competing presenters; native integration changes requiring a new bridge or dependency modification need separate explicit approval. See [evidence, owner map and validation gates](IOS_GLOBAL_MODAL_CURVATURE_FEASIBILITY_2026_11_25.md). Theme, color and chart work remains paused.

> **ACTIVE 16 NOVEMBER 2026 — iOS-ONLY native hybrid authority.** This source follows `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, `CANONICAL_SHARED_COMPONENT_REGISTRY.md`, `IMPLEMENTATION_PRESERVATION_REGISTER.md`, and the source-evidence ledger `IOS_ONLY_SHARED_COMPONENT_IMPLEMENTATION_LEDGER_2026-11-16.md`. Android/web/PWA UI and fallback visual parity work are superseded and retired from active Lab scope; nonvisual shared data/business code, Expo/Metro/native linking and original behavior must be preserved. Native tabs are Logs | Insights | Library plus system-prominent Plus, and Simulator is under Insights. General SwiftUI calendar, Logs-only weekly navigation and native DOB wheel are separate owners. Contextual glass, bottom floating glass and fixed non-glass are distinct semantic modal roles; accent Check/Today are native glass, not matte. A published Git commit is NOT Swift compilation, iPhone installation, native gesture QA or user approval. The former `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is a historical reference where it conflicts with this authority. Workflow A guarded main, no force push; verify real build and device behavior before marking acceptance.

> **CURRENT 13 NOV 2026 NEW CORRECTIVE SOURCE AUTHORITY:** Phases 1–6 have a combined source checkpoint: Apple-owned five-position native tab bar, shared headers/menu/calendar/fixed-modal/forms/confirmation, native day-grid/accessible controls and premium fallback. Reject obsolete four+detached Plus assertions as historical; retain their chronology only. The implementation remains **UNTESTED on a rebuilt iPhone** and needs the 36-finding integrated screenshot/device/user acceptance campaign. [Phase 4–6 source completion](IOS_NATIVE_CORRECTIVE_PHASES4_TO6_2026-11-13.md) · [36-ID acceptance ledger](IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md).

## 13 November 2026 — Post-Phase-6 visual inconsistency source corrections
**Latest SOURCE checkpoint:** [12-finding independent design/consumer source audit](POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), pinned from `cf99c9a90422c444ca1930cdfbad262a21aa1a72`. User's latest four mobile web screenshots and feedback supersede prior premature closure statements: shared contextual menus have no unsectioned row dividers, text-only actions have one opacity-only `MatteAction kind="text"` role, grouped list chevrons stay legible, and fallback month/year uses a shared vertical snap wheel with no keyboard. Native Library menu action glyphs reuse the exact category Lucide icons within SwiftUI `Menu`, subject to **real iPhone verification**. Popup estimates use one owner; Go To Date resets browsing on re-open/Today. Unused `NativeHeaderMenu.tsx` wrapper retired, relevant stale tests reconciled. Native Swift compile, browser/device interaction, screenshot consistency, app/browser suites and user acceptance are **NOT TESTED**. Continue the integrated acceptance campaign with original UI-001–UI-041 and new C01–C12; do not claim resolved by source/build alone.

## 13 November 2026 — Phase 6 final source cleanup manifest
- **Retire dormant duplicate renderers** `src/ui/MoreSheet.ios.tsx`, `src/ui/MoreSheet.tsx`. No active app route imports them; `app/more.tsx` is a legacy redirect and `app/settings-hub.tsx` currently renders `NativeGroupedList.ios.tsx` / shared `MoreSheetContent.tsx` and fallback grouped page. Preserve the navigation destination dataset and historical Git source.
- **Unified functional confirmation safety**: `ConfirmationActions.tsx` uses existing `createSubmissionGate` with a new gate each visible opening; Clear Day/Delete/Discard now communicate visibility from their existing dialog. Do not create new Alert or a second modal family.
- **Retired nine obsolete exploratory source-visual tests only**: `iosGlassRestorationContract`, `iosNativeFoodNomsParityFollowup`, `iosFixedModalFloatingPickerAndSelectorContract`, `iosNativePhase4Contract`, `nativeGlassContract`, `nativeAccentCheckAndSheetBridgeContract`, `nativeFixedModalNeutralActionsContract`, `nativeUIKitBottomChromeIntegrationContract`, `nativeMoreSheetContract`.
- **Migrated assertions inside retained mixed files**: `approvedTenDeliverablesContract`, `iosNativeEnhancementContract`, `nativeFloatingMenusAndHeaderMorphContract`, `nativeGlassLibraryCorrection`, `modalActionDeduplicationContract`, `modalCornerAndThemeGeometryContract`, `nativeFullGlassCampaignContract`, `recoveryGovernanceContract`, `repositoryHealthFollowup`, `darkElevationContract`, `iosDetachedPlusAndModalGeometryContract`. Preserve semantic/native/tab/domain/persistence math tests; remove only obsolete JSX string and historical optics assumptions.
- **Keep** math, 37 nutrient null/zero, copy/move source-log ID, stored historical diary edits, permissions, simulator A4, audio/camera guards, native tabs and native `FitmacrosCalendar` module.
- **Current full test and platform evidence**: NOT TESTED in GitHub-object source workflow. This is not a blanket claim that obsolete tests are all fixed. Original 41 UI IDs and 61-component historical inventory are tracked [here](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md).

## 12 November 2026 — Phase 5 interaction lifecycle consolidation
- **ADD** `src/ui/interactionLifecycle.ts`: one native AppState or web blur/visibility observer, replacing duplicate listeners in `usePressPop` and `useMattePress`.
- **ADD** `src/ui/transparencyPreference.ts`: one lazy native Reduce Transparency observer; `GlassSurface` re-exports `useReduceTransparency` for unchanged caller imports.
- **CORRECT** `Shell.tsx`: fixed hit targets for all five fallback navigation actions outside visual scale, touch cancellation, bounded scroll render updates; actual route/actions unchanged.
- **CORRECT** `ModalPresentation.tsx`: title-only popup gesture, measured placement before anchored popup appears, ref-owned close guard, dirty-sheet drag reset, capped fixed-modal header scroll updates.
- **CORRECT** `GlassSurface.tsx`: held-ref cancellation and non-glass child pointer pass-through to the RN Pressable; authentic iOS GlassView remains touch interactive.
- **CORRECT** `LoggingModal.tsx`: existing submission gate protects against duplicate food-log save activations while a sheet is closing; new opening resets the gate.
- **DELETE** `tests/app/nativePressRecoveryBatch1Contract.test.ts` because it hard-locked superseded halo/shine and per-control AppState listeners; its legitimate native navigation/dependency checks remain in independent tests.
- **KEEP** `tests/app/submissionGate.test.ts`, domain/data/ID/permission/business tests and native system ownership, all unchanged. No production, native module, dependency, asset, stored data or user feature removal.
- **SOURCE** finding vs measurable fps/gesture/device experience: see [Phase 5 evidence ledger](PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Real iOS/Android/browser/a11y performance remains NOT TESTED until campaign.

## 12 November 2026 — Phase 4 fallback optics cleanup
- **Delete** `src/ui/glassRimGeometry.ts`: its only production import in `GlassSurface` is removed; the obsolete geometry test had already been retired in Phase 3.
- **Delete from `GlassSurface.tsx`**: ReflectiveRim SVG and its gradients, web/dark centered halo strings and helper, unused fill/blur fields and inert shine/halo props. **Keep** real Apple `GlassView` and its platform gate.
- **Correct** `HeaderChrome.tsx`: remove web CSS blur/masks, use opaque theme-aware scroll concealment on web/PWA/Android; preserve iOS native glass branch. 
- **Correct** floating popup transitions: remove fallback spring tuples and use standard cubic timings, preserving the actual fallback anchored/no-scale menu.
- **Correct** `usePressPop.ts`/header: drop inert shine and glass-specific legacy timing; preserve simple everyday press and touch geometry.
- **Retire only stale visual optics assertions** in `nativeGlassContract`, `iosNativeEnhancementContract`, `nativeCorrectiveBatches23Contract`, `iosNativePhase2Contract`; functional/domain/native ownership tests remain. Additional legacy visual assertions await Phase 6 evidence-based test audit, not retroactive UI rollback.
- **No** native modules, assets, dependency changes, product data, Firebase, billing, or production work. Full evidence at [Phase 4 ledger](PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## 12 November 2026 — completed Phase 2/3 source consolidation cleanup
Created `motionPreference.ts` and migrated ordinary RN press/disclosure/modal/reorder consumers to its one Reduce Motion subscription; removed artificial matte dwell, kept immediate callbacks/touch cancellation; measured native modal field width; and grouped shared notifications. Retired `tests/app/glassRimGeometry.test.ts` and `tests/app/nativeDateAndMealScreenshotCorrective.test.ts` as specifically obsolete provisional UI appearance/source locks, while preserving functional meal/date and domain integrity tests. Updated selected stale focused contracts, not every historical provisional visual test. Other obsolete fallback optical source remains dependency-pinned for Phase 4, not indiscriminately deleted. No production, data, module, dependency or native system-Liquid-Glass change. See [source ledger](PHASE2_PHASE3_SOURCE_CONSOLIDATION_2026-11-12.md).

# Glass Lab - 11 November architectural cleanup and deletion ledger

## 12 November 2026 — shared ownership and fallback source increment
**Changed deliberately:** new `src/ui/ContextualMenu.tsx` owns compact popup silhouette/row geometry; `SharedList.tsx` owns grouped page lists. Existing consumers `Shell`, `FormDropdowns`, `MealChoiceField`, `MealSection` move to the contextual owner. Shared `usePressPop`/`useMattePress` callbacks dispatch without queued visual dwell; `GlassSurface` fallback is opaque premium depth rather than faux Apple rim/blur/halo. Header width uses ordinary timing. No domain/data/module/dependency/asset or production change. **Still open:** remaining consumer ownership, residual legacy helper exports pending dependency proof, Phase 5 measured reliability and Phase 6 final cleanup. No blanket deletion of tests or old exports.

**Master plan:** [native-first shared-experience audit](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md). **Baseline:** `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d`. Original complete files and test history remain retrievable from that Git commit. **Scope:** docs, agents/skills, governance/tests; NO app/src production UI code changes in Phase 0.

## Explicitly KEEP
`app/`, `src/`, native modules, assets, dependencies, demo data/domain, nutrition/simulator/persistence, five native tabs, native date/menu controls and real feature outcomes. Workflow A/B upstream skills remain byte-identical. All domain/functional/data/safety/permission tests stay unless individually proven obsolete. Dated original docs remain as history in Git; no branch/PR/Actions/production work.

## Retired because they lock experimental fallback appearance/motion (deletion manifest)
- `scripts/verify-ui-parity-contract.mjs` and `tests/ui-parity-contract.test.mjs` (UI regex guard coupling future work to current fake glass).
- `tests/app/fallbackHeaderInteractionPolish.test.ts`
- `tests/app/canonicalFeedbackLifecycle.test.ts`
- `tests/app/cornerAndSelectorParityContract.test.ts`
- `tests/app/crossPlatformParityBatch1Contract.test.ts`
- `tests/app/crossPlatformParityBatch2Contract.test.ts`
- `tests/app/approvedTouchOwners.test.ts`
- `tests/app/interactionConsistencyContract.test.ts`
- `tests/app/interactionRefinementContract.test.ts`
- `tests/app/matteActionContract.test.ts`
- `tests/app/matteLibraryPressGeometryContract.test.ts`
- `tests/app/recoveryMotionContract.test.ts`
- `tests/app/nativeFirstExperienceRecoveryContract.test.ts` (mixed source regex; functional checks elsewhere or future stable contracts)
- `tests/app/sharedFormTypographyContract.test.ts` (unapproved visual weight role)
- `tests/app/foodResultPresentationContract.test.ts` (temporary typographic presentation assertions)
- `tests/app/libraryIconAndFloatingPresetContract.test.ts` (mixed exploratory fallback floating preset assertions; stable icon mapping remains part of source and can be manually reviewed)
- `tests/browser/grouped-row-feedback.spec.ts`
- `tests/browser/chrome-motion-corrective.spec.ts` (mixed appearance spec; independent functional checks remain)
- `tests/browser/floating-navigation.spec.ts` (mixed appearance spec; core navigation smoke remains)
- `tests/browser/consistency-hardening.spec.ts` (primarily appearance/glass recovery; ordinary functional checks remain elsewhere)

**Decision:** these are tests of provisional *implementation technique*, not user-locked behavior. Their removal is authorized. Do not interpret deletion as acceptance of the existing fallback. `package.json` drops obsolete `parity:verify` / agent UI regex gate while retaining essential workflow, governance, domain/app, browser and build commands. The governance checker is narrowed to permanent safety and authoritative architecture rather than fallback optical constants.

## Document/skill dispositions
- REPLACE active contradictory root/engineering/shared UI/architecture/quality/status/decisions/handoff/preservation docs with one clear current authority. Original historical source retrievable from baseline Git revision.
- UPDATE all non-workflow skill instructions and all eight agent roles to route to the new policy. Two upstream workflow skills unchanged.
- ADD comprehensive [master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md).
- MARK older dated completion/correction narratives as historical evidence, not binding current fallback optics.
- PENDING source migration: `Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts`, `SharedList.tsx`, `MatteAction.tsx`, `useMattePress.ts`, `ModalPresentation.tsx`, native integration and consumers.

## Validation and rollback
Exact candidate/published SHA and actual executed gates belong in final delivery/handoff. Baseline Git commit is the rollback object; never force push. Native device, rendered browser, accessibility and user acceptance all pending until evidenced.

## 12 November 2026 — additional shared semantic implementation
Shared meal action ownership follow-up: canonical `mealActionModel.ts` removes two independently constructed Copy/Move/Delete callback tables from `MealSection`; both `NativeMealActionMenu` adapters now import the same action type. `textRoles`/`controlSizes` replace scattered repeated roles at initial consumers. `SelectionField` supports historical compact callers without rendering a smaller height. Touch cancellation added to icon and food rows. No speculative deletion of protected functional tests or native modules. More source-level consumer audit and final integrated acceptance still required.

> Phase 4 additional test hygiene: removed one stale 190ms glass timing assertion from the retained fixed-modal gesture test and retired the superseded native optical-regex test that demanded the old conditional syntax; native system role and functional tests remain separately protected.

**Phase 4 TypeScript corrective:** `LiquidPlusAction.ios.tsx` still referenced `usePressPop.shine` and `GlassSurface.shine` after the unused legacy effect was removed. Only these references were deleted; the authentic native SwiftUI button and unsupported-path ordinary press transform were preserved. Original Phase 4 deployment failed TypeScript on this issue; corrected deploy must be inspected independently.

**Phase 5 build-corrective:** Replaced closure-held React `closingRef`/visibility refs in floating gesture callbacks with `modalDismissGate.ts` generation controller, to comply with React hooks/refs lint and reliably ignore stale older exits; added pure behavior tests `tests/app/modalDismissGate.test.ts`. Moved `GlassSurface` transparency-hook reexport after all imports for import/first. First Phase 5 deployment had TypeScript PASS, ESLint FAIL; recheck the new exact-SHA deployment separately.
