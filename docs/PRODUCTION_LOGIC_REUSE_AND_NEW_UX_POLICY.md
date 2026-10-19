# fitmacros — Production Logic Reuse & New Glass Experience UI/UX Policy

**Decision:** 19 October 2026  
**Status:** **USER-APPROVED / LOCKED ARCHITECTURAL BOUNDARY. Documentation only.**  
**Comparison checkpoints:** `rkss25/fitmacros-prod@86d83e80d25dc0d50a86540606d21b313c5ad6b9` (read-only existing app) and `rkss25/fitmacros-glass-experience-lab@d6c626245c0c286febc5d3fa4d61c607f91d2d6c` (Lab before this documentation update).

## 1. Non-negotiable distinction

**Reuse or adapt proven production BUSINESS/DOMAIN/INFRASTRUCTURE LOGIC where correct and economical. DO NOT use existing production UI/UX as the visual or interaction source of truth.**

The **NEW Glass Experience Lab direction** determines all future user-facing presentation: screen architecture, task flows, navigation, information hierarchy, layout, component compositions, content density, typography, whitespace, iconography, visual materials, motion, feedback and responsive/platform experiences. Current production UI, including its Modernization Preview, is **an implementation inventory/reference for FUNCTIONAL COVERAGE**, not approved visual design or a layout template.

This is an explicit user decision and **supersedes any handoff language that implies preserving, migrating or reusing legacy screen designs**. It does not authorize implementing code or silently approving specific replacement mockups.

## 2. Source-of-truth / precedence

1. **User-approved current Lab product and visual direction** and any later explicitly locked screen designs.
2. Lab `AGENTS.md`, canonical product/engine specifications and applicable skills.
3. Apple's current HIG / Liquid Glass guidance as referenced in Lab, applied consistently with actual user constraints; Foodnoms is an inspiration for readable simplicity and usability, **not a screen to copy**.
4. Audited production domain semantics, contracts, data/backend implementations, security and tests **only as reuse candidates**, not as design authority.
5. Older production/rejected design mocks or styling—**not inherited** unless the user expressly approves a specific element.

Only the latest approved Lab visual designs become UI sources of truth. No blanket approval of all legacy production screens or existing production Modernization Preview. No “close enough to production” acceptance criterion.

## 3. What can be reused or adapted, subject to audit and tests

| Production area | Classification | Requirements for acceptance |
|---|---|---|
| Pure math/domain helpers and scientific models | **Evaluate and adapt** | Compare with the Lab's evidence-based v1 engine; do not automatically preserve existing activity multipliers, deficit/surplus, macros or misleading defaults. Provenance, 37-metric nullability, safety and cross-platform tests required. |
| Existing Brain/Insights domain logic and calculators | **Evaluate and adapt** | Preserve genuinely intended behavior and established invariants; resolve conflicts with newly approved engine, target history and user semantics before code reuse. UI may re-present outputs with completely new layout and components. |
| Firebase identity, owner-scope security, server APIs, repositories, schema contracts | **Evaluate and adapt** | Preserve security, privacy, cost efficiency and universal Free/Premium sync requirement; independently validate offline semantics, restricted log paths, idempotency and real rules. |
| Target versions, dated snapshots, Auto-Log scheduler and duplicate protections | **Evaluate and adapt** | Preserve historical targets and relevant server capabilities; correct gaps, minimize redundant triggers and verify migration/replay. |
| Weight-log persistence and progress methods | **Refactor as needed** | Preserve **every actual weight observation** (including multiple in one day); derive weekly goal progress from actual timestamps; avoid unnecessary per-week writes. Current day-keyed production model cannot be assumed sufficient. |
| Existing ads, billing, provider links, telemetry, privacy/consent utilities | **Evaluate and adapt** | Must align with Free ads / Premium ad-free and privacy/UX requirements. Adapter existence does not establish that ad revenue is live. |
| Platform, testing, accessibility, analytics and nonvisual transport utilities | **Reuse selectively** | May reuse behind the redesigned experience only if they impose no legacy styling, navigation or unwanted UX behavior and remain tested. |
| Production mockups, components, styles, screen compositions, legacy navigation, colors, spacing, icons, gesture/motion choices, wording density, page shells | **DO NOT reuse as design templates** | Design and implement new UI/UX exclusively from the Lab's approved direction. Replace legacy presentation even if existing reusable domain logic remains underneath. |

**Selective code reuse is not automatically desirable.** Reusing a visually coupled UI component to “save time” conflicts with the approved reset; reuse the underlying pure logic after extraction instead. Reusing package/framework setup is permissible if it serves the new UI and does not constrain or downgrade it.

## 4. Mandatory separation of concerns

