# Quality gates — UI/UX-first, evidence-driven

**Current Lab objective:** a real, excellent application experience with realistic locally persistent sample data. Passing unit tests, GitHub CI or a deployment by itself never means the UI/UX is acceptable. Every check must be labelled PASS / FAIL / BLOCKED / NOT TESTED / NOT APPLICABLE and cite actual code, command, running build, screenshot or log. Maker self-review is not independent QA.

## Current experience release gates (Phase 1 and beyond)

| Gate | Evidence required | Block release when |
| --- | --- | --- |
| **Visual craft (primary)** | Real desktop and iPhone-sized browser screenshots plus reviewer critique of content hierarchy, typography, spacing, density, navigation, controls and coherent component language | Cluttered/generic decoration, inconsistent/poor UI or obvious visual regressions despite green tests |
| **Real functional flows** | Complete login/demo entry → onboarding → food log; actual add/edit/delete/search/portion/meal actions, validation, back/retry/error and cross-screen updates; no nonfunctional shells | Any presented control fails to perform its advertised action or user data changes fail to propagate |
| **Widget functionality** | When Insights is built: actually add, remove, rearrange and configure widgets, with reflected data, preferences and restored order on relaunch | Widgets are merely positioned example cards or rearrangement isn't persisted |
| **Sample-data integrity** | Genuine curated USDA source identifiers, verified GTINs where applicable, stable serving/nutrient values; local search and barcode test fixtures | Invented barcode mappings, missing-vs-zero confusion, generative AI in normal/barcode search |
| **Persistent demo workflow** | Launch as preconfigured demo user, close/reopen without onboarding prompt or loss of edits/logs/widgets; explicitly Test Onboarding, Restart and Reset Demo Data | Forced onboarding every launch, lost local state, or fake completed verification presented as live |
| **Adaptive platforms and access** | Render/test desktop web, mobile web, installed PWA; native runtime/simulator for claimed iOS/Android PASS; focus/keyboard/scroll/touch/safe area/text scaling/reduced motion | Clipped/hidden actions, layout imbalance, accessibility issues or touched-scope console noise |
| **Engineering correctness** | Strict TS, lint, domain and integration tests, Expo dependency check, web export + routes, release preflight | Failing tests, unreviewed warnings, false completion labels or wrong release destination |
| **Source release / deployed Lab** | Exact main SHA and Actions runs; authenticated Lab Vercel project/team/Git link; deployed SHA, correct route and rendered smoke | Wrong project, 403 authorization, unknown SHA, broken deep link or failed smoke |

Review process: Product Experience Director provides an implementable flow/visual contract; Design System Engineer implements cohesive primitives; Cross-Platform Engineer builds working screens; Independent QA challenges screenshots and flows **without accepting maker assertions**. Any serious visual defect returns to the maker; do not advance to the next feature on a low-quality screen. When all roles are fulfilled sequentially by one executor, label review sequential instead of inventing separate reviewers.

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
