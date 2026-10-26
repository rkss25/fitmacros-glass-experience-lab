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

## Increment 4 — canonical single-select form choice rows (2026-10-26)

Pinned parent: `02e3aa4f879ba5f059acc75eaf0ab5215c8a0e10`; Workflow A. This ledger records what changed, not independent visual approval.

- **Duplicate owner:** `src/ui/kit.tsx` adds a small typed `ChoiceOptions` composition of the *existing* `Chip` (which itself owns `MatteAction`, selected surface, accessibility and no additional press fill). The new owner only renders the common 8px-spaced row, optional wrapping, stable option keys, selection mapping and callback forwarding. It introduces no new opacity, timers, touch layers, glass, motion or visual palette.
- **Value/label presets:** `src/ui/choicePresets.ts` centralizes the identical BMR sex order/labels used on Profile and Onboarding, plus settings-oriented activity labels used on Goals and Profile. Onboarding deliberately retains its distinct explanatory activity labels and shorter goal labels. Meal labels and weight-pace options remain with their respective screens because those are screen-specific product inputs.
- **All equivalent consumers migrated:** `app/goals.tsx` (goal, activity), `app/profile.tsx` (BMR sex, activity), `app/manual.tsx` (meal), `app/onboarding.tsx` (BMR sex, activity, goal, pace) — nine former hand-mapped chip rows now share the same composition. Their original option values, order, selection predicates, no-fill chip behavior, original state update callbacks and surrounding form spacing remain unchanged. Existing `FormGroupLabel` remains the owner for heading typography.
- **Boundaries:** do not touch food listing, Insights, Shell, navigation, Fixed/Floating modal composition or motion, the `Chip` implementation, data/domain model, targets and profile calculations, billing, production, or packages. Legacy solid action buttons remain intentionally unchanged pending purpose-specific design approval.
- **Evidence gate:** `tests/app/choiceOptionsMigrationContract.test.ts` asserts shared ownership, complete consumer migration, original business callbacks and protected press semantics; `tests/browser/form-choices.spec.ts` exercises real selectable-state changes. Those tests are not considered passed until executed. Typecheck, lint and web export via Vercel are independent gates, and user visual acceptance, native/device and browser pointer verification remain pending. GitHub Actions stay disabled by design.

## Increment 5 — text-only action ownership; legacy solid actions deliberately deferred (2026-10-26)

Baseline `6271bc6a4bb276d7568a7612521d82ae7f16b49c`, Workflow A GitHub Direct. This is evidence, not visual approval.

### Audit first — role classification and decision

| Existing action | Current owner/consumer | Approved behavior and scope decision |
| --- | --- | --- |
| Profile Edit/Done (Personal Information, Body Details) | Local `MatteAction` markup in `app/profile.tsx` | Equivalent text-only action; migrate to canonical `kit.TextAction` with `inline-edit` role; keep exact accessible section label, 44px hit area, colors, typography and immediate callback, **no pressed fill** |
| Onboarding Skip to demo | Local `Pressable` and `pressFeedback` opacity in `app/onboarding.tsx` | Equivalent text-only command; migrate to `kit.TextAction` with `quiet-navigation` role; preserve 10px padding, muted text, immediate enterDemo / route replacement. Remove legacy opacity feedback because the current approved text-only role has no added press effect |
| Primary form submits (Welcome, Onboarding, Goals, Profile, Manual Food) | Already one shared `kit.Button` via `MatteAction` | **Do not create a duplicate shared button.** No visual replacement for retired generic solid legacy buttons is approved. Keep their existing material, route, payloads and callback semantics until a purpose-specific treatment is approved and browser/native evidence can be collected |
| Secondary and destructive Demo Tools commands | Already one `kit.Button` shared owner | Keep original two-tap reset warning and state, button kinds and callback timing. A destructive button is **not automatically** the same as the separate approved neutral confirmation-action material; no silent conversion |
| Glass X/Back/header, floating actions, matte menu rows, flat utility glyphs | Existing specialized owners | Protected; no changes to their focus, optics, scale, fill or release/dismiss sequencing |

### Implementation

