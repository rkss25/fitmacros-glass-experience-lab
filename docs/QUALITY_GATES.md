# Glass Lab — Quality Gates

Default delivery mode: Workflow A (ChatGPT Direct GitHub). Workflow B (Local GitHub-Connected Repo) is available only when explicitly selected by the user. Exactly one canonical workflow per implementation; no automatic fallback.

Governing instructions: [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md). This is a **gate registry**, not a new UI specification or authorization.

## Before every governance release
- Pin GitHub `main` SHA and exact base tree; ensure scope is Lab only.
- Inspect the 8 canonical roles and 20 skills under `.agents/`, including BOTH exact-copied upstream workflow skills and their shared three resolved prerequisite paths. Confirm `.claude/` and the obsolete sync generator are absent.
- Use available executable governance checks (`npm run workflow:verify`, `npm run agents:verify`, `npm test`, `npm run audit`), and classify any unavailable runner as NOT TESTED. Verify exact upstream Git blob hashes for Workflow A (`e263f21eb5a1d83814d8f521f7df4a473f70558b`) and Workflow B (`fbb513f43b0c3e73fa2c28b9d0978a5efcb4c9b2`); a connector source check is not an executed npm test.
- Confirm ACTIVE documents contain no competing scope/workflow instructions. Archived dated notes have no executable authority.
- Review changed path list, additions/deletions and exact candidate tree; recheck concurrent GitHub `main`.
- One authorized commit: A uses its guarded non-force `main` ref fast-forward; B uses its safe normal non-force Git push. Then verify exact GitHub SHA and the existing Git-linked Vercel deployment. Report GitHub Actions DISABLED rather than falsely claiming CI PASS.

## Free-tier guard
- There must be NO `.github/workflows/` directory or tracked GitHub Actions YAML. Do not restore automatic validation, browser QA, Android APK builds, artifact uploads or chained deployment checks. This rule protects the limited private-repository GitHub Actions minutes and is enforced by the existing governance validator and negative test.
- Keep local npm test/build commands as useful tools; running them from an authorized local Workflow B checkout does not consume GitHub Actions minutes. The absence of hosted CI does not certify the application; explicitly mark unavailable executable/runtime/device evidence NOT TESTED.
- The existing Git-linked Vercel deployment is independent of GitHub Actions, has separate usage allowances, and remains in place.

## Required cross-platform UI parity gate

Read `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`. On **every approved UI batch**, first identify every touched semantic role, canonical shared owner, equivalent consumers and platform-specific visual forks (including `.ios.tsx` overrides), then inspect selected/unselected states, color, type roles, chart data meaning, geometry, dividers, dates and disabled/loading/empty states. A platform exception needs a specific native capability, safe-area, responsive or input-device rationale and a documented fallback. Arbitrary `Platform.OS` typography/color/geometry branches are review defects.

For each changed role, add relevant **positive and negative** regression cases: selection accent stays on the intended consumer only; inner separators remain straight; compact widget typography is not reused for reading pages; charts keep the same metric/target values while adapting density; native glass may differ, but ordinary semantic UI matches. Keep a role→consumers→platform exceptions→test/evidence matrix with current ticket. Use same data fixture and comparable viewport/state; check both light/dark, text scaling, pointer/touch/keyboard, accessibility/console in touched scope. Distinguish static source verification from actually rendered desktop/mobile web/PWA, native iOS/Android and user acceptance. If tests cannot be run, label **NOT TESTED**; a source check or Vercel READY is never visual proof.

Run `npm run parity:verify` when an executable environment is available, alongside focused tests. This is a bounded **static invariant guard**, not a screenshot/optical/cross-platform certification. No GitHub Actions are authorized.

## Native-first glass implementation gate — 31 October 2026

For each iOS glass UI role, record **native complete control / Apple-native material plus RN control / custom simulation / unsupported** using current Expo SDK documentation and actual source. Prefer complete native controls when they retain all approved interactions and geometry; do not equate an interactive `GlassView` with system-owned button/menu/navigation behavior. Existing native capability blockers (including prominent Plus action semantics, shrinking main header, 90% fixed sheet and nested menu lifecycle) must remain explicitly labeled until proven compatible on device. Preserve iOS as the source visual/interaction design; web/PWA/Android replicas are intentional, not dead code. A native UI migration is not accepted based on source assertions, Vercel, or documentation alone. Compare real physical iPhone screenshots and videos for every changed component, plus VoiceOver, Reduce Motion/Transparency, dark mode, camera/modal lifecycle and parity regressions; do not make unapproved visual substitutions.

