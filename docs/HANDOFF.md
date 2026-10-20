# COPY-PASTE NEXT-SESSION HANDOFF — fitmacros Glass Experience Lab
Date: 20 October 2026
Project: `rkss25/fitmacros-glass-experience-lab`
Branch: `main`
Implementation checkpoint: `8cd4ec69f4c6407fe8aa1285a8c4e3af53fc7214`
Live Lab: https://fitmacros-glass-experience-lab.vercel.app
Workflow: **A — ChatGPT Direct GitHub (ACTIVE)**; B — Codex Local GitHub-Connected Repo retained for native/device/difficult debugging.

## Your mission
Continue improving the existing **functional** Lab app **SCREEN BY SCREEN, starting with the Food Log diary/Today screen**. The user reports we are making progress but are still very far from Foodnoms-level visual quality. **Do not treat the current UI as approved.** Preserve the app's functionality, nutrition integrity and current source while improving UX. User will personally verify and approve visuals on the deployed Lab. Do not reopen workflow debates, demand a new tool environment or rewrite the entire application.

## Read first
1. Fetch live Lab `main`; record new SHA. Do not rely on this handoff's implementation SHA if a later documentation commit exists.
2. Read `AGENTS.md`, `docs/DEVELOPMENT_WORKFLOWS.md`, `docs/SESSION_LEARNINGS_2026-10-20.md`, `docs/CURRENT_STATE.md`, `docs/QUALITY_GATES.md`, relevant original product contracts, `.agents/skills/apple-hig-ux/SKILL.md`, `design-system-and-visual-craft`, `nutrition-and-food-logging`, `visual-accessibility-functional-qa`, and release skill. Production `rkss25/fitmacros-prod` is reference-only, never a write target.
3. Review the **actual latest Foodnoms iOS food diary experience and relevant Apple HIG**. Derive task flow, hierarchy, typography, spacing, density, controls and navigation; no copying protected branded assets/code.

## Session accomplishments
- Published one functional Foodnoms-inspired first-pass app to Lab `main`: compact Food Log with weekly date strip, macro goal rings, grouped meals and Add Food; searchable food and serving editor; USDA Library; customizable Insights; demo welcome/onboarding/Settings.
- **12,682** official USDA FNDDS 2021–2023 and SR Legacy 2018 food records packaged locally after build, with unique FDC IDs, source provenance, 37 nutrient slots and null-vs-zero handling. FNDDS prepared dishes are nutrition records **not ingredient-list recipes**. Only verified sample UPC retained; no fake barcode coverage, no AI ordinary food search.
- Preserved locally persistent demo entries/profile/widgets, date-effective targets, diary CRUD and Insights behavior.
- TypeScript, ESLint, 10 domain tests, USDA integrity checks, Expo web export and **14/14 Playwright desktop/mobile** interactions passed.
- CI for app commit: Validate Lab foundation PASS `39383221817`; Lab rendered browser QA PASS `39383488684`. Verify Lab deployment FAIL `39383488670` because required GitHub Actions configuration values are blank. **Vercel was independently READY** at same commit via deployment `dpl_7Qd6MQSEcjBopWX9bmqpHazEZB77`.
- iOS/Android simulator/device, installed PWA and aesthetic acceptance have NOT been completed; be honest.

## Critical learnings
- Keep user-approved **Workflow A**: complete detached candidate, prepublication functional/browser checks, one guarded non-force update of Lab `main`, then exact Actions/Vercel verification. **Workflow B** is available for later native/Codex-heavy work; no ad hoc Workflow C or unapproved mid-task switching.
- Stop tool loops. Playwright screenshots are review evidence, not a reason to endlessly transfer/encode images. Do not claim independent agent execution if the same AI performed sequential roles.
- **Separate PREVIEW READY from VISUAL ACCEPTED**. Shipping one functionally tested Lab screen iteration allows the user to assess visuals. The user alone can approve it. Do not block the entire Lab review for subjective preapproval; serious functional/a11y issues must still be fixed before publishing.
- Preserve accepted interactions and UI outside current ticket. No generic cards/decorative background, redundant explanatory copy, giant simultaneous redesign, or speculative new caching/Firebase.
- Beware retained hidden route instances and selectors: recent Playwright failures involved duplicate hidden Food Log controls. Tests were changed to visible matches; verify actual focus/overlay/navigation behavior if modifying those components.
- The bundled USDA source is a build-time network download. Do not describe the clean source checkout as containing 12,682 committed records; built app has offline local search. Performance/bundle costs require measurement.

