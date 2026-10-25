# Glass Experience Lab — Repository Health Audit and Corrective Register
**Date:** 2026-10-25  
**Status:** IN PROGRESS — second shared-owner correction candidate assembled against published `f1a6772971adc0978ea77b2da11375a9231acdc8`; RH-0 exhaustive semantic closure, remaining RH-1–RH-4 and visual acceptance remain OPEN.  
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
| RH-001 P1 | `app/today.tsx:161-176`, `app/food-log.tsx:212-224`: Cancel/Delete Pressables wrap static `FlatSelectionFill` and have no touch-state fill. Required temporary matte feedback, identical neutral resting fill, red text only. | Per-screen duplicate; shared `src/ui/MatteAction.tsx`, `src/ui/useMattePress.ts`; both diary deletion flows. | **SOURCE-CORRECTED; RUNTIME NOT TESTED**; consumers migrated; static guards added. Browser/rapid-tap/dismissal NOT TESTED. |
| RH-002 P1 | `src/ui/TrendChart.tsx:54-58,83`: selection background `rgba(65,76,92,.07)`; selected x-axis changes to accent. Requirement: clear selected interval in light/dark without obscuring bars. | Selected presentation local to chart; all TrendChart callers including metric detail and goal week. | **SOURCE-CORRECTED in follow-up candidate:** selected column now uses shared `flatSelectionColor`; visual contrast/browser STILL NOT TESTED.. Contrast evaluation and chart regression required; do not change data/axes. |
| RH-003 P1 | `src/ui/MoreSheet.tsx:24-35`: matte menu rows had static fill/no direct pressed material. | Independent row Pressables rather than matte owner; More menu seven destinations. | **FIXED IN SOURCE CANDIDATE**, temporary theme-aware row overlay, unchanged background at rest; native/web feedback NOT TESTED. |
| RH-004 P2 | `src/ui/FormDropdowns.tsx:25-46,55-92`: triggers/options/calendar navigation rely on local Pressables; selected option hardcodes `rgba(157,162,171,.19)` while date cell selection uses green. | Locally mixed resting, selection, press and material roles; food date/selection consumers. | **SOURCE-CORRECTED in follow-up candidate:** shared matte action for dropdown/date triggers, option rows, month arrows, date cells; original green active day retained. Runtime and focus NOT TESTED.; selection exception/specific dropdown behavior requires design-compatible consumer-wide test. |
| RH-005 P2 | `src/ui/MealDestinationSheet.tsx:69-144`: selected dates and meals use neutral fill, but lack independent touch-fill; destination trigger lacks feedback. | Selection and touch combined locally; Copy/Move destination modal. | **SOURCE-CORRECTED in follow-up candidate:** transient feedback now independent from persistent date/meal selection; Copy/Move semantics preserved in source, runtime NOT TESTED. to avoid altering Cartesian Copy/Move and calendar responsiveness without interactive test. |
| RH-006 P1 | `src/ui/kit.tsx:12-28` + `interactionMotion.ts:5-9`: ordinary Button/Chip response changes opacity, not temporary material fill. | `pressFeedback` is generic opacity response; shared Button/Chip and dependent routes. | **SOURCE-CORRECTED in follow-up candidate:** Button/Chip use MatteAction with explicit per-variant resting and pressed fills; onPress remains immediate. Runtime NOT TESTED.; next bounded shared-owner change must cover all button variants/consumers. |
| RH-007 P2 | Local font-size/weight declarations appear across routes and `src/ui`; full nutrient-label authority already exists in `src/domain/nutrientLabels.ts`. | Style role tokens underused; shared typography roles not centralized; many screen consumers. | **OPEN**; matrix gives source coverage and role targets. Individual numeric declarations are NOT automatically defects. |
| RH-008 P2 | `scripts/audit-repository.mjs:1-19` inventories Git paths/category only; does not understand JSX/interaction ownership. | Inventory-only audit; existing script is canonical improvement target, not a second audit framework. | **PARTIAL SOURCE GUARD in follow-up candidate**: existing audit script now enumerates JSX controls with line, labels/state, legacy opacity and syntax issues using TypeScript AST; per-control semantic closure STILL OPEN for RH-4: AST-aware, scoped review diagnostics with intentional-exception support; no new hosted runner. |
| RH-009 P2 | Direct Pressables occur across many route/overlay/calendar widgets. Historical 80 occurrences/44 flagged are NOT current confirmed defects. | Mix of structural, delegated, independent roles; `app` and `src/ui` consumers. | **PARTIAL CLASSIFICATION**, further semantic lifecycle review required. Never blindly replace Pressables. |
| RH-010 P1 | `src/ui/usePressPop.ts` correctly represents glass feedback; `useMattePress.ts` content dimming; `interactionMotion.ts` opacity feedback still overlaps matte actions. | Overlapping motion vocabulary, consumers misclassified. | **PARTIALLY FIXED** via explicit `MatteAction`. Glass owner and existing navigation glide untouched. |
| RH-011 P1 NEW | `src/ui/MealSection.tsx:51-70`: ordinary anchored menu rows call `usePressPop` and scale. Expected matte fill response; menu origin/geometry otherwise kept. | Menu action role incorrectly uses glass hook. | **FIXED IN SOURCE CANDIDATE** through shared matte row. Anchoring and menu semantics untouched; browser NOT TESTED. |
| RH-012 P1 NEW | `src/ui/PeriodNavPill.tsx:7-17`: matte date-nav arrows use `usePressPop` scale. Expected matte surface touch feedback; flat period track. | Glass behavior leaked into matte date navigation. | **FIXED IN SOURCE CANDIDATE** via shared matte row. Actual period stepping NOT TESTED. |
| RH-013 P1 NEW | `src/ui/ModalPresentation.tsx:266-284`: Keep Editing / Discard confirmation repeats static selection Pressables; missing labels on direct buttons. | Same missing confirmation owner as RH-001, discovered outside earlier two routes. | **FIXED IN SOURCE CANDIDATE** through neutral `MatteAction`; discard/dirty control logic preserved; browser NOT TESTED. |
| RH-014 P2 NEW | `app/appearance.tsx:20-35`: persistent selected radio fill but no distinct temporary pressed fill. | Local persistent selection with absent separate feedback. | **SOURCE-CORRECTED in follow-up candidate**; checked radio persists and pressed state is separate. Runtime NOT TESTED.; preserve radio checked semantics and palette application. |
| RH-015 P2 NEW | `app/profile.tsx:37`: section toggle has minimal direct styling and no visible feedback in source. | Route-owned interactive toggle. | **SOURCE-CORRECTED in follow-up candidate**; Profile actions use shared matte feedback and named accessible section actions. Runtime NOT TESTED.; confirm delegated/inherited styling at runtime. |
| RH-016 P2 NEW | `src/ui/WidgetManager.tsx:88-123`: reorder/add/remove controls rely on generic `pressFeedback` opacity; section controls vary. | Mixed local role ownership in configuration panel. | **SOURCE-CORRECTED in follow-up candidate**; add/remove/reorder, headers share matte owner with disabled state preserved. Runtime NOT TESTED.; no speculative reflow rewrite. |
| RH-017 P1 SUSPECTED | `src/ui/Disclosure.tsx:31-62` measures natural height and uses an Animated height; `ModalPresentation.tsx:175-193` computes height/entrance. Previously reported first-frame reshuffling in WidgetManager FixedModal. | Possible measurement/initial content layout race, not yet demonstrated causally. | **SOURCE CAUSE IDENTIFIED AND CORRECTED in follow-up candidate**: after first measurement an initially expanded container changed from natural height to Animated.Value(0) before the effect set its height; initial natural layout now remains authoritative until explicit toggle. Visual reproduction/verification NOT TESTED.; requires 320–430px entrance capture + intermediate frames; no source change. |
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
**RH-1:** two batches now cover high-confidence matte consumers including Button/Chip, form/calendar, destination, WidgetManager, profile, appearance, and selected chart bars in source. Other controls and semantic review remain OPEN; source is not visual proof.  
**RH-2:** reusable role-based typography system and full label migration remain open.  
**RH-3:** shared Disclosure first-frame measurement lifecycle corrected in source; actual browser/native first-frame verification, orphan reachability, other hooks/state races, performance and platform review remain OPEN.  
**RH-4:** existing audit script now includes TypeScript AST JSX-control inventory, location/label/state flags and high-confidence ownership regression guards. Full semantic AST rules, execution and closure remain OPEN.