`src/ui/kit.tsx` now owns `TextAction` for two explicit roles with exact existing role-specific geometry/typography and delegates hit/accessibility/dispatch to `MatteAction` with **no** explicit feedback. `app/profile.tsx` and `app/onboarding.tsx` migrate the in-scope duplicated text actions. The profile source-ownership test is updated; `tests/app/textActionPurposeContract.test.ts` and `tests/browser/text-action-roles.spec.ts` add dedicated guard coverage. No screen's data model, modal, navigation chrome, logs, insights, user persistence, locked tokens, dependencies or native-specific layout logic changed.

### Evidence and remaining gates

Source match/diff can verify intended owners and preservation, **not** visual parity. Need executed `npm run typecheck`, `npm run lint`, `npm run test:app`, browser rapid taps and no-fill states, 320–430px responsiveness, theme change, Safari/PWA, native devices, and user visual acceptance. Vercel READY is only build/deployment evidence. GitHub Actions remain disabled by design. No unapproved redesign of legacy solid primary/secondary/destructive actions.

## Increment 6 — remove truly redundant Check/Close actions (26 October 2026)

Pinned parent: `afc0e8c10dac88e89fe9936b8e4552c36aa2fbcf`; Workflow A. User decision: if an old button genuinely duplicates the fixed modal's existing Check or Close, remove the redundant button. **Not** an instruction to discard unique actions, change X into Save, or redesign modal geometry.

### Audit and correction

| Location | Duplicate body action | Canonical existing owner | Implementation |
| --- | --- | --- | --- |
| `app/manual.tsx` | `Save manual food` legacy Button, `onPress={save}` | `FixedModal onConfirm={save}` → header Check | Remove second Save and unused import. Give header Check the accessible name `Save manual food`. Form validation, nutrient snapshots, meal and date, dirty-discard confirmation, and save event are unchanged. |
| `src/ui/LoggingModal.tsx` review | `Confirm & Save` body MatteAction, `onPress={save}` | `FixedModal onConfirm={screen==='review'?save:undefined}` → header Check | Remove body CTA, give header Check accessible name `Confirm food log` in review only. Suggestions and search retain no right Check. Portion errors and entry creation are unchanged. |
| `app/food-log.tsx` serving editor | `Save changes` or `Add to diary` body Button, `onPress={save}` | `FixedModal onConfirm={save}` → header Check | Remove body button; preserve accessible Check name for edits/new food, validation, and entry identity; retain Find Barcode and separate Delete confirmation. |

### Intentionally retained after duplicate audit

- No body Save action duplicated the header Check in `src/ui/FoodDetailsSheet.tsx`, `src/ui/WidgetManager.tsx` or `src/ui/MealDestinationSheet.tsx`; their header Check remains the sole save/confirm owner.
- Goals/Profile are stand-alone screens without an equivalent header Check. Their Save actions remain essential. Welcome/Onboarding continue unique navigation/submission flows.
- Settings' destructive Reset Demo Data is a separate two-step confirmation, not a modal Close. FloatingModal Cancel/Keep Editing/Discard/Delete are explicit choices, not duplicates of a FixedModal X. All preserved.
- No changes to modal appearance, glass glow/elastic feedback, navigation, Logs/Insights widgets, nutrition domain, data/persistence, dependencies or `fitmacros-prod`.

### Evidence

`tests/app/modalActionDeduplicationContract.test.ts` asserts the three sole Check owners, accessible names, unchanged validation/dirty guards and protected shared modal. `tests/browser/demo.spec.ts` now uses the header Check for both original happy-path logging journeys and asserts one accessible save per surface. Source verification is not executed browser/native evidence. Pending separately: actual app unit tests, Playwright web/iOS/Android, dark/light UI, keyboard handling, invalid-form checks and user visual acceptance. GitHub Actions remain disabled by design.

## Retrospective audit-first correction — Increments 1–6 (2026-10-26)

**Authority:** newest user instruction to correct redundant or unnecessary designs/abstractions before more page migration, on top of existing component and modality contracts. Historical Increment 5 claims above remain retained as an audit trail but are **superseded for current implementation** by this entry.