## Next ticket: FOOD LOG (one screen first)
**Scope A: Food Log / Today diary only.** Inspect `app/today.tsx`, `src/ui/Shell.tsx`, `src/ui/kit.tsx`, `src/ui/tokens.ts`, `src/data/demo.tsx`, relevant pure domain logic/tests. Compare the deployed desktop and mobile Food Log to current Foodnoms diary UX. Improve visual hierarchy, density, date navigation, calories/macros overview, grouped meals, visible nutrient row values, Add Food affordance, editing affordance, dividers, empty states, and responsive navigation without removing functionality. Account for safe areas, touch targets, dynamic text, keyboard and accessibility.
**Do not redesign Insights, Library or onboarding concurrently.** Preserve their navigation and data updates.
**Scope B, only after user feedback/acceptance of diary:** Food Log Add/Search (`app/food-log.tsx`)—search relevance, large USDA data discoverability, category filtering, serving and meal entry flow.
**Scope C, after that:** Food/serving editor, all 37 nutrients, edit/delete/cancel/return behavior; preserve nutrient snapshots and barcodes.
Other screens follow later, with user choosing priority.

## Acceptance procedure for each screen
1. Build/verify complete revision **off-main** using Workflow A, with zero incidental feature removal or new touched-scope console/a11y warnings.
2. Run actual relevant tests, Expo TypeScript/lint/build, Playwright phone+desktop actions/screenshots; correct serious bugs first.
3. Publish **one complete screen-scoped candidate** to Lab `main` (guarded non-force fast-forward, never incremental main fixes).
4. Verify exact main SHA, CI and Lab Vercel READY SHA/URL. Clearly report independent verifier CI failure if still unconfigured; do not confuse it with deployed READY.
5. **Let user visually review the live Food Log**. Note specific accepted/rejected details and only then proceed with next screen/subflow. Use the user's review as the aesthetic gate, not maker optimism.
6. Update current state, decisions, lessons and handoff whenever delivering.

## Limits and known blockers
- Lab Vercel project: `prj_1lAX4B642GVtOON7h5TprFTNyHIO` (recheck live; older ID in legacy notes is obsolete). Live: `https://fitmacros-glass-experience-lab.vercel.app`.
- Failed deployment-verification GitHub Action needs `LAB_VERCEL_PROJECT_ID`, `LAB_VERCEL_TEAM_ID`, `LAB_DEPLOYMENT_URL`, `VERCEL_TOKEN`. Do not invent/commit token.
- No live Firebase, commercial billing, Gemini normal search, barcode camera, device-native PASS or production `fitmacros-prod` writes.
- Native iOS/Android remain NOT TESTED. User did not approve current aesthetics; do not call the full design complete.

**Immediate action:** perform the **Food Log / Today** screen review and one focused complete implementation using Workflow A; deploy so user can inspect it. No extended new planning exercise or another tool-workflow detour.

## 20 October 2026 — approved circular icon/navigation revision
The user reviewed deployed diary screenshot and rejected the dashboard-heavy style, then explicitly approved a **bounded first update** for icon/navigation craft. Use bright filled round nutrient badges with white Lucide outlines: Flame for kcal (#F04438), Ham for protein (#F28A36), Carrot for carbohydrates (#4DA3F5), Droplet for fats (#44B85A), Droplets for water (#38BDF8). Food rows, meal totals and search/library use the same compact five-metric composition. Four logged nutrient totals are distinct from missing/unknown.

Shared header layouts: Food Logs (Share, Notifications, Settings), Insights (Edit), Library (none), Simulator (none); focused Add Food closes via a circular control and hides bottom navigation. Floating capsule nav has Logs / Insights / unlabeled circular Plus / Library / Simulator with enlarged bold Lucide icons and close labels; selection indicator slides between destinations. Simulator route is an explicitly non-computational Lab placeholder to prevent inventing projections. Existing demo workflows and 12,682 USDA records remain unchanged. This is a visual review candidate, **NOT user approved** until actual live feedback.

**Other discussed but not implemented in this first update:** daily centered gesture carousel, compact independent daily metric widgets with shared details, full Nutrient Totals modal and percent modes, and tapping a food for the new all-nutrient detail modal separate from the existing functional serving editor. Do not imply they are done; prioritize after user verifies this pass. Native runtime/PWA installation remain NOT TESTED.