- Define pure data/domain/service boundaries: profile, daily food entries, USDA lookup/barcode, nutrients, targets/version history, weight observations, Brain outputs, Auto-Log, authentication, billing and ad/consent decisions. Presentation consumes these contracts; it **must not own/duplicate calculations**.
- Build new navigational surfaces and components for the Lab without copying production JSX/TSX/CSS render trees, Modernization Preview screens, tab patterns or visual tokens. Do not copy production look-and-feel by default “because it already works.”
- Use **mock data only in an isolated preview** until specific production migration is authorized. Do not let mock state call real production Firebase, payment, ad placement or user-data mutations.
- Keep real feature parity through **FUNCTIONAL COVERAGE**: for each usable production capability verify whether the new design preserves, deliberately changes or retires that action. Never remove real functionality merely to simplify a screen.
- Use the Lab's HIG-first/new-glass functional-layer philosophy, user-approved design choices, Lucide utility icons and independent nutrition icon direction. Real platform contexts: desktop web, mobile web, installed PWA, iOS and Android. New UX must be cohesive, legible, accessible and specifically tested—not a responsive copy of old UI.
- Do not force visual equivalence between contexts when native/platform affordances differ; preserve the approved interaction and information contract, and obtain approval before changing approved structural decisions. The repository's existing cross-platform consistency requirements still apply.
- **The user approves design outcomes, not the existing production interface.** Screens/components remain proposals until reviewed; this policy is itself approved.

## 5. Implementation-first audit matrix and priority examples

At the audited production commit:

- `src/core/engine/physiology/physiology.js` already has Mifflin–St Jeor BMR and TDEE; compare with the newly specified v1 engine rather than blindly replacing or blindly preserving.
- `src/core/engine/governance/thresholds.js` uses activity multipliers `1.2/1.375/1.55/1.725/1.9`; the new engine proposes `1.45/1.60/1.80/2.10` and different weekly goal/calorie/macro policies. **This is domain reconciliation, not UI migration.**
- `src/domain/profile.js` and engine normalization default invalid/missing sex to `male`; the new user-selected BMR basis must be explicit, with safe legacy handling.
- `src/lib/firebase/targetRepo.js` persists target versions and active projection; `src/core/engine/dailyContext/dailyContext.js` can fall back to current active target where historical target snapshots are absent. Preserve historical correctness with date-effective resolution and explicit migration.
- `src/lib/firebase/weightLogRepo.js` persists `weight_logs/{dayId}` and `src/core/engine/metabolism/observedTdee.js` deduplicates observations by day: evaluate/repair for all genuine weight measurements while retaining derived weekly progress.
- `src/lib/firebase/dailyLogRepo.js` uses server endpoints, whereas `src/lib/firebase/dailyLogs/dailyLogReads.js` also contains direct Firestore Lite readers. Production rules block direct client access to server-owned daily logs. Audit actual routing/rules before claiming built-in offline synchronization is ready.
- `src/platform/ads/` and `src/lib/firebase/auth.js` contain ads and authentication foundations; provider contracts and consent may be reusable but **login screens and ad placements must be redesigned**.
- `src/features/profile/OnboardingFlowScreen.jsx` and `src/modernization-preview/state/onboardingModel.ts` currently include a **name step**; the new minimal authenticated-email onboarding does not require a name. **Do not reuse those screens or their step layout.** Extract needed nonvisual validation only.
- Existing `src/domain/curatedFoods.js` is a short hardcoded example catalog, **not** the new locally curated 37-metric USDA catalog; don't preserve its demo rows as the new content source of truth.

All file paths above are **read-only source audit pointers**, not a blanket statement about currently deployed behavior.

## 6. Phased delivery and validation when code is later authorized

1. Audit current production source, deployed/rules compatibility and product domain responsibilities; produce a **reuse/refactor/replace/retire ledger** per subsystem, including tests and security.
2. Define stable UI-neutral domain interfaces and the approved Lab **new experience contract**. Separately design and approve each screen/flow; no production-style inheritance.
3. Build an **isolated fully navigable Glass Experience Preview** using mock data. It is a new visual/interaction implementation; any library reuse must be UI-neutral and not leak live user records or Firebase writes.
4. Conduct independent premium-UX assessment against approved design and actual interactive screenshots (density, hierarchy, accessibility, motion, navigation, responsiveness and platform differences). Do not accept visually generic or copied legacy layouts.
5. After user acceptance, migrate the new experience into production behind safe feature/rollout boundaries while integrating the audited and corrected domain/backend modules. Maintain historical logs/targets, cloud account sync and billing/Auto-Log protections.
6. Verify domain regression tests, security rules, safe data migration, 37 nutrient semantics, actual device/browser interactions and cost/analytics; compare outputs across platforms.
7. Report three statuses separately: **approved UI design / implemented source / independently verified runtime**. Never label a mockup as deployed or production parity as automatically tested.

## 7. Documentation status and handoff rules

- This **locked direction** overrides any ambiguity in the 19 October 2026 production comparison handoff: **production provides candidate logic, not UI/UX design**.
- `README.md`, `AGENTS.md`, design skills and product specs link this document.
- No existing production component or page is “approved for reuse” solely because it is currently in `fitmacros-prod`. Every candidate still requires functional audit.
- Keep approved user constraints and new Lab designs as the continuing source of truth. Do not seek permission to reuse each trivial pure utility; exercise engineering judgment and escalate only meaningful risks or product changes.
- **Documentation update only.** No repository UI source, production code, Firebase project, ads, providers, billing, or deployment was modified by this policy.