**Audit classification:**
- **Increment 1 — keep:** one `FoodResultContent` services three distinct screen contexts, with parent-owned behavior; there is no equivalent Check/Close duplicate to remove. Keep documented dark/light subtitle contrast debt for separate visual review.
- **Increment 2 — keep, visual acceptance pending:** `FormGroupLabel` is used by the shared `Field` and multiple form groups. The Demo Tools `Panel`→`SettingsCard` swap changes layout rhythm; it is a real visual migration, **not** duplicate removal. Preserve pending rendered review.
- **Increment 3 — keep pending visual acceptance:** `SettingsNavigationRow` currently has one page consumer, but maps four functional destinations. Those links cannot be deleted as Check/Close duplicates; its navigation affordance and tap behavior still need browser review. The Simulator placeholder material changed; not duplicate removal.
- **Increment 4 — keep:** `ChoiceOptions` is used by nine equivalent single-select form groups and correctly delegates to the one existing `Chip` owner. Option labels/semantics are still screen-owned.
- **Increment 5 — **corrected here**:** the newly introduced `TextAction` had only **one consumer per role**, provided no unique shared interaction behavior, and silently changed Onboarding Skip from its original `Pressable` + `pressFeedback(pressed,'control')` opacity. Remove `TextAction`, its role styles and obsolete source-contract test. Restore exact pre-Increment-5 Profile Edit/Done `MatteAction` and Onboarding Skip `Pressable` source, preserving original callback, styling and accessibility. Rebase the health guard on the restored Profile owner and rewrite the existing browser test to assert original pressed opacity.
- **Increment 6 — keep:** three redundant body Save actions were truly removed from Manual Food, food logging review, and Food Search editor, with existing FixedModal Check left as sole save owner. Destructive/reset, full-page save, and other distinct functional actions are not duplicates and must not be removed.

**Scope / safe migration discipline:** The corrective repository change touches only `src/ui/kit.tsx`, `app/profile.tsx`, `app/onboarding.tsx`, `tests/app/repositoryHealthFollowup.test.ts`, `tests/browser/text-action-roles.spec.ts`, adds `tests/app/retrospectiveOwnershipGate.test.ts`, removes obsolete `tests/app/textActionPurposeContract.test.ts`, and appends to this ledger. All other files, including modal/feedback primitives, Logs/Insights screens, nutrition domain, storage, onboarding/profile business logic, and production, remain unchanged.

**Evidence:** anchored comparison to exact repository checkpoint before Increment 5 for four restored files; candidate source assertions and guarded diff. Live `npm run test:app`, `npm run test:browser`, native iOS/Android screenshots, accessibility audit, and user visual approval are **NOT TESTED** until independently executed. Vercel TypeScript/lint/web export is separate build evidence. No GitHub Actions or extra development environment.

**Next gate:** Run accumulated executable tests and rendered light/dark UI parity in a permitted local Workflow B (only if explicitly selected) or another explicitly authorized test setting. Then reassess Demo Tools/Pages visual migration before further typography/material/button restyling. 10/10 remains an unverified target.

## Audit-led regression campaign — test-source increment (2026-10-26)

Pinned source: `7703c1f76669658dd332d6e7d9a3ae906aadb4dd`. Scope: **testing and evidence only**; no application, material, modal, domain, theme-token, motion, navigation, dependency or production changes. The existing Git-linked Vercel deployment at this commit was independently reported READY, with TypeScript, lint and Expo web export passing. It is **not** evidence of pointer interaction or native visual parity.

**Environment limitation:** the ChatGPT local execution container has Node 22 and Python but no access to the private checked-out repository or outbound DNS for GitHub/Vercel, and there is no authorized hosted browser runner. GitHub connector supports read-only source retrieval and Git-Direct delivery; it cannot run the app or Playwright. The test scripts below were added to the repository for an explicitly local/browser run; they are **NOT EXECUTED** by that addition. Do not create GitHub Actions, Vercel sandbox/extra environment, or pretend static source preflight is browser QA.

