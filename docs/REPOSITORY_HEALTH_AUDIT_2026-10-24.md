# Glass Experience Lab — Repository Health Audit and Corrective Register
**Date:** 2026-10-25  
**Status:** IN PROGRESS — independent source re-audit and first bounded interaction correction; RH-0 exhaustive semantic closure, RH-1–RH-4 and visual acceptance remain OPEN.  
**Repository:** `rkss25/fitmacros-glass-experience-lab` / `main`  
**Pinned starting commit:** `22754f3b7d3adabf23c8198e4cc86c246df005ef`  
**Pinned starting Git tree:** `40b89ab13405aebedba533405429dbbc4a215afc`  
**Release procedure:** unchanged canonical Workflow A, no branching/PR/force, candidate tree and one guarded fast-forward only.  
**Production boundary:** `fitmacros-prod`, Firebase, billing/auth, nutrition/domain calculations are READ-ONLY.  
**Evidence levels:** SOURCE (actual pinned code); STRUCTURAL GUARD (source assertions); EXECUTED TEST (must actually run); BROWSER; NATIVE; DEPLOYMENT; USER. Never collapse these levels.

## A. Independent baseline and inventory

Live GitHub ref, commit object and recursive tree were reread on October 25. Main matched the handoff's exact SHA and tree; recursive tree reported `truncated:false`, 251 tree entries (files **plus directories**). The commit message was `Repair governance harness and scoped policy checks without hosted validation`. The default Workflow A and opt-in Workflow B skills matched their protected blobs `e263f21e...` and `fbb513f4...`. 8 canonical agent files, 20 skills and **zero** tracked `.github/workflows/` files remain in the tree.

**Code inventory:** 17 Expo `app/*.tsx` entries, 44 `src/ui/*.ts(x)` entries, 6 `src/domain/*.ts`, 3 `src/data/*.ts(x)` = **70 application/source files** (61 app/UI files). All 61 app/UI files were retrieved at the pinned ref for control, typography, literal-color and dependency inventory; the 9 domain/data files were retrieved for export/state/boundary mapping. This is **not** the same as a complete rendered, semantic or platform execution review of every branch. See companion matrix for per-file coverage and exceptions.

**Other inventory:** 22 app tests under `tests/app/` at the starting tree, browser/e2e specs under `tests/browser/` and `tests/e2e/`, source/governance tests under `tests/`, scripts including `audit-repository.mjs`, `verify-workflow-contract.mjs`, `verify-release.mjs`, Vercel/Expo configurations, documentation and canonical agents/skills. No dependency or lockfile changes are proposed in this batch. There is no claim that a test was executed merely because its source was inspected.

## B. Evidence-based findings register

The baseline file/line coordinates below refer to **pinned starting commit**; follow the owner link/current diff for new line coordinates. Confidence specifies source certainty, not screenshot validation. Stable IDs persist across batches.

