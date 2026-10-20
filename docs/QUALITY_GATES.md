# Quality gates — UI/UX-first, evidence-driven

**Current Lab objective:** functional preview releases **one screen at a time**, with user-led live visual approval. Green tests or a Vercel READY deployment are not proof of aesthetic approval. Before each preview publish, the AI must run real functional desktop/mobile interaction checks and screen/accessibility smoke, correcting material defects; **the user decides aesthetic acceptance after opening the deployed Lab**. Label unrun checks NOT TESTED, not PASS. Same-executor reviews are not independent.

## Current experience release gates (Phase 1 and beyond)

| Gate | Evidence required | Block release when |
| --- | --- | --- |
| **Visual craft (two-stage)** | Prepreview: real phone/desktop screenshot smoke for clipped/hidden controls, accessibility and obvious broken layout. Postdeploy: **user review of the actual Lab** for hierarchy, density, style and interaction | Block preview for serious functional/accessibility/broken-layout faults. Do not call the screen VISUAL ACCEPTED until user explicitly approves it |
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

Direct-main CI runs **after** push; before pushing use local/isolated prepush validation and branch SHA check. GitHub build success cannot approve visual craft and deployment success cannot approve user flow. Preserve production security/cost review skills for later; mock adapters must not touch live services. Roll back/fix critical failures and record accurate outcomes.

## New distinction: preview ready vs visually accepted (20 October 2026)

A **PREVIEW READY** Lab revision is screen-scoped and functionally complete, built off-main and validated with relevant desktop/mobile browser, focus/keyboard/accessible control and console checks, with one guarded publication and exact SHA verification. It can be delivered for user visual review even if subjective aesthetics remain disputed. **VISUAL ACCEPTED** only follows user's explicit approval of deployed screen. Record user's specific rejection/acceptance in CURRENT_STATE and HANDOFF. Do not create fake independent approvals. Native iOS/Android and installed PWA remain NOT TESTED until actual runs. A Vercel READY result and a failed GitHub deployment-verifier Action due missing configuration are **separate facts**; report both.

## Updated user-owned acceptance gate — 20 October 2026
This supersedes prior requirements for repeated heavyweight prepublication browser/USDA test cycles as a condition for Lab handoff. User explicitly handles actual device, visual and functional validation; executor owns clean complete implementation, source/types/import/syntax hygiene, navigation and state integrity, repository scope, safe guarded publication and exact Vercel matching SHA. Automated checks, when available, are advisory diagnostics and are never visual/user acceptance. Report unrun/failing checks honestly; do not publish knowingly broken source. Full approved multi-screen scope in APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md. Status USER REVIEW PENDING until explicit user acceptance.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.