## Consolidated native glass campaign QA — 31 October 2026

The 2–5 source campaign has a narrow native control opt-in for standalone camera gallery/flash/green photo capture/retake/flip, through the existing Expo UI `NativeLiquidButton.ios.tsx`. The camera's session, pending-action and permission guards, barcode mode, callbacks and RN fallback must remain identical. Require native system-gesture, tint, dimensions, VoiceOver, iPhone camera capture, gallery permissions, flash/facing behavior, no double-activation and long-hold cancellation evidence. Verify the new `tests/app/nativeFullGlassCampaignContract.test.ts` guard when executable. Do not count non-iOS replicas as duplicate implementation; do not replace FixedModal Check/X, header/toolbars or sheet presentation without physical-device geometry/lifecycle parity. The plus green asset is NOT a tinted native prominent background. The date's only required native element is the existing green glass indicator, not its navigation. Native screenshots, Xcode/Pods, installed-app iOS 27 testing, browser/mobile/PWA/Android and accessibility/console are separately NOT TESTED until run.

## Additional checks when changing application code
For default Workflow A, review affected source/consumers and perform only proportionate checks available **without costly hosted infrastructure**. The following remain useful **optional executable checks**, not an automatic per-commit requirement: `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run data:verify`, `npm run build:web`, and focused browser/interaction tests. Run a check when the selected execution environment supports it and the scope justifies it; otherwise record NOT TESTED. Explicitly selected Workflow B supports appropriate local browser, simulator and native/device validation when authorized. Native iOS/Android behavior requires real device/simulator evidence. Never certify user visuals from source, CI or deployment checks.

## Architectural review requirements
Classify shared responsibility, inspect consumers, identify duplicate or faux-shared implementations, centralize tokens/material/typography where justified, test press and selection lifecycle and intentional exceptions, identify dead code only with deletion proof, and preserve Brain/domain, catalog, snapshots and protected production interfaces.

## Reporting
Each gate is PASS / FAIL / SKIPPED / NOT TESTED with evidence, not a blanket "validated". A known material source failure stops publication. Vercel READY and USER VISUAL ACCEPTANCE are independent states. A governance-only release does not itself validate or visually approve any application screen.

## Interaction hardening gate — 26 October
For the 18-role Approved Interaction Reset, a source match alone cannot close user-visible defects. Correct the shared owner, enumerate every equivalent consumer, check intentional negative cases (text/chips/disclosure/period/date/modal/bottom navigation MUST NOT gain fill), and positive cases (widgets, logged rows, menu and dropdown rows use the approved pale-silver press plane; neutral confirmations lighten; active widget reorder highlights ONE rounded surface; glass buttons illuminate; flat glyphs grow). Verify quick tap, repeated tap, first-frame, release, selected/unselected, both themes, Reduce Motion and disabled states. Keep source, executed npm, rendered browser, native iOS/Android, linked Vercel READY and user visual approval evidence separate. If an execution environment is unavailable, mark the corresponding gate NOT TESTED and never retrofit a passing claim.

## Recorded feedback regression — mandatory negative assertions, 26 October
Source assertions that a timing hook or Animated.View exists are insufficient. For dropdown menu option rows: after pointer-up, release immediately, with no delayed selection callback or second selected gray plane; checkmarks/text remain stable. For More menu: navigate without an extra 190ms action timer. For Widget Manager: sample a frame **during** a swap and verify the moved row's material is opaque and visually occludes displaced text, while **internal dividers remain straight and the shared enclosing card alone owns outer rounding**. Keep real browser/user video and native evidence separate from the build status, and explicitly report skipped gates. Recorded user evidence establishes the previous candidate FAILED despite READY.