| ID / severity | Baseline source, actual behavior and expected behavior | Root cause / shared owner / consumers | Disposition and validation |
|---|---|---|---|
| RH-001 P1 | `app/today.tsx:161-176`, `app/food-log.tsx:212-224`: Cancel/Delete Pressables wrap static `FlatSelectionFill` and have no touch-state fill. Required temporary matte feedback, identical neutral resting fill, red text only. | Per-screen duplicate; shared `src/ui/MatteAction.tsx`, `src/ui/useMattePress.ts`; both diary deletion flows. | **FIXED IN SOURCE CANDIDATE**; consumers migrated; static guards added. Browser/rapid-tap/dismissal NOT TESTED. |
| RH-002 P1 | `src/ui/TrendChart.tsx:54-58,83`: selection background `rgba(65,76,92,.07)`; selected x-axis changes to accent. Requirement: clear selected interval in light/dark without obscuring bars. | Selected presentation local to chart; all TrendChart callers including metric detail and goal week. | **CONFIRMED SOURCE WEAKNESS; DEFERRED**. Contrast evaluation and chart regression required; do not change data/axes. |
| RH-003 P1 | `src/ui/MoreSheet.tsx:24-35`: matte menu rows had static fill/no direct pressed material. | Independent row Pressables rather than matte owner; More menu seven destinations. | **FIXED IN SOURCE CANDIDATE**, temporary theme-aware row overlay, unchanged background at rest; native/web feedback NOT TESTED. |
| RH-004 P2 | `src/ui/FormDropdowns.tsx:25-46,55-92`: triggers/options/calendar navigation rely on local Pressables; selected option hardcodes `rgba(157,162,171,.19)` while date cell selection uses green. | Locally mixed resting, selection, press and material roles; food date/selection consumers. | **CONFIRMED FRAGMENTATION, NOT YET CORRECTED**; selection exception/specific dropdown behavior requires design-compatible consumer-wide test. |
| RH-005 P2 | `src/ui/MealDestinationSheet.tsx:69-144`: selected dates and meals use neutral fill, but lack independent touch-fill; destination trigger lacks feedback. | Selection and touch combined locally; Copy/Move destination modal. | **CONFIRMED, DEFERRED** to avoid altering Cartesian Copy/Move and calendar responsiveness without interactive test. |
| RH-006 P1 | `src/ui/kit.tsx:12-28` + `interactionMotion.ts:5-9`: ordinary Button/Chip response changes opacity, not temporary material fill. | `pressFeedback` is generic opacity response; shared Button/Chip and dependent routes. | **CONFIRMED, OPEN**; next bounded shared-owner change must cover all button variants/consumers. |
| RH-007 P2 | Local font-size/weight declarations appear across routes and `src/ui`; full nutrient-label authority already exists in `src/domain/nutrientLabels.ts`. | Style role tokens underused; shared typography roles not centralized; many screen consumers. | **OPEN**; matrix gives source coverage and role targets. Individual numeric declarations are NOT automatically defects. |
| RH-008 P2 | `scripts/audit-repository.mjs:1-19` inventories Git paths/category only; does not understand JSX/interaction ownership. | Inventory-only audit; existing script is canonical improvement target, not a second audit framework. | **OPEN** for RH-4: AST-aware, scoped review diagnostics with intentional-exception support; no new hosted runner. |
| RH-009 P2 | Direct Pressables occur across many route/overlay/calendar widgets. Historical 80 occurrences/44 flagged are NOT current confirmed defects. | Mix of structural, delegated, independent roles; `app` and `src/ui` consumers. | **PARTIAL CLASSIFICATION**, further semantic lifecycle review required. Never blindly replace Pressables. |
| RH-010 P1 | `src/ui/usePressPop.ts` correctly represents glass feedback; `useMattePress.ts` content dimming; `interactionMotion.ts` opacity feedback still overlaps matte actions. | Overlapping motion vocabulary, consumers misclassified. | **PARTIALLY FIXED** via explicit `MatteAction`. Glass owner and existing navigation glide untouched. |
| RH-011 P1 NEW | `src/ui/MealSection.tsx:51-70`: ordinary anchored menu rows call `usePressPop` and scale. Expected matte fill response; menu origin/geometry otherwise kept. | Menu action role incorrectly uses glass hook. | **FIXED IN SOURCE CANDIDATE** through shared matte row. Anchoring and menu semantics untouched; browser NOT TESTED. |
| RH-012 P1 NEW | `src/ui/PeriodNavPill.tsx:7-17`: matte date-nav arrows use `usePressPop` scale. Expected matte surface touch feedback; flat period track. | Glass behavior leaked into matte date navigation. | **FIXED IN SOURCE CANDIDATE** via shared matte row. Actual period stepping NOT TESTED. |
| RH-013 P1 NEW | `src/ui/ModalPresentation.tsx:266-284`: Keep Editing / Discard confirmation repeats static selection Pressables; missing labels on direct buttons. | Same missing confirmation owner as RH-001, discovered outside earlier two routes. | **FIXED IN SOURCE CANDIDATE** through neutral `MatteAction`; discard/dirty control logic preserved; browser NOT TESTED. |
| RH-014 P2 NEW | `app/appearance.tsx:20-35`: persistent selected radio fill but no distinct temporary pressed fill. | Local persistent selection with absent separate feedback. | **OPEN**; preserve radio checked semantics and palette application. |
| RH-015 P2 NEW | `app/profile.tsx:37`: section toggle has minimal direct styling and no visible feedback in source. | Route-owned interactive toggle. | **OPEN**; confirm delegated/inherited styling at runtime. |
| RH-016 P2 NEW | `src/ui/WidgetManager.tsx:88-123`: reorder/add/remove controls rely on generic `pressFeedback` opacity; section controls vary. | Mixed local role ownership in configuration panel. | **OPEN**; no speculative reflow rewrite. |
| RH-017 P1 SUSPECTED | `src/ui/Disclosure.tsx:31-62` measures natural height and uses an Animated height; `ModalPresentation.tsx:175-193` computes height/entrance. Previously reported first-frame reshuffling in WidgetManager FixedModal. | Possible measurement/initial content layout race, not yet demonstrated causally. | **SUSPECTED, NOT CONFIRMED**; requires 320–430px entrance capture + intermediate frames; no source change. |
| RH-018 P2 NEW | `src/ui/MealSection.tsx:103-120`: meal ellipsis currently uses `usePressPop` while ordinary meal actions are matte. | Glass-versus-matte action classification requires a precise intentional-exception check for trigger/icon feedback. | **OPEN / REVIEW**; preserve previously approved shine and anchored menu until classification resolved. |
| RH-019 P2 NEW | `src/ui/kit.tsx:38`: danger button uses a literal light-theme pink resting fill; requirement avoids bright/red confirmation fill. | Local one-theme token rather than material role. | **OPEN**; do not alter without checking all danger-button consumers and contrast. |
| RH-020 P2 NEW | Many screens locally format dates, units, action capitalization and dynamic values (`app/metric.tsx`, `FormDropdowns.tsx`, `MealDestinationSheet.tsx`, `LoggingModal.tsx`). | Formatting and typography authority not yet mapped to each consumer. | **OPEN**; protect nutrient truth, locale and 37 known/null values. |