**New runnable browser gate:** `tests/browser/repository-regression-gate.spec.ts`, covering:
- Manual Food's sole header Check, invalid save, Close→Discard confirmation, Keep Editing and final Discard.
- Quick Log review's sole Check, invalid portion handling and distinct dirty-cancel behavior.
- Food Search's sole Add to Diary Check, invalid amount blocking and successful correction.
- Demo Tools' unique two-step destructive reset.
- Light→Dark→Light theme surfaces across Pages and Demo Tools, rapid preference changes, and 320–430px/desktop overflow regression.

**Local execution commands**, to run *in a real current repository checkout*, without hosted GitHub Actions:
```sh
npm ci
npm run agents:verify
npm run workflow:verify
npm run audit
npm run test:app
npm run data:verify
npm run typecheck
npm run lint
npm run build:web
npx playwright test tests/browser/repository-regression-gate.spec.ts --project=desktop
npx playwright test tests/browser/repository-regression-gate.spec.ts --project=mobile
npm run test:browser
```

The Playwright configuration uses a local web server and a mobile Chromium device emulation. This is **not native iOS Safari/WebKit**, and not actual iOS/Android QA. Its HTML report and failure traces/screenshots belong in the locally run test evidence. Record exact GitHub SHA, project names, failed assertions, browser version, console/accessibility warnings and screenshot links before claiming test PASS. Do not grant 10/10 or release acceptance without hands-on behavior and user visual review.

**Next gate:** execute this suite in an authorized reachable local browser environment; classify real failures versus stale/incorrect assertions. Fix confirmed defects in separate scoped guarded increments. Do not resume cosmetic page migration merely because Vercel is READY.

## Corrective increment — month-dependent FixedModal height (26 October 2026)

**User-reported issue:** two genuine iPhone-browser screenshots show Copy Breakfast opening at different vertical positions for October versus November 2026. Calendar month is the only changed state; October renders 5 rows and November 6.

**Source root cause:** `src/ui/MealDestinationSheet.tsx` calculated `sheetHeight=340+weekCount*39` and supplied that as `compactHeight` to the shared FixedModal, which supported that one-off outer-height override. The shared default was only 90% of usable viewport.

**Correction:** `src/ui/ModalPresentation.tsx` now uses the single `Math.round(usable*.95)` outer height for all FixedModal consumers. The old `compactHeight` API is retired entirely (no other consumer uses it); `MealDestinationSheet` removes the one-off week-derived geometry and no longer forces non-scrolling content on taller viewports. Month rows can vary without resizing the sheet. The existing internal ScrollView owns overflow. No changes to FloatingModal, calendar calculations, meal selection, copying/moving logic, fixed-header appearance, X/Check, motion, dark materials, bottom attachment, or protected Food Logs/Insights.

**Regression checks added:** `tests/app/fixedModalViewportContract.test.ts` asserts source ownership, four/five/six-row counts, 95% height and no compact override. `tests/browser/fixed-modal-viewport.spec.ts` uses actual DOM measurements to verify Copy 5→6→5 and Move 5→6 month transitions keep the same viewport-relative top, bottom and height. The prior screenshots prove a **failure before correction**, not a pass afterward. Tests are NOT EXECUTED unless explicitly run in a real reachable browser/native environment. GitHub Actions remain disabled by design; Vercel typecheck/lint/export and user iPhone review must be recorded separately.

## iPhone regression follow-up — six-row Copy/Move calendar (26 October 2026)

User screenshots from the exact deployed 95%-FixedModal build show **outer sheet height corrected**, but October's five-row calendar remains shorter than November's six rows and moves the Destination Meals group and helper text. Fix only the missed inner-layout invariant: canonical `src/ui/monthCalendarMath.ts` generates exactly 42 consecutive Monday-first dates for all months, with muted real adjacent-month dates as `MealDestinationSheet` already displays. Do not introduce blank cells, special per-month padding, date restrictions or another sizing wrapper. Add a non-visual `destination-calendar-card` test ID for DOM geometry regression; no visual styles, gesture changes, selection/copy/move handlers, shared FixedModal, charts, metric detail or data changed.