## Strict audit-first owner-parity gate — 26 October
Before changing any interaction, perform the complete source control/handler inventory from the actual pinned commit, including Pressable, shared hooks, all direct consumers and legacy controls. Map each approved control to its existing **complete** feedback lifecycle, not merely a shared component name. For matte action-menu/dropdown rows compare callback timing with the widgets' `useMattePress` minimum; reject `touchOnly`, 0-ms shortcuts and post-release callback queues. Preserve selection-state/pressed-palette independence, ensure no second fill. For header glow inspect `usePressPop` release spring completion, gesture cancellation, blur, modal dismiss and Share async race so an older completion never resets a newer action. Protect 18-role optical/material locks and the bottom nav. Add source tests and rendered interaction checks; no Vercel-ready-only acceptance. See `FEEDBACK_OWNERSHIP_AUDIT_2026-10-26.md`.

## Two-mode matte lifecycle QA — 26 October, overrides earlier press-only selection checks
The canonical `useMattePress` has exactly two behavior modes: `tap` with 150ms minimum before any dismissing command, and `selection` where the identical shade is controlled directly by `selected`, persists without timer, and clears on deselection. Source tests must reject reintroduced `touchOnly`, arbitrary option hold timers, extra selected overlays and per-row competing selected/press background planes. Verify that a single-choice option about to close uses `tap` with selected resting color on reopen, and that Copy destination meals use persistent `selection`. Verify native WebKit default tap highlight is disabled on opt-in matte feedback while focus remains visible for keyboard navigation. Verify no pressed fill is injected on non-opted-in controls. Browser screenshots/video, executed tests and native QA remain separate from TypeScript/lint/Vercel READY; never infer user approval.

## RH0-A — Durable diary-write regression gate (26 October 2026)

For moves and edits of generated historical diary entries, pure `mealBulk` tests alone are insufficient. Every durable diary update must upsert by immutable log ID into persisted overrides, preserve all nutrient known/null snapshots, and render the history overlay exactly once at the moved destination after **reload**, not again at the source. Deletion tombstones must stay effective.

Food Search Add/Edit, Food Details Edit and Copy/Move destination confirmations must not claim completion while a promised storage write is unresolved or rejected. Test injected `AsyncStorage.setItem` failure, slow writes and rapid repeated Check/Move inputs. Failed writes must preserve the editing surface, display an error, and allow retry; successful writes may dismiss/navigate only after acknowledgement. Maintain distinct editor purposes without building another generalized modal/save component. No unapproved product schema, nutrient calculation or UI redesign.

The new helper and static contract tests are **not** a substitute for actual executed app tests or Playwright. Require browser iPhone-size and desktop paths (including post-refresh persistence), actual Safari/Android where applicable, and honest PASS/FAIL/NOT TESTED evidence. Hosted GitHub Actions remain disabled by design.

## RH0-B — Deterministic browser-clock and selector reliability gate (26 October 2026)

The Playwright browser fixture deliberately pins the browser to **22 October 2026 at 12:00 UTC** using `page.clock.install`, rather than freezing animation timers. **October/November 2026 UI assertions are intentional fixtures, not automatically stale expectations.** Do not replace the fixture with the CI host's current date or indiscriminately rewrite intentionally pinned visual scenarios.

All browser and E2E scenarios deriving *expected application dates* must use `BROWSER_FIXED_DAY` or `fixedBrowserDayOffset(days)` from the canonical `tests/browser/support/fixtures.ts`, never `new Date()` or `dateKey()` computed by the Node/CI runner. `tests/app/browserTimeIsolationContract.test.ts` enforces this negative rule and checks the RH0-A historical ID and Food Details title guards. Date-related tests should assert a **specific deterministic fixture**, not silently depend on the external calendar.

For historical-move persistence, assert the actual generated log's `meal-entry-demo-history-12-0` test ID, its identity after reload, and its absence at the source; locating an arbitrary food by visible name is insufficient. Keep generated history, meal copy/move and 37-nutrient data logic unchanged.

Browser test fixes are **source-level only** until `npm run test:app` and `npm run test:browser` are executed in a supported environment. A typecheck/lint/web export by Vercel is not actual Playwright execution. The mobile Playwright project uses Chromium emulation, not real iPhone Safari/Android QA. GitHub Actions remain disabled by user design.
