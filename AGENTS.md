# fitmacros Lab — engineering entry contract

**Active milestone:** Deliver the COMPLETE approved Food Logs and linked Insights redesign in docs/APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md as one coherent update. Icons-only is incomplete. User explicitly owns actual device/visual/functionality acceptance; executor owns clean implementation, repo hygiene, approved full scope, exact Lab deployment. Workflow A ChatGPT Direct GitHub active; B Codex local available for native/debug only. Fitmacros-prod READ-ONLY. Preserve 8 agents / 17 skills and 7 original product specifications.

## Immediate development priorities
1. **Experience first:** Content-first Apple HIG-informed craft: elegant and quiet typography, hierarchy, spacing, navigation, useful density, controls and accessible motion. No decorative background imagery, gratuitous glass/cards or generic dashboard decoration. The Experience Director and Design System Engineer shape UI contracts; independent QA reviews **actual running screens**. Tests or a passing Git commit alone cannot approve an unattractive or confusing interface.
2. **Real workflows, sample services:** All user-facing actions must work: navigation, forms, validation, search, meal selection, log CRUD, real widget add/reorder/remove/configure, state-driven Insights, error/retry and back flows. Use deterministic, realistic **locally supplied** sample data and adapters rather than production requests. No hard-coded visual-only interactions. Screens share real state; changes propagate between destinations.
3. **Persistent demo experience:** Bundle a complete demo account/profile, realistic weight/food history and goals; provide **Continue as Demo User** to enter directly and **Test Onboarding** for the entire editable flow. Persist user edits, logs, profile and widget layout locally across app restarts, with clear **Restart Onboarding** and **Reset Demo Data** controls. Do not force onboarding on every launch. Lightweight local persistence required for demo functionality is **not** permission to build an advanced caching/sync layer.
4. **Large, authentic bundled USDA catalog exists:** Import official FNDDS 2021–2023 and SR Legacy 2018 at build/install; currently 12,682 unique FDC records, all 37 tracked nutrient slots with actual reported values and null for unknown. Prepared-dish nutrient records are not full recipes. Only the verified branded sample UPC is implemented. Do not claim broad barcode coverage, AI normal food search or live providers. Preserve the real catalog and improve search ergonomics when Food Log Search is revised.
5. **Adaptive execution:** Desktop browser, mobile browser, installed PWA, native iOS and Android retain real task/data parity with appropriately different layouts and controls. Actual rendered browser/device evidence is required for claimed PASS. An unrun native gate is NOT TESTED.
6. **Deferred now, not abandoned:** Advanced caching and offline-sync design, actual Firebase Auth/Firestore/Functions, live USDA/OFF/Gemini services, Health integrations, billing, ads and commercial/production migrations remain future phases, requiring authorization. Preserve architecture seams and product contracts so demo workflow logic can later connect to verified services without rebuilding the experience.

## Active screen-by-screen UX iteration

**Full approved Food Logs + Insights experience.** Follow [the current handoff](docs/HANDOFF.md), [session learnings](docs/SESSION_LEARNINGS_2026-10-20.md), and current real Foodnoms/HIG reference. Protect functioning diary CRUD, source nutrients, target history, persistence and navigation while refining visual hierarchy, density, typography, date strip, meal rows, macros and Add Food. **User performs visual acceptance on the live Lab preview.** PREVIEW READY requires real functional and responsive/accessibility smoke testing; it is not VISUAL ACCEPTED until user explicitly approves. Do not redesign all other screens or block a functional preview on an endless screenshot-transfer loop.

## Workflows — both supported

Read [Development workflows](docs/DEVELOPMENT_WORKFLOWS.md) before implementation. **A (ChatGPT Direct GitHub) is active now**, using one validated detached candidate and one guarded non-force fast-forward of `main`. **B (Codex in a real local Git checkout)** remains available, especially for native/device work and difficult debugging: implement and test locally, then one normal safe commit/push. Switch deliberately by task, not as an improvisation after a tool fails. The 8 agents and 17 skills remain unchanged.