Updated `tests/app/compactCopyMoveAndNavigation.test.ts` checks 42 dates, Monday alignment, continuity and month bounds; `tests/app/fixedModalViewportContract.test.ts` checks all month counts; `tests/browser/fixed-modal-viewport.spec.ts` measures outer 95%-sheet AND inner calendar-card height / Destination Meals vertical position across October→November→December and Move. Source checks ≠ executed Playwright ≠ actual iPhone user acceptance. The user also requested a discussion of visual refinement for Food Logs metric detail; no redesign or layout change was made to that protected surface pending explicit design direction.

## Approved bounded visual refinement — Food Logs metric chart + Copy/Move summary grouping (26 October 2026)

Pinned parent: `03495e3490a344fe3b581e868386544f61d903cc` and latest user approval to proceed with two previously discussed layout refinements. **Audit first:** the Food Logs `GoalWeekSheet` chart card was `flex:1` but its actual `TrendChart` remained capped at 255 layout units; on tall mobile screens that left large empty bands around an undersized plot. Copy/Move's `MealDestinationSheet` placed the contextual selection summary as a *separate* sibling of the Destination Meals label/dropdown group, creating an unnecessary outer-section gap.

**Scoped corrections:** `GoalWeekSheet` now measures its existing chart-card layout and sizes only the enclosed `TrendChart` to the card's inner height, maintaining the existing 9-unit card padding, stable card geometry and fallback minimum on compact screens. The card's `minHeight` remains anchored to the pre-existing viewport-derived safe height to avoid size-feedback loops. No calculation, y-axis scaling, seven-day data, meal colors, chart selection, partial/unknown nutrient semantics, headline, meal cards or period navigation changes. Shared `TrendChart` and global chart primitive are unchanged to protect Insights.

`MealDestinationSheet` retains the original six-row calendar, existing card geometry, dropdown, anchored FloatingModal, validation, X/Check actions and 95%-viewport FixedModal. Its status/helper text now belongs directly under the Destination Meals selector with a small explicit inner gap, not another outer-section gap. No new button, visual material, label, selection calculation or calendar date rule.

**Checks:** add `tests/app/metricDetailLayoutContract.test.ts` to lock sizing ownership and protected content; add `tests/browser/metric-detail-layout.spec.ts` to measure chart/card fill and Copy/Move summary spacing in a real viewport, on both desktop and mobile Chromium. These tests are **added but NOT EXECUTED** until run. Source inspections and Vercel build (typecheck/lint/web export) are separate from actual browser/native/iPhone acceptance. GitHub Actions stay disabled; no production changes.

## RH0-A — Historical Move persistence and durable food editing (26 October 2026)

**Workflow A base:** `896629605c49cf0e3db25812718cff4f99588e60`. Scope is RH0-01, RH0-02 and RH0-03 of the independent health audit. No visual design, chart, calendar, glass, nutrient calculation, USDA catalog, authentication, Firebase or production changes are authorized. Prior user visual non-acceptance of the tiny chart-layout refinement remains an OPEN visual gate and is not affected by this correction.

**Audit-first ownership:** `src/data/demo.tsx` is the sole demo diary store/hydration and durable edit owner. It displayed immutable generated `demoHistory` over persisted `state.entries`, but `updateEntries` only mapped persisted records and therefore dropped edits/moves of never-before-edited historical IDs. Food Search `app/food-log.tsx` invoked a Promise-returning `updateEntry` without awaiting, so failures bypassed its synchronous catch and the editor navigated away prematurely. Food Details already awaited the callback, but lacked a synchronous repeated-submit guard. `app/today.tsx` displayed Move success before the promise resolved.