| RH-021 P1 NEW | `tests/browser/food-log-five-issues.spec.ts:119-122`: browser assertion queried a child element's fill and expected a superseded `rgba(157,162,171,.19)` selection color, not the button's actual current material. | Regression test drift: stale DOM ownership and palette expectation after matte-action migration. | **FIXED IN SOURCE CANDIDATE**: assert both action surfaces use canonical resting neutral material and measure pressed fill during pointer-down; browser EXECUTION NOT TESTED. |

## C. Architecture correction — first bounded candidate

Introduced **`src/ui/MatteAction.tsx`** as a narrow **action content primitive**, NOT a modal type or glass replacement. It uses existing `useMattePress` timing/recovery with explicit resting and pressed colors. Three roles: `selection` (unchanged resting neutral selected material), `row` (transparent at rest, themed pressed overlay), `card` (existing content fill and cardPressed). Extended the hook's optional rest/pressed color arguments without changing its existing callers. Added `selectionPressed` values to light and dark themes, leaving `cardFill`, `flatSelectionColor`, glass surface, action accent, and nutrition palette unaltered.

Equivalent consumers migrated in this candidate: Today and Food Log Cancel/Delete, FixedModal Keep Editing/Discard, More menu row, MealSection anchored action rows, PeriodNavPill arrows. No date data, deletion scope, protected domain code, glass X/Back, main bottom-nav 285ms glide, or fixed-modal geometry is modified. Other matte role families remain pending and should migrate only after their individual semantics are understood.

### Candidate validation boundaries

- **SOURCE CHECK:** Original files were fetched from pinned base; exact replace preimage assertions succeeded; all changed files are complete Git blobs. Static source contract tests updated/added. Git tree/commit comparison and concurrency checks must be confirmed before publication.
- **EXECUTED TEST:** NOT TESTED — this connector session does not have the repository working tree and installed dependencies in an executable checkout. Source patterns are not executed tests.
- **BROWSER:** NOT TESTED; historical 64 pass / 27 fail / 21 skipped result predates this candidate and remains unresolved evidence.
- **NATIVE:** NOT TESTED. Reduced Motion / iOS Liquid Glass / Android and installed-PWA interactions require compatible real execution.
- **DEPLOYMENT:** Not established by constructing candidate source. Verify the existing linked Vercel deployment against exact published SHA after publication.
- **USER:** Visual approval pending.

