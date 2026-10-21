# Quality gates — UI/UX-first, evidence-driven

**WORKFLOW_A_STRICT_DIRECT_MAIN (current user override, 21 October 2026):** Ship the authorized bounded change quickly via one commit directly to `main` after proportionate source checks. Do not start a new browser/sandbox/native test infrastructure just to satisfy an optional prepublication check. Check available affected-scope console, accessibility and functional risks; fix known critical source defects. Record unavailable runtime checks as NOT TESTED/BLOCKED. The user independently validates actual desktop/mobile/PWA/iOS/Android behavior and aesthetic quality on the deployed Lab. Vercel READY is not visual acceptance. Same-executor review is not independent. Earlier prepreview requirements in this document are advisory when the necessary tooling is unavailable and must not override the chosen direct-main workflow.

## Current experience release gates (Phase 1 and beyond)

| Gate | Evidence required | Block release when |
| --- | --- | --- |
| **Visual craft (two-stage)** | Prepublication: review touched-scope source and run screenshot/keyboard/accessibility smoke **when already available**, marking other surfaces NOT TESTED. Postdeploy: **user reviews actual Lab** for hierarchy, density, style and interaction | Block publication for **known** critical functional/accessibility/broken-layout faults, not solely for unavailable optional browser infrastructure. Never call the screen VISUAL ACCEPTED until user approves it |
| **Real functional flows** | Complete login/demo entry → onboarding → food log; actual add/edit/delete/search/portion/meal actions, validation, back/retry/error and cross-screen updates; no nonfunctional shells | Any presented control fails to perform its advertised action or user data changes fail to propagate |
| **Widget functionality** | When Insights is built: actually add, remove, rearrange and configure widgets, with reflected data, preferences and restored order on relaunch | Widgets are merely positioned example cards or rearrangement isn't persisted |
| **Sample-data integrity** | Genuine curated USDA source identifiers, verified GTINs where applicable, stable serving/nutrient values; local search and barcode test fixtures | Invented barcode mappings, missing-vs-zero confusion, generative AI in normal/barcode search |
| **Persistent demo workflow** | Launch as preconfigured demo user, close/reopen without onboarding prompt or loss of edits/logs/widgets; explicitly Test Onboarding, Restart and Reset Demo Data | Forced onboarding every launch, lost local state, or fake completed verification presented as live |
| **Adaptive platforms and access** | Render/test desktop web, mobile web, installed PWA; native runtime/simulator for claimed iOS/Android PASS; focus/keyboard/scroll/touch/safe area/text scaling/reduced motion | Clipped/hidden actions, layout imbalance, accessibility issues or touched-scope console noise |
| **Engineering correctness** | Strict TS, lint, domain and integration tests, Expo dependency check, web export + routes, release preflight | Failing tests, unreviewed warnings, false completion labels or wrong release destination |
| **Source release / deployed Lab** | Exact main SHA and Actions runs; authenticated Lab Vercel project/team/Git link; deployed SHA, correct route and rendered smoke | Wrong project, 403 authorization, unknown SHA, broken deep link or failed smoke |

Review process: Product Experience Director provides an implementable flow/visual contract; Design System Engineer implements cohesive primitives; Cross-Platform Engineer builds working screens; Independent QA challenges screenshots and flows **without accepting maker assertions**. Any serious usability defect returns to implementation before preview; the user's visual feedback returns the **same screen** to the next iteration. Proceed to another screen only after user acceptance or their explicit redirection. When all roles are fulfilled sequentially by one executor, label review sequential instead of inventing separate reviewers.

## Phase 0 and future live-service checks

| Phase 0 gate | Verified evidence / scope |
| --- | --- |
| Source roles & skills | `npm run agents:verify`; original foundation Actions passed 20 October 2026 |
| Regression tests | `npm test`: five foundation tests passed on original foundation SHA |
| Git/code hygiene | `npm run audit`, `npm run release:preflight` when appropriate; no app in foundation |
| Web/Visual/native app | NOT APPLICABLE until app source exists; then mandatory evidence by surface |
| Firebase/data rules, advanced caching/cloud sync | DEFERRED: not current Lab work; cannot be labelled PASS |
| Real production deployment | OUT OF SCOPE; Lab Vercel project inspection was 403 |