**No exhaustive audit closure, full test pass, native correctness, Vercel readiness or visual approval is claimed.** Track release SHAs, tree, manifest and executed checks in the publication record associated with the actual GitHub commit.

## G. Follow-up corrective implementation batch — source/evidence ledger

**Starting published main for this batch:** `f1a6772971adc0978ea77b2da11375a9231acdc8`, tree `cf8234f6d82ba7f14791519ad502899cbc883482`. One Workflow A candidate; retain both original protected workflow skill blobs, original resting glass/card/modal palettes, central Plus, navigation travel, date-to-data synchronization and nutrient snapshots. No production or integration file is in scope.

**Confirmed architectural causes addressed in source:** (1) `CollapsibleContent` first rendered an expanded section at natural height, then, after its first measurement, set a state flag that briefly substituted animated height zero before an effect restored the measured height. This created an unintended entrance-time collapse/reflow. Keep natural height until the first *actual state toggle*; animate intentional changes only. (2) Local `pressFeedback` opacity and unresponsive selected Pressables remained in shared Kit, manager, forms, pickers and themes. Route through `MatteAction` without replacing the glass family. (3) Chart selected bars had an almost imperceptible hardcoded neutral column; use the existing flat selection material, not a new metric/axis calculation.

**Touched owners and equivalent consumers:** `Disclosure`, `MatteAction`, `tokens`, `kit` (Button/Chip), `TrendChart`, `FormDropdowns`, `MealDestinationSheet`, `WidgetManager`, `app/appearance`, `app/profile`, existing `scripts/audit-repository.mjs`, and dedicated source-regression tests. Existing selected green DatePicker day remains unchanged; Copy/Move date and meal selections remain flat neutral; disabled reorder controls stay disabled. Immediate actions preserve existing no-navigation-delay behavior while existing delayed feedback remains available for confirmation surfaces. No broad new color for resting cards.