## D. Cross-component owner map

| Responsibility | Owner | Main consumers / intentional exceptions |
|---|---|---|
| Genuine glass optics/rims/controls | `GlassSurface.tsx` + `usePressPop.ts` | Header X, Back, special floating controls. Never ordinary matte rows. |
| Persistent flat and gliding navigation indicator | `FlatSelectionFill` / `SlidingSelectionFill` | Bottom nav `Shell`, `app/metric.tsx`. Flat at rest; glass during supported native movement only. |
| Matte content dimming | `useMattePress.ts` and `MatteAction.tsx` | Existing `MetricTile`, FoodEntryRow; newly migrated confirmation/row/period arrows. |
| Ordinary generic opacity helper | `interactionMotion.ts` | Several Button/Chip, calendar, form, widget and icon controls: **needs RH-1 classification**, not silently removed. |
| Fixed/Floating presentations | `ModalPresentation.tsx` | Configuration, Edit Food, delete, date pickers, menu, goals; `FullscreenCamera` dedicated exception. |
| Charts and intervals | `TrendChart.tsx`, `chartAxis.ts`, `widgetMath.ts` | Metric detail and Goal Week; no new chart calculation owner. |
| Nutrient naming | `src/domain/nutrientLabels.ts` | widgets, details, goals, modal lists; compact-versus-full exceptions must be audited. |
| Date/calendar math | `weekCalendar.ts`, `monthCalendarMath.ts` | Week carousel, food/date selectors, meal destinations. Food Logs green selected day is intentional. |
| Domain/identity/provenance | `src/domain/*` and `src/data/demo.tsx` | Lab-only data consumers; untouched. |

## E. Intentional exceptions — protect rather than normalize

- **Food Logs day selection:** green `#16A34A`; NOT neutral nav selection.
- **Glass X / Back / header action:** true system glass where eligible, with restrained bloom; NOT matte fill or generic shrink.
- **Bottom nav and metric period tabs:** same neutral sliding material, 285ms bottom glide retained; NOT per-control press fill replacements.
- **Center Plus:** distinct accent and response; untouched.
- **Macro category “Fats”** is not the formal nutrient `Total Fat`.
- **Compact** `Carbs`, `Fat`, `Net Carbs` versus expansive `Carbohydrates`, `Total Fat`, `Net Carbohydrates`; use `nutrientDisplayLabel`.
- **Unit truth:** g solids, mL liquids only with recorded basis/density; all 37 nutrient null/zero distinctions.
- **Long press:** food entry menu must suppress ordinary details and open anchored actions; preserve menu geometry.
- **Resting materials** `#FBFCFD` light/`#202023` dark and dark FixedModal `#1C1C1E` / card `#2C2C2F`; untouched.

## F. Open stages and coverage limits

**RH-0:** file-level inventory achieved; exhaustive per-handler delegation, accessibility name/state, every effect/cleanup and complete typography semantic review **not yet complete**. Continue with per-control challenge/disproof; update matrix to VERIFIED only after tracing consumer behavior.  
**RH-1:** candidate corrects high-confidence shared matte action defects. Button/Chip, form, calendar, chart selection, MealDestination, WidgetManager, profile, appearance and some icon feedback remain open.  
**RH-2:** reusable role-based typography system and full label migration remain open.  
**RH-3:** lifecycle, first-frame modal stability, orphan reachability, hooks/state races, performance measurements and full platform review open.  
**RH-4:** AST-aware inventory/guards and full closure review open. The existing audit script is inventory-only and remains unchanged in this bounded candidate.

**No exhaustive audit closure, full test pass, native correctness, Vercel readiness or visual approval is claimed.** Track release SHAs, tree, manifest and executed checks in the publication record associated with the actual GitHub commit.