Direct-main CI runs **after** push; before pushing use proportionate working-copy checks and a fresh main SHA check. Do not create a branch, detached rehearsal commit or separate sandbox. GitHub build success cannot approve visual craft and deployment success cannot approve user flow. Preserve production security/cost review skills for later; mock adapters must not touch live services. Roll back/fix critical failures and record accurate outcomes.

## New distinction: preview ready vs visually accepted (20 October 2026)

A **PREVIEW READY** Lab revision is a bounded, source-reviewed commit directly on main with proportionate available validation and exact SHA verification. Desktop/mobile browser, focus/keyboard, accessibility and console checks should be exercised where existing tools allow; record unavailable runtime checks as NOT TESTED. No detached candidate, feature branch, sandbox or additional preview deployment is required. It can be delivered for user visual review even if subjective aesthetics remain disputed. **VISUAL ACCEPTED** only follows user's explicit approval of deployed screen. Record user's specific rejection/acceptance in CURRENT_STATE and HANDOFF. Do not create fake independent approvals. Native iOS/Android and installed PWA remain NOT TESTED until actual runs. A Vercel READY result and a failed GitHub deployment-verifier Action due missing configuration are **separate facts**; report both.

## Updated user-owned acceptance gate — 20 October 2026
This supersedes prior requirements for repeated heavyweight prepublication browser/USDA test cycles as a condition for Lab handoff. User explicitly handles actual device, visual and functional validation; executor owns clean complete implementation, source/types/import/syntax hygiene, navigation and state integrity, repository scope, safe guarded publication and exact Vercel matching SHA. Automated checks, when available, are advisory diagnostics and are never visual/user acceptance. Report unrun/failing checks honestly; do not publish knowingly broken source. Full approved multi-screen scope in APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md. Status USER REVIEW PENDING until explicit user acceptance.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.

## Hardening gate — final Lab UI corrective scope (21 October 2026)
Review `docs/FINAL_CORRECTIVE_IMPLEMENTATION_2026-10-21.md`. Gate results must distinguish source checks from rendered browser and native device evidence. Verify that the four major screens all use the same sticky header and fade, and week changes update the selected data date (not just the highlighter). Check meal chevrons in both states, identical summary geometry, fixed Insights chart axes across periods, seven stacked macro bars, icon/color map on **every** metric, manager lock and +/-/move boundaries, modal blur during scroll, flat cards and untouched floating nav. Run typecheck/lint/app tests/web export and report output faithfully; do not mark unrun browser/native gates passed. Keep one guarded direct-main commit. User visual acceptance remains explicitly pending.

## 2026-10-21 — approved corrective: scrolling weekly calendar, persistent nav, adaptive axes
See `docs/superpowers/plans/2026-10-21-adaptive-axes-date-navigation-corrective.md`. Changes address real week selection (not just visual highlighting), natural under-header calendar scrolling with selected date revealed only after actual obscuration, smooth non-restarting bottom navigation glide, more gradual backdrop fade, chart axis maxima computed per visible period, four evenly spaced Y-axis labels, vertical chart boundary and sparse horizontal X-axis labels. Original cards, persistent top-action pill, logging and domain semantics are preserved. User visual approval and native device validations remain pending, and older browser suite failures must be reported separately.

## Repeated mobile-web week swipe / blur hardening
- Ensure a complete swipe to an adjacent week updates actual selected ISO date and Calories totals, not only a green highlight. Verify previous and following weeks, same weekday, tap selection, and untouched vertical scroll.
- Assert a single controlled gesture completion rather than relying on potentially absent mobile Safari ScrollView momentum callbacks.
- Validate the header's visual mask strength and smooth fade to the bottom of the persistent action pill; do not use a solid rectangular header panel or prematurely display the compact date.
- Browser Chromium interaction tests plus actual iPhone Safari inspection are required to call the issue closed. Native iOS/Android checks remain pending until explicitly run.
