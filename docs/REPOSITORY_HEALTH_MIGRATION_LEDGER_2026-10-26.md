# Repository health migration ledger — 2026-10-26

Evidence ledger only. The current explicit user instructions, active constitution, and approved interaction reset are authoritative. No retrospective visual approval is implied.

## Protected
Food Logs, Insights, FixedModal, FloatingModal, bottom navigation, current glass and matte interaction timing, widget behavior, platform-specific presentation, demo data and nutritional calculations are protected acceptance baselines.

## Increment 1 — food-result presentation ownership
- New canonical owner: `src/ui/FoodResultContent.tsx`; owns shared result body typography, conditional food metadata, and existing NutrientStrip presentation.
- Migrated consumers: `app/food-log.tsx` (choose; nutrient values for default logging amount), `app/library.tsx` (browse; per-100 nutrient values), and `src/ui/LoggingModal.tsx` (compact; default logging amount). Each caller retains its existing row press handler, feedback, shape, spacing, label, trailing icon and navigation.
- Dark theme uses legible appearance tokens for list result text; light color values and list separator values are unchanged. The existing light secondary-text contrast of approximately 3:1 remains an accessibility issue for separate reviewed refinement. Dark list dividers use the existing shared theme line.
- No changes to modal or navigation owners, component material, press timing, data semantics, products, dependencies or production.

## Evidence
Scoped source assertions and new `tests/app/foodResultPresentationContract.test.ts` added.
Still NOT TESTED: executable typecheck, lint, app/domain tests, catalog check, Playwright, visual light/dark, native devices, Vercel deployed result and user acceptance. GitHub Actions remain DISABLED BY DESIGN.

## Future bounded increments
Migrate true equivalent legacy controls in unfinished pages after owner mapping; introduce typography roles where appropriate; test anchored FloatingModal first-frame stability separately; require executed browser/device evidence and independent scoring before declaring 10/10.
