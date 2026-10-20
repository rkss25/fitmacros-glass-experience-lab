# fitmacros Glass Experience Lab — concise continuation handoff
Updated 20 October 2026. Source of truth: current GitHub main at rkss25/fitmacros-glass-experience-lab, always fetch fresh SHA. Live Lab: https://fitmacros-glass-experience-lab.vercel.app

## User directive
The user approved the complete Food Logs + linked Insights redesign, NOT icons alone. The complete scope is spelled out in APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md. All approved design and interaction decisions carry forward. User personally performs ALL visual/functional validation. Executor must implement complete requested code, preserve working logic, keep repository clean, publish directly by Workflow A, and supply the live Lab for review. NEVER call READY or automated PASS user acceptance.

## What must exist
Bright rounded and circular shared design; compact screen-specific top headers; floating capsule bottom navigation with bold enlarged icons and sliding active indicator; center unlabeled Plus hides nav in focused logging; centered seven-day swipe carousel without week arrows; compact clickable daily nutrition-goal widgets; Insights 7-day average bar widgets through today; shared weekly/monthly/yearly metric details; four independent meal cards with five nutrient total indicators and icon-based food rows, confirmation trash and category Add; food full 37-nutrient detail modal; full selected-day Nutrient Totals modal with 3 percentage modes. Five icon choices Flame/Ham/Carrot/Droplet/Droplets on bright filled circles with white strokes. Library/search reuse these, without losing USDA catalog, persisted user entries, serving edit and goals.

## Project boundaries
Use latest real Lab main; preserve 12,682 genuine USDA food records built at install from FNDDS and SR Legacy, 37 tracked fields with missing distinct from zero, verified single demo UPC, local demo account/onboarding, persistent food CRUD/historical targets/Insights widgets. No live Firebase/Gemini/provider or fake user data. Simulator currently honest placeholder; real engine is out of this scope. Native iOS/Android and installed PWA actual runtime NOT TESTED.

## Workflow A
No Work, Codex or mandatory local clone. Pin live SHA, inspect full touched files, assemble ONE coherent complete candidate, perform source review/type import hygiene and relevant smoke diagnostics without redundant expensive test cycles, compare source/changed paths and guarded non-force push main once. Verify published SHA and matching READY Vercel Lab. User independently tests/accepts. Workflow B remains available for native/difficult debugging. Do not relabel rejected previous 51be87f6 icon-only release as complete or visually accepted.
