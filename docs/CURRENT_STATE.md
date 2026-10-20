# CURRENT STATE — fitmacros Glass Experience Lab
Updated 20 October 2026. **Always fetch live `main` HEAD.** Prior latest validated diary implementation: `c6d04f18ee0e85ea0239ed151b59c151916d834e`. The newer circular-navigation/icon candidate is documented in the appended 20 October section; fetch live main to confirm its final published SHA.

## Product and user acceptance
- **FUNCTIONAL FIRST PASS DEPLOYED; USER VISUAL ACCEPTANCE PENDING.** The user says we are progressing but still far from their Foodnoms-level UI/UX target. Do not present the interface as completed/approved.
- Next work is strictly **screen-by-screen UI revision, beginning with Food Log / Today diary**, then Add/Search, then serving editor. Other screens only after explicit user review/approval or redirected priority.
- Production `rkss25/fitmacros-prod` is READ-ONLY. Preserve 8 agents, 17 skills, 7 original product specs. **Workflow A active; B available** for native/Codex work.

## Implemented application
- Expo Router/React Native TypeScript source: `app/index.tsx`, `onboarding.tsx`, `today.tsx`, `food-log.tsx`, `manual.tsx`, `insights.tsx`, `library.tsx`, `settings.tsx`, shared `src/ui`, domain `src/domain`, demo state `src/data/demo.tsx`.
- Functional local demo account with onboarding, calculated targets, local persistent food entries, source snapshots, serving/meal changes, manual CRUD, date-effective goals, history, Insights widgets and settings resets. No live Firebase/provider integration.
- **12,682** official USDA records created by `scripts/build-usda-catalog.mjs` from fixed USDA FNDDS 2021–2023 and SR Legacy 2018 ZIPs, bundled into app after install/build (2.7 MB generated JSON; web JavaScript entry ~5.7 MB observed). 37 nutrient slots per row, null distinct from zero. FNDDS dishes are nutrient records, not full ingredient-list recipes. Barcode coverage is only a previously verified sample UPC, not broad universal barcode support. No runtime ordinary search API or generative AI.
- Installation still downloads official USDA archives and creates ignored `src/data/usda-*.generated.json`, so a fresh source clone needs build-time internet. Do not pretend data source JSON is committed.

## Evidence for app SHA 8cd4ec6
| Check | Status | Evidence |
|---|---|---|
| Source / TypeScript / lint / Expo web export | PASS | Pre-publication candidate suite and GitHub Actions validate |
| Domain regression | PASS | 10/10 existing tests |
| USDA integrity/source/37 nutrient schema | PASS | 12,682 rows, ID uniqueness and checksum verified |
| Browser functional / responsive smoke | PASS | 14/14 Playwright desktop+mobile prepublication and rendered browser workflow CI |
| Foundation CI | PASS | https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39383221817 |
| Rendered browser CI | PASS | https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39383488684 |
| Verify Lab deployment workflow | FAIL / CONFIGURATION | https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39383488670 — required Actions Vercel config blank |
| Independently inspected Vercel production deployment | READY | ID `dpl_7Qd6MQSEcjBopWX9bmqpHazEZB77`; attributed SHA `8cd4ec6`; https://fitmacros-glass-experience-lab.vercel.app |
| User aesthetic acceptance | PENDING / CHANGES REQUESTED | User explicitly says current UI still far from target |
| Native iOS / Android, installed PWA | NOT TESTED | Do not imply web browser tests cover them |

Vercel project currently `prj_1lAX4B642GVtOON7h5TprFTNyHIO` (earlier `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE` is obsolete). Do not mutate production or configure secrets without authorization.

## What comes next
Use `docs/HANDOFF.md` and `docs/SESSION_LEARNINGS_2026-10-20.md`. Research real Foodnoms diary task flow and current Apple HIG, implement **Food Log diary only** in a complete off-main candidate, test actual desktop/mobile functions and gross layout, publish ONE guarded Lab update, and ask user to visually inspect. Record exact accepted/rejected detail before beginning Add/Search. Do not introduce a third workflow or generic UI redesign.

## 20 October 2026 — approved circular icon/navigation revision
The user reviewed deployed diary screenshot and rejected the dashboard-heavy style, then explicitly approved a **bounded first update** for icon/navigation craft. Use bright filled round nutrient badges with white Lucide outlines: Flame for kcal (#F04438), Ham for protein (#F28A36), Carrot for carbohydrates (#4DA3F5), Droplet for fats (#44B85A), Droplets for water (#38BDF8). Food rows, meal totals and search/library use the same compact five-metric composition. Four logged nutrient totals are distinct from missing/unknown.

Shared header layouts: Food Logs (Share, Notifications, Settings), Insights (Edit), Library (none), Simulator (none); focused Add Food closes via a circular control and hides bottom navigation. Floating capsule nav has Logs / Insights / unlabeled circular Plus / Library / Simulator with enlarged bold Lucide icons and close labels; selection indicator slides between destinations. Simulator route is an explicitly non-computational Lab placeholder to prevent inventing projections. Existing demo workflows and 12,682 USDA records remain unchanged. This is a visual review candidate, **NOT user approved** until actual live feedback.

**Other discussed but not implemented in this first update:** daily centered gesture carousel, compact independent daily metric widgets with shared details, full Nutrient Totals modal and percent modes, and tapping a food for the new all-nutrient detail modal separate from the existing functional serving editor. Do not imply they are done; prioritize after user verifies this pass. Native runtime/PWA installation remain NOT TESTED.
