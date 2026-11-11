# Glass Lab — Active handoff

**Date:** 7 November 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab` main. **Workflow A is the default**, GitHub direct; **Workflow B requires explicit user selection**. **Development-phase pinned starting main:** `0eece205080db102de05a525ed3e21138a93a4f1` (latest accepted header remains protected); re-pin live main on each future task.

## Required read order

1. [Agent entry](../AGENTS.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [current approved preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md).
2. [Current state](CURRENT_STATE.md), [decisions](DECISIONS.md), [quality gates](QUALITY_GATES.md), [cleanup ledger](CLEANUP_LEDGER.md), selected canonical skills.
3. Complete current affected source/consumers at pinned SHA and actual executable tests. Use dated docs only for provenance.

## Latest implemented source direction (not visually approved)

- Native iOS five tabs Logs/Insights/+/Outlook/Library, one system SwiftUI interactive glass header, and native date/Toggle selectors retained.
- FixedModal for Copy/Move/Copy Day aligns one point above measured header without hiding/unmounting it; Go to Date remains content-sized non-scrollable FloatingModal calendar.
- Shared 44pt modal X/Check target 16pt fallback/17pt native clearance, retaining original modal header heights, platform-specific shell corners, safe areas and title centering.
- Fallback floating and header-action region motion uses one usePressPop owner and shared 190ms feedback; native system glass motion is untouched, browser Share retains synchronous activation.
- FoodNoms neutral surfaces + fitmacros blue accent; domain/nutrition/copy snapshots stable. **These are source-level outcomes; user still needs to accept rendered visuals.**

## 6 November — latest whole-capsule fallback correction

**Pinned starting main:** `e1f6cb2d5b20706ab89ef3d82bbbbc693103dfee` (the previously verified governance cleanup). The older governance-only cleanup has completed and its historical evidence remains under `docs/GOVERNANCE_RECONCILIATION_2026-11-04.md`. This corrective implementation is separately user-authorized.

- Preserve the one native SwiftUI system-owned interactive glass capsule, native Menu, five native tabs, current route registration and all modal/date/theme/domain behavior. Do not replace native glass or modify `fitmacros-prod`.
- All fallback header configurations (one, two, three or four actions) grow one shared glass surface and all glyphs, halo/rim and whole-surface bloom. The visible material scales uniformly 1.13x outside its stable layout slot while 44pt action Pressables stay in a separate untransformed hit layer. The existing capsule width transition is unchanged; **no per-icon glow circles or 38pt wrappers**. Native supported iOS remains system-owned.
- Use existing `usePressPop`/190ms lifecycle. On route or material owner change cancel old feedback and deferred commands. Browser Share remains synchronous. Functional menu toggles prevent rapid-tap stale state; unavailable/reduced-transparency iOS joins the same RN fallback popup as web/Android while supported native iOS keeps its SwiftUI Menu.
- Source and browser tests guard whole-capsule growth/full-surface shine, stable 44pt action targets and route changes, including the formerly incorrect old-route browser expectations. Never restore the old static grouped-capsule and per-icon circle assertions.
- Validate the complete detached Workflow A candidate before one guarded non-force main publication. Verify final exact-SHA Vercel status. No dependency, native, tabs, modal or domain code changes.

## Outstanding acceptance

- User accepted the November 6 whole-capsule fallback header on November 7. Swift native compilation, native iPhone and Android and a separate modal-position/tap visual acceptance remain **NOT TESTED / PENDING** until verified.
- Run `npm run audit`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser` when an authorized environment permits. Report each unexecuted gate NOT TESTED.
- Publish only by detached Git-object candidate and one guarded non-force main update; verify exact Git SHA/Vercel status. A Vercel READY web export does not imply native or visual acceptance.

**Historical handoff sequence:** [archived original state and handoff](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).

## Completed 7 November modal correction
- Published `abc70dd165ffa69b0b52caa6b4e18450b488fd5c` via guarded Workflow A, Vercel READY. FixedModal title-only drag avoids X/Check gesture conflicts; 16/17pt modal spacing retained. Full Playwright, physical device and modal visual acceptance remain **NOT TESTED/PENDING**.

## Current source-regression health phase
- **Pinned starting main:** `abc70dd165ffa69b0b52caa6b4e18450b488fd5c`. Read latest main before final publication. The user authorized the next phase but has not explicitly accepted the prior modal appearance.
- Three stale assertions found in eight focused source checks in `tests/app/modalActionDeduplicationContract.test.ts` and `tests/app/iosFixedModalFloatingPickerAndSelectorContract.test.ts`. Correct the tests to preserve the real 44pt `GlassControl` with `holdPreview={false}`, and the awaited ID-preserving food editor `updateEntry` upsert with concurrent-save guard.
- Add positive and mutation-negative checks to existing `scripts/verify-ui-parity-contract.mjs` and `tests/ui-parity-contract.test.mjs`. Do not change `app/`, `src/`, native modules, approved header, modal, theme, calendar, domain or navigation code. No file deletion.
- Separately report focused source execution, full npm tests, browser/Playwright, exact-SHA Vercel, native iPhone/Android, accessibility and user visual acceptance. Publish via detached Git-object Workflow A only after candidate verification.

