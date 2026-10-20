# fitmacros Lab — first interactive experience implementation (20 October 2026)

## Canonical state
Repo `rkss25/fitmacros-glass-experience-lab`, branch `main`. **Always fetch live SHA.** Approved objective: real functional premium UI/UX, local sample data, no Firebase / advanced caching / live AI. Current implementation began from UI-free Lab SHA `5b56f79b6c7e0f4da018ca899d112adbd0c54d5e`. Historical rejected branches are documented in [REJECTED_LEGACY_ATTEMPTS](REJECTED_LEGACY_ATTEMPTS.md); never merge or visually reuse them. Production reference `rkss25/fitmacros-prod` is read-only.

## Implemented source scope / test honesty
Phase 1 app source adds Expo Router entry, mobile/desktop Shell, demo workspace, locally persistent state, complete onboarding inputs and target estimates, real local food search + verified branded UPC lookup, servings and meal assignment, food log CRUD, live Today aggregation, configurable/reorderable/removeable Insights widgets, Library and Settings reset/redo. Data under `src/data/` is deterministic / no live services. This describes **source code**, not confirmed rendered quality.

Expo versions initially based on production declared Expo ~57.0.22 / RN 0.86.3 / React 19.2.3; dependency installation, `expo install --check`, TypeScript, export and rendered Playwright must be proven by actual CI/device runs before PASS. Run `npm run validate`. Record latest CI against pushed SHA in delivery report. Do not claim native simulator, browser QA, external build or Vercel verification if unavailable.

## Pending critical UX evidence
- Real iPhone-sized mobile browser and 1200+px desktop screenshot review; design quality MUST be inspected, not inferred from code.
- Real search → food selection → serving → meal → Save → Today + Insights updates; editing/deleting/restarting/persistence replay.
- Widget add, reorder, configure, remove and relaunch retention (currently explicit move-up/down instead of drag gesture; check usability, refine).
- Browser keyboard/accessibility/tap regions/scroll/console + native iOS/Android runtime.
- Source provenance note: generic-food nutrient figures are rounded working values pending frozen USDA export reconciliation. Branded Cheerios UPC + per-100g record independently corroborated.
- Installation lockfile and production Expo/web build, offline demo persistence runtime, native simulator and Vercel deployment are release blockers until verified.

## Existing Vercel blocker
Only `fitmacros-glass-experience-lab` project is authorized. ID `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE`, team ID `team_xPcMj8sbulV4LPuyj942YEro`. Scoped inspections returned 403; inspect exact Git linkage, branch, SHA and deployment before claiming web release. No production service modifications.

## Integrated extension — nutrients and workflow proof
The next direct-to-main increment expands all five bundled USDA foods to the complete 37-key nutrient schema, retaining documented nulls for unreported micro values. Food editor exposes all 37 in Nutrition Facts, manual foods can be created and edited/deleted from their saved nutrient snapshots, and desktop/mobile Playwright workflow tests cover food save, Insights persistence and a verified sample barcode. Recheck exact latest SHA and CI; actual visual quality, PWA/native runtimes and Vercel linkage remain unverified until observed. Historical rejected branches stay excluded.

## Rendered QA correction (20 October)
Real Playwright desktop/mobile screenshots identified a **mobile onboarding vertical flex-shrink defect**, where the first form panel border crossed its bottom input fields. Correct mobile stacked panels by disabling `flex:1` on the narrow screen while retaining desktop equal columns. Add browser assertion that the food editor closes before proceeding to Today and preserve sub-cent micronutrient values during serving scaling (do not round an observed nonzero into fake zero). Retest latest pushed SHA. Browser screenshot evidence is available in the Lab workflow run artifacts; visually inspect it before approval.

## Verified source/runtime milestone — October 20, 2026
Foundation + app CI run [39364655805](https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39364655805) passed for commit `e3308d81d7336a3e4a14674b1bc5dfc20b50cb39`: agent/adapter checks, 5 harness tests, 9 domain tests, strict lint and TypeScript, Expo dependency check, Expo static web export, **10/10 real desktop/mobile Playwright tests**. Browser screenshots and report artifact ID `12239285423` were downloaded and inspected. **Visual QA found a persistent/closing food-editor overlay in Today screenshot immediately after navigating from Food Log.** This corrective commit adds route-aware web modal visibility and regression assertion. Reinspect the new exact-commit screenshot after CI; do not count previous screenshot as repaired. Native iOS/Android and Vercel project-deployment linkage remain NOT TESTED/BLOCKED (scope 403); UX approval still pending broader visual review. The previous unsuccessful branches remain rejected and excluded.

## Workflow routing confirmed — 20 October 2026

**ACTIVE A — ChatGPT Direct GitHub.** B — Codex Local GitHub-Connected Repo is preserved for native/device and hard debugging when specifically useful. Read [DEVELOPMENT_WORKFLOWS.md](DEVELOPMENT_WORKFLOWS.md). A publishes **one complete prevalidated detached candidate**; B validates in the real local checkout before one normal push. Do not replace either with an improvised third workflow.

The rejected Lab UI and tiny five-food sample are NOT the requested complete Foodnoms-inspired app and large authentic USDA library. Those remain a separate **open** implementation task. Earlier sandbox drafts were not published and are not approved. This change only stores workflow governance.

## Current Foodnoms-inspired corrective implementation candidate — 20 October 2026

User rejected the previous generic Food Log/Insights visual delivery and tiny USDA sample as inadequate. **Workflow A** is selected. The current candidate is not approved until full prepublication checks and rendered UI inspection pass. Foodnoms is a design/interaction reference, not a request to copy its brand/assets: simplified bottom nav, compact meal groups, daily goal rings, inline macro indicators, prominent Add Food, adaptive sheets, nutrient-specific Insights charts and curated offline search. Existing domain targets and local demo CRUD/persistence are retained.

Food catalog now uses official USDA FNDDS 2021–2023 and SR Legacy bulk JSON **at npm install/build time**, packs nutrient records into the shipped app, preserves 37 keys with null for unknown, and keeps verified original sample barcode. No generated JSON is tracked, no runtime API calls or live services; source import requires network at install. See [USDA_LAB_CATALOG.md](USDA_LAB_CATALOG.md).

Release must stay BLOCKED until actual `npm run validate`, USDA coverage check, Expo web export, desktop/mobile Playwright screenshots and critical interaction flows pass on the **detached candidate**. Native device gates remain NOT TESTED until native testing occurs. Never declare interface visually approved based on build alone.