## Source of truth and startup
1. Fetch real Lab `origin/main`, record SHA, inspect status and [docs/CURRENT_STATE.md](docs/CURRENT_STATE.md).
2. Read [docs/PRODUCT_CONTRACT.md](docs/PRODUCT_CONTRACT.md), then only applicable original seven product specs. The current **demo implementation mode** does not repeal future production behavior (cloud history for Free/Premium, historical target integrity, 37 nutrients).
3. Start from [docs/HANDOFF.md](docs/HANDOFF.md), select one ticket and route skills below. Product decisions supersede opinions in skills.
4. Use [docs/QUALITY_GATES.md](docs/QUALITY_GATES.md). A functional web build with poor visual UX is FAIL, not DONE. Missing runtime or deployment evidence is NOT TESTED/BLOCKED.
5. Report SHA, CI, URL/evidence, changed paths and open gates; Release Engineer alone pushes Lab main for a delivery.

## Team and executor
Canonical eight role contracts: `.agents/agents/*.md`. Canonical workflows: `.agents/skills/*/SKILL.md`. Generated Claude Code adapters: `.claude/agents/` and `.claude/skills/`; run `npm run agents:sync`, then `npm run agents:verify`. Delegate in Claude Code if installed and permitted; ChatGPT/GitHub must use an **explicit sequential-role fallback** rather than claiming eight actual workers. No fabricated cross-review or agent sign-off. **All eight agents and all 17 skills remain active:** prioritizing UI/UX does not discard engineering rigor.

## Routing
- Plan, audit, cleanup: `repo-audit-and-cleanup`, `project-memory-and-handoff`, `architecture-and-typescript`.
- Design/implementation: `apple-hig-ux`, `design-system-and-visual-craft`, `adaptive-cross-platform-ui`; for identity `auth-and-onboarding-flows`, for food `nutrition-and-food-logging`.
- Backend/catalog: `firebase-sync-security`, `food-catalog-and-ai-boundaries`, `native-integrations` (production integration deferred).
- Review and release: `visual-accessibility-functional-qa`, `performance-cost-and-reliability`, `git-main-vercel-release`; failures `incident-debug-and-recovery`.
- Only explicit artwork tasks: `icon-system-design`; optional native material questions: `liquid-glass`.

## Non-negotiable product boundaries
Expo Router + React Native TypeScript app is **implemented and browser tested**, while native iOS/Android runtime is NOT TESTED. Keep routes thin; pure domain contracts, ports/adapters and cross-platform task parity. Never reuse production UI. Design ordinary details autonomously; seek approval only for changed locked behavior, paid obligations, irreversible data/security operations or documented conflicts.

Future production requires signed-in Free/Premium cloud histories and offline-safe sync, but **the current Lab demo uses locally persistent sample state and no Firebase**. Precisely 37 nutrient metrics, with unknown distinct from zero. Weekly *goal pace* does not restrict weight observations; applied targets are date-effective and immutable historically. Normal food search is curated USDA without generative AI. Barcode: trusted local hit, shared index, Open Food Facts on miss, manual fallback in the future live pipeline; prototype substitutes the bundled catalog and explicit mock responses. AI only explicit Photo/Text/Voice assisted modes (simulated until authorized integration). HealthKit/Health Connect Burn calibration remains future native work. Consult original specs for full production requirements.

## Release protocol

Use **Workflow A (active)**: pin Lab main, build/test complete off-main candidate, check real mobile/desktop interactions and gross visual/a11y issues, make **one guarded non-force update to main per complete screen-scoped revision**, verify CI and exact Lab Vercel SHA, then collect **user's visual review**. If rejected, update same screen in a new bounded ticket without silently altering unrelated screens. Workflow B remains available when user selects Codex/native debugging. No production writes, no invented independent QA or native PASS.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.