## 7 November — current development completion increment (authorized)
- User requested all remaining approved development before the comprehensive validation campaign. Do not spend the next release on testing-only cleanup, but **retain** essential source/build gates and the pending modal/native acceptance ledger.
- `src/ui/NativeSpeech.android.ts` is the new Android-specific recognizer adapter; `LoggingModal.tsx` now selects native speech on both iOS and Android. Existing iOS `NativeSpeech.ios.ts` / native UIKit voice dismissal and browser SpeechRecognition are unchanged. Android permission, service checks, serialized retries, result/end and background cleanup are implemented. Runtime Android device/compile remains NOT TESTED.
- `app/pages.tsx`, `app/resources.tsx`, `app/about.tsx` now complete formerly explicit placeholder destinations, using existing SettingsPage / navigation rows; `app/appearance.tsx` user-facing theme descriptions now match approved colors. No new backend/support/legal integrations or visual system.
- Add `tests/app/developmentCompletionVoiceAndResourcesContract.test.ts`, extend bounded parity guards, update [development register](DEVELOPMENT_COMPLETION_REGISTER.md), current state, decisions, quality and cleanup ledger. Source owners and exact paths must be checked from new `main` at each later phase.
- Workflow A direct-GitHub pinned candidate, one guarded non-force main update and exact-SHA Vercel check. No branches/Actions/PR/production changes. Native iOS/Android/browser visual and full Playwright suites remain pending until the final campaign.


## 9 November 2026 — comprehensive audit campaign continuation
Current main must be re-pinned when continuing. The 41-item audit has not been completed. Source-stage UI-027–UI-032 and UI-040 were corrected with a direct-main change; UI-033 got static-negative guards but lacks rendered regression coverage. Other UI IDs require real layout samples, runtime reproduction or platform evidence. Reuse the user-supplied audit PDF, Markdown, all three CSVs and seven Foodnoms reference images. See [41-ID progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). **Do not mark npm, browser, Android, physical iOS, PWA, accessibility, independent QA or visual acceptance PASS without execution.** Next: existing grouped-list/menu owner adoption and same-state light/dark comparison without numerical typography assumptions; preserve locked glass/modal/nav and test source risks before changes. Workflow A remains default, no staged branches or hosted runners.


## 9 November — grouped-list source correction handoff
Pin new live main before continuing. Current candidate after initial governance commit `06231a472410b681f1c2e7fbad75c9539e063e26` standardizes grouped inner row shape and matte pressed overlay through `SharedList`/`MatteAction`; migrated Settings Pages, More, Library consumers, fallback field/meal/header menu rows and Widget Manager available rows. Source-level duplicate menu guard and same-width header opacity prevention were added without replacing the accepted capsule width/scale. Native SwiftUI menus, calendar, five-tab navigation, modal shell curves, data operations and browser Share remain locked. **Do not mark runtime flicker/taps or visual parity PASS** until actual browser and device reproduction. Run the exact source/test/browser/appearance/Reduce Motion gate matrix; see [updated findings](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md).


## 11 November — native-first Glass Lab simplification (source-stage)
Current user priority: genuine iOS Liquid Glass first, fallback behavior aligned without copying Apple optics. Correct native SwiftUI header 1–4 slot geometry; keep single glass capsule, five NativeTabs positions, system menus/graphical DatePicker, native context menu, More BottomSheet and modal continuous shells. Fallback anchored menus do not use full-popup pan/elastic scale; dirty discard uses the same in-sheet confirmation as iOS; fallback food long press uses Pressability (scroll cancels) rather than a manual timer. Shared action feedback, grouped list contours, neutral role colors and restrained selections are updated without nutrition/backend/schema changes. Reference: [41-item source progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Real native device, iOS Reduce Transparency, web/Android/PWA screenshot, accessibility, rapid tapping, full npm tests and user acceptance are **NOT TESTED** unless individually verified later. Source changes are not final visual acceptance. Workflow A only; no deletions.


## 11 November — post-commit Vercel lint corrective
The native-first candidate `370cbba78369ed0da7c458a75dbb285968f5e836` passed its deployed `tsc --noEmit` gate but failed ESLint `--max-warnings 0` due to one unused `flatSelectionColor` import in `src/ui/Shell.tsx`, left behind after DesktopSidebar adopted the shared `MatteAction` selection owner. Remove the unused import only; retain the intended shared selection behavior and all source/native/fallback corrections. This is a build-blocker repair, **not** runtime acceptance. Full source tests, native device and visual/browser acceptance remain pending.
