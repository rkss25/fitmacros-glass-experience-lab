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

## Increment 2 — form-label and secondary-page consolidation (26 October 2026)

Pinned parent: `c564afd58880ccd2e0e947e1d1cb164a0be686be`; Workflow A GitHub Direct. This entry is evidence, not a new implementation authorization or visual approval.

- `src/ui/kit.tsx` retains the existing Field's 13px semibold styling as the *single owner* via `FormGroupLabel`. Existing `Field` adopts it. Equivalent chip-group headings in Goals, Profile, Onboarding and Manual Food use the same shared label. Distinct section headings, read-only captions and metric typography stay distinct.
- `app/settings.tsx` replaces the one outdated generic `Panel` with existing `SettingsCard`. Demo Tools now inherits the established secondary-page card rhythm/surface, rather than maintaining an isolated generic-panel treatment. Onboarding panels and the Manual Food panel are intentionally separate contexts not included in this migration.
- `Heading`, `Button`, `Field`, `Chip`, `Panel`, `FormGroupLabel`, `SettingsCard`, and `HelperText` subscribe directly to the appearance context. This ensures token-dependent visuals re-render on theme changes instead of relying on incidental parent updates. It does not alter the established interaction owner or authorize broader materials restyling.
- No modal geometry, navigation owner, widget system, touch lifecycle, gesture, domain, demo persistence, lockfile, production or billing changes. Legacy `Button` remains functional with its current behavior and geometry until a purpose-specific replacement is visually approved.
- Contract guard: `tests/app/sharedFormTypographyContract.test.ts`. Source presence is not executed runtime assurance.

Gate status: Source diff and scoped tests require actual execution. Vercel typecheck/lint/web export are separate deployment evidence; Playwright, native iOS/Android, accessibility review and user visual approval remain pending until run. GitHub Actions stay disabled by design.

## Increment 3 — unfinished secondary-page navigation and materials (2026-10-26)

Baseline: `859f82d6834bf5972db40d4d24c470bb509ee22e`, Workflow A; the latest user authorization is to continue migrating unfinished pages toward established components without redesigning protected experiences. This ledger is a historical evidence record only.

| Finding | Canonical owner | Consumer/fix | Evidence required |
| --- | --- | --- | --- |
| Pages destination buttons are generic legacy neutral controls despite being navigation links | `SettingsPage.SettingsNavigationRow`, composed from existing `MatteAction` | `app/pages.tsx` uses semantic row links with existing text names, exact destinations and chevron navigation affordance; no new press fill | Static assertion, actual tap/navigation, dark/light and mobile review |
| About/Resources use appearance-dependent inline colors without directly subscribing to theme state | `useAppearance` and `tokens.colors` | `app/about.tsx`, `app/resources.tsx` subscribe while retaining exact content and sizes | Source assertion and live automatic-theme transition |
| Simulator placeholder maintains its own base content fill despite the canonical flat card surface | `tokens.flatCardSurface` | `app/simulator.tsx` uses the shared flat card material with unchanged radius, padding, icon and transparent product-status messaging | Source and rendered light/dark screenshots |

Protected boundaries: no changes to `src/ui/MoreSheet.tsx`, Fixed/FloatingModal, `src/ui/Shell.tsx`, `app/today.tsx`, `app/insights.tsx`, metric charts, motion hooks, feedback lifecycle, nutrition domain, persisted data or production. MoreSheet's modal-card rows intentionally keep their previously approved press-in dimming. Secondary-page destination links do **not** inherit that pressed fill, consistent with opt-in feedback ownership. This migration does not invent the Simulator's backend or resources functionality.

Quality: `tests/app/secondaryPageMigrationContract.test.ts` and `tests/browser/secondary-pages.spec.ts` added. Source validation is distinct from actual test execution; browser and native are NOT TESTED until run. GitHub Actions remain disabled by design. User visual acceptance remains pending even after successful deployment.