**Correction and limited shared data ownership:**
- `src/data/diaryEntries.ts` exports small **pure** upsert and history-overlay operations consumed by `DemoProvider`; preserve persisted historical ID overrides and deletion tombstones, original IDs/grams/meal/date/nutrient known/null snapshots, and existing order. No new persistent field or schema version required.
- `src/data/demo.tsx` removes duplicate `updateEntry` / `updateEntries` save implementations. Both delegate to ONE promise-returning `saveEditedEntries`, serialized after preceding queued writes. The UI state updates only after `AsyncStorage.setItem` resolves; a rejected write propagates and does not optimistically report success. The existing app-wide non-diary state persistence effect remains untouched.
- `app/food-log.tsx` uses this same durable upsert for **both** adding and editing from the Food Search editor, awaits it before navigation, disables the Check action while pending and guards rapid duplicate commands. It remains a distinct UI from Food Details, LoggingModal and Manual Log.
- `src/ui/FoodDetailsSheet.tsx` retains its separate logged-snapshot/date/meal editing and awaited save, now guarding duplicate Check invocations and unsafe Close during pending writes.
- `app/today.tsx` awaits durable Move, reports success and dismisses only after it resolves; `src/ui/MealDestinationSheet.tsx` owns the failed-move inline error, retry affordance and pending Check guard while retaining the 95%-height sheet, six-row calendar and meal selection.
- Copy, delete, dashboard widgets, generated history fixtures and all nutrient logic are untouched; no new UI material/animation treatment or generalized button is introduced.

**Evidence ledger:** `tests/app/demoDiaryPersistence.test.ts` checks historical override persistence and reloaded visibility, no source resurrection, deletion tombstones, null nutrients and nonduplication. `tests/app/rh0DurableEditContract.test.ts` statically enforces the actual store and handler ownership and pending guards. `tests/browser/rh0-diary-durability.spec.ts` exercises generated-history Move across reload, storage failures/retries, and food editor refusal to close on rejected writes. **Source checks are not executed application or browser tests.** Run full `npm run test:app`, `npm run typecheck`, `npm run lint`, `npm run build:web`, scoped browser tests and device QA in an authorized environment and record exact revision and failures. Vercel READY is only build/deployment evidence. GitHub Actions remain disabled. Pending: independent cross-platform execution and user acceptance.

## RH0-B — Browser regression-suite reliability (26 October 2026)

**Pinned source:** `4aae15d52006f5afbc1f5c230ee488313d300024`. This bounded test-only increment preserves the RH0-A application correction and all UI/interaction/food-domain files.

**Confirmed failure mode:** The shared Playwright fixture already installs a stable browser time, **2026-10-22 12:00 UTC**. Tests elsewhere independently read the live **Node/CI host** date (`dateKey()` in `rh0-diary-durability.spec.ts` and `new Date()` in `today-revision.spec.ts`), producing expected dates inconsistent with the browser's actual generated history and picker. This explains the apparent hardcoded-date fragility; fixed October/November UI expectations elsewhere are deliberate test scenarios and **must remain** anchored to the canonical fixture until a separately approved fixture update.

**Corrections:**
- `tests/browser/support/fixtures.ts`: own `BROWSER_CLOCK_ISO`, `BROWSER_FIXED_DAY` and pure UTC `fixedBrowserDayOffset` for date expectations; keep Playwright's `clock.install` and the app clock untouched.
- `tests/browser/rh0-diary-durability.spec.ts`: historical Move now selects the actual frozen-history date at -12 days and verifies `meal-entry-demo-history-12-0` by immutable ID on source/destination/reload, never an arbitrary first visible food.
- `tests/browser/today-revision.spec.ts`: picker relocation now uses the same frozen clock; the deletion confirmation compares against the frozen logged day, and the modal title expectation uses the current canonical **Edit Food**, not retired **Food Details**.
- `tests/app/browserTimeIsolationContract.test.ts`: source-level guards prohibit unsynchronized host-clock reads in all browser/E2E spec files and protect historical-log identity/title assertions.

**Intentionally retained:** existing anchored October/November 2026 calendar checks, the six-row calendar and viewport-height checks, gesture dwell timings, fixed 2026 date-history unit fixtures, actual Copy/Move logic, app-wide storage, navigation, glass and modal controls, charts and user-visible content. This ticket does **not** certify that every browser test has passed; it only removes confirmed test-harness inconsistencies.

**Validation gates:** exact read of current source and candidate diff; Vercel TypeScript/lint/export and exact SHA deployment are separate checks. **Application tests, Playwright and native/device execution remain NOT TESTED** until actually run. No GitHub Actions workflows are created or triggered. Visual review remains separate.