**AST audit interpretation:** the augmented existing script reports **where** JSX controls originate, direct Pressable gestures, explicit accessibility labels, selected/disabled attributes, and remaining legacy-opacity consumer files. It flags controls for review rather than declaring all direct Pressables defective. Its high-confidence guards protect the corrected owners. It is NOT a complete delegated onPress or rendered-hit-target analyzer, and it cannot prove dead files or native semantics.

**Validation scope as authored:** pinned complete preimages, guarded string edits, Git blob contents and shared owner source checks; added `tests/app/repositoryHealthFollowup.test.ts` (source contracts and appearance token assertions). The **published second-batch commit** `307959d6675ccb6f57a207646dacdb3854e5ddf9` reached Vercel but its build FAILED: the configured `npm run typecheck && npm run lint && npm run build:web` command stopped at ESLint with four `react-hooks/refs` errors in `src/ui/Disclosure.tsx:55` due to reading `lastExpanded.current` and `everToggled.current` in render. TypeScript ran before lint without a reported failure; lint FAILED; export and browser NOT TESTED. Exact deployment `dpl_BruWCkURg3e85bieiWWynhxA9kqn`. Follow-up correction keeps the natural-height lifecycle but replaces render-time ref reads with guarded prop/state synchronization; refs are used only inside layout effects. No false deployment or visual PASS until the newer commit is verified. Other app tests, USDA verification, Node audit, Playwright, accessibility/device, Reduce Motion and first-frame capture remain **NOT TESTED**; do not misrepresent as PASS. Follow Workflow A candidate tree/compare/concurrency and publication verification before claiming a published checkpoint.

**Still open — do not sign off:** RH-0 exhaustive per-control, per-state and platform inventory; RH-1 remaining custom gestures and glass/matte classification (especially Meal ellipsis); RH-2 canonical typography migration, formatting and truncation/reflow validation; RH-3 native/web entrance capture, lifecycle/focus/performance/a11y and dead-code proof; RH-4 executed AST guard and red-team closure, full regression evidence and user visual acceptance.

## H. Build-blocker follow-up — October 25, 2026

- **Observed actual failure:** Vercel build for published `307959d6675ccb6f57a207646dacdb3854e5ddf9` ended `ERROR`. Once team build-log access was granted, logs named **four `react-hooks/refs` ESLint errors** at `Disclosure.tsx:55`; the newly introduced render expression read mutable refs. Earlier source-only checks had missed this. This release was *not deployable* and has no user visual acceptance.
- **Corrective owner:** `CollapsibleContent` only. Use React's guarded render-phase prop/state synchronization (already established in the Lab's `FixedModal`) to represent whether a real expanded-prop transition has occurred. Keep the `lastExpanded` ref strictly inside `useLayoutEffect`; let layout capture update natural height, with no first-frame animated zero for initially expanded sections. Update the test to prohibit ref-based render ownership.
- **Required gate:** Read Vercel's exact newer commit and state. `READY` is a build/deployment gate, **not** proof of a stable modal entrance; 320–430px frame-capture, Reduced Motion, repeated opens, keyboard/focus and user visual signoff remain open.
