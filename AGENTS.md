# fitmacros Lab — engineering entry contract

**Current objective (20 October 2026):** Build a **production-quality interactive fitmacros application experience using real local app logic and realistic sample data**. This is NOT a gallery of mockup screens or clickable facades. **UI/UX quality is the top delivery priority**, with accurate workflows and cross-platform adaptation. Phase 0 multi-agent foundation remains intact; the next milestone is real application implementation. Operate only in `rkss25/fitmacros-glass-experience-lab` on `main`. `fitmacros-prod` is READ-ONLY reference; no live Firebase, users, billing, ads, or production deployment.

## Immediate development priorities
1. **Experience first:** Content-first Apple HIG-informed craft: elegant and quiet typography, hierarchy, spacing, navigation, useful density, controls and accessible motion. No decorative background imagery, gratuitous glass/cards or generic dashboard decoration. The Experience Director and Design System Engineer shape UI contracts; independent QA reviews **actual running screens**. Tests or a passing Git commit alone cannot approve an unattractive or confusing interface.
2. **Real workflows, sample services:** All user-facing actions must work: navigation, forms, validation, search, meal selection, log CRUD, real widget add/reorder/remove/configure, state-driven Insights, error/retry and back flows. Use deterministic, realistic **locally supplied** sample data and adapters rather than production requests. No hard-coded visual-only interactions. Screens share real state; changes propagate between destinations.
3. **Persistent demo experience:** Bundle a complete demo account/profile, realistic weight/food history and goals; provide **Continue as Demo User** to enter directly and **Test Onboarding** for the entire editable flow. Persist user edits, logs, profile and widget layout locally across app restarts, with clear **Restart Onboarding** and **Reset Demo Data** controls. Do not force onboarding on every launch. Lightweight local persistence required for demo functionality is **not** permission to build an advanced caching/sync layer.
4. **Curated USDA sample catalog:** Implement a **small bundled dataset of authentic curated USDA foods** for working normal food search and barcode search; include verifiable source IDs, nutrient/source metadata, units and real GTIN/UPC only for items whose barcodes are genuinely verified. No invented barcode-food associations. Search/scan still follow the product's no-generative-AI boundary; online curated/Food Facts/provider results may be *explicitly simulated* for testing states, never misrepresented as live.
5. **Adaptive execution:** Desktop browser, mobile browser, installed PWA, native iOS and Android retain real task/data parity with appropriately different layouts and controls. Actual rendered browser/device evidence is required for claimed PASS. An unrun native gate is NOT TESTED.
6. **Deferred now, not abandoned:** Advanced caching and offline-sync design, actual Firebase Auth/Firestore/Functions, live USDA/OFF/Gemini services, Health integrations, billing, ads and commercial/production migrations remain future phases, requiring authorization. Preserve architecture seams and product contracts so demo workflow logic can later connect to verified services without rebuilding the experience.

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
One Expo Router + React Native TypeScript app is the target, **not yet installed**. Keep routes thin; pure domain contracts, ports/adapters and cross-platform task parity. Never reuse production UI. Design ordinary details autonomously; seek approval only for changed locked behavior, paid obligations, irreversible data/security operations or documented conflicts.

Future production requires signed-in Free/Premium cloud histories and offline-safe sync, but **the current Lab demo uses locally persistent sample state and no Firebase**. Precisely 37 nutrient metrics, with unknown distinct from zero. Weekly *goal pace* does not restrict weight observations; applied targets are date-effective and immutable historically. Normal food search is curated USDA without generative AI. Barcode: trusted local hit, shared index, Open Food Facts on miss, manual fallback in the future live pipeline; prototype substitutes the bundled catalog and explicit mock responses. AI only explicit Photo/Text/Voice assisted modes (simulated until authorized integration). HealthKit/Health Connect Burn calibration remains future native work. Consult original specs for full production requirements.

## Release protocol
Inspect → contract → isolated build → self-test → **rendered UI/interaction QA** → single guarded fast-forward main commit → trace Actions + exact Vercel project/deployment → accurate handoff. Do not force-push. Direct-main CI runs *after* push and cannot protect it by itself: prepush checks and optional Vercel deployment checks are required. Never claim browser, iOS, Android or Vercel checks that did not run.
