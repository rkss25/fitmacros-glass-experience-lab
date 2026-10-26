# Shared Feedback Ownership — Audit-First Corrective Gate
**Date:** 2026-10-26  
**Repository:** `rkss25/fitmacros-glass-experience-lab`, Workflow A  
**Pinned baseline:** `a3520f6181d22a75b91a7937b853e2398ababd32`  
**Pinned tree:** `d7a2dd50ac3b1310c6b86a2a24fbefecea154e54`  
**Authority:** Latest user request to reuse canonical widget feedback rather than create parallel implementations, and to correct intermittent header-push recovery; existing approved 18-role interaction contract.

## Audit-first gate and evidence limitations
1. Inspected the pinned complete recursive Git tree (261 entries, not truncated) and **63 TypeScript/TSX files in `app/` and `src/ui/`** for JSX Pressables, the shared component families, hooks, opacity feedback, and local animation ownership. Inspected the relevant app/browser tests and prerequisite release, interaction, agent, and quality contracts.
2. This is a **complete source-file ownership inventory**, **not** executed native, browser, or automated app-test certification. Code searches that merely find a shared component are insufficient: the audit must also inspect callback timing, pressed appearance, unmount, cancellation, rapid-tap interactions, and stale async work.
3. Original user screenshots/video already showed fluctuation; subsequent user review indicates fluctuation appears resolved but More menus lose minimum perceptible feedback and the header pill sometimes fails to recover. These are user observations, **not yet visually closed** by this candidate.
4. No issue permits arbitrary replacement of approved material color, rim, modal presentation, navigation, selection styles, domain data, or unrelated product behavior. `fitmacros-prod` is read-only.

## Canonical interaction ownership and inspected consumers

| Family | Owner | In-scope consumers / implementation rule | Audit disposition |
| --- | --- | --- | --- |
| Matte pressed darken/lighten | `useMattePress` and `mattePaint` via `MatteAction` | `MetricTile` widgets and `MealSection` food-entry rows call the same hook directly; `MoreSheet`, `MealSection.MenuAction`, `FormDropdowns`, `MealDestinationSheet`, Food Log / Library / LoggingModal results and neutral confirmation actions use `MatteAction` | **Fix:** remove `touchOnly` 0-ms/immediate bypass; all opt-in matte rows use the widget's shared 150-ms minimum and `runAction`. Preserve explicit color roles. |
| Dropdown selected indicator | `mattePaint` + consumer selected/check state | `FormDropdowns`, `MealDestinationSheet` | **Preserve:** opt-in darken option has the SAME transparent rest and pressed color whether selected or not; selection indicator is independent. Do not reintroduce previous selected/pressed color conflict, second fill, or 190-ms post-release queue. |
| Glass illumination and grow/return | `usePressPop` via `GlassControl`; `GlassSurface` owns material | Modal X/check/share/erase, Camera controls, Voice controls, Logging actions; header pill calls `usePressPop` directly for specialized capsule geometry | **Fix:** a shared `onRest` completion releases the header's localized active glow after actual return; normal release, blur/interruption and forced dismiss converge. No custom header return timer. |
| Header Share asynchronous action | Original `Shell` Share handler + `usePressPop` | Header pill Share / Notifications / Settings | **Fix:** the existing `onPress` calls `release()` BEFORE synchronously starting Share. Do NOT reset again in an old Share promise's `finally` (it could cancel another press); allow shared recovery to complete. Modal dismissal remains a fallback, not its only path. |
| Standalone flat utility icons | `FlatIconAction.useFlatIconMotion` wrapping `usePressPop` | Clear X, arrows, Widget Manager controls, meal ellipsis (anchored custom wrapper shares same hook) | **Preserve:** 1.18x glyph grow/return, no pressed fill; no alternative motion created. |
| Widget reorder | `WidgetManager.ReorderRow` FLIP positioning | Active-metric Up/Down/reorder only | **Preserve specialized behavior:** row move uses measured height/opaque rounded baseline and moving-row-only temporary highlight, not generic button press. |
| Presentational/selection motion | `ModalPresentation`, `Disclosure`, `DayCarousel`, `TrendChart`, `Shell` nav, `app/metric` | Modal springs, disclosure, date/period/chart selections, bottom nav | **Protected:** not a button-feedback duplication; no change. |
| Legacy opacity feedback | `interactionMotion.pressFeedback` | `app/insights.tsx`, `app/onboarding.tsx`, `src/ui/CameraCapture.tsx` permission/legacy control, `src/ui/DayCarousel.tsx`, `src/ui/PageHeader.tsx` | **Recorded exception, unchanged.** No blanket migration: these are not authorized new matte fills; any removal requires role-by-role parity and explicit scope. |
| Direct ordinary Pressables without press owner | Local consumer | Chart selection, text controls, modal backdrop, sidebar/navigational Pressables, permission/hitboxes | **Reviewed as classification leads, not automatically defects.** Do not add pressed background unless the 18-role contract permits it. |

## Why shared-component presence was not sufficient
The prior implementation used `MatteAction` for menu rows yet introduced a consumer-specific `touchOnly` path that made its timing zero and invoked callbacks immediately. Widgets using the same underlying hook retained the minimum dwell, so equivalent darken controls felt inconsistent. Historical corrections also coupled selected state to background-color interpolation; that is separately fixed and must stay fixed. The header had another custom state (`activeHeaderAction`) surviving until modal dismissal or Share completion even though its animation could already rest; the callback registration also depended on the hook's render-created `cancel` function.

## Corrective invariants to enforce in code review and tests
- Exactly one common matte press lifecycle with widget-default `minimumMs=150`; menu and dropdown option actions use `runAction` rather than a `touchOnly` bypass. `immediate` remains for intentionally no-feedback controls, not for the approved darkening menu rows. **Do not require the entire fade-out to finish before navigation**; that prior separate 190-ms post-release delay caused fluctuation. The canonical widget hold is the governing behavior.
- `mattePaint('selection','floating',selected,'neutral','darken')` must have the same resting and pressed colors for both selection states; the visible check/label signals selection.
- The existing `usePressPop` handles normal return (completion notification), forced cancel, focus blur, and lost-release recovery where a real press action was delivered. Completion must not clear a newly started gesture; interrupted springs do not report normal completion.
- Header Share starts during the real user gesture; it must not asynchronously cancel a subsequent new gesture. `activeHeaderAction` is local identity for which icon glows, not an independent animation timer or animation state machine.
- No changes to `useMattePress` timing values, `tokens.ts` colors, `GlassSurface` materials, `FlatIconAction` transforms, `WidgetManager` reorder, `ModalPresentation` geometry, `Shell` bottom nav, charts, nutrition or saved data.
- Repeat source tests **and** actual browser pressed frames for quick taps on widget vs More row, Copy/Move submenu, repeated dropdown selections, and header Settings/Notifications/Share recovery. Test rapid transitions, canceled share, two sequential header actions, dark/light, reduced motion; do not claim unavailable gates passed.

## Delivery and verification record
Expected source scope: `src/ui/MatteAction.tsx`, `src/ui/usePressPop.ts`, the localized header section of `src/ui/Shell.tsx`, and focused contract/browser tests. Shared owner files `src/ui/useMattePress.ts`, `src/ui/tokens.ts`, `src/ui/GlassSurface.tsx`, `src/ui/FlatIconAction.tsx`, and all protected screen material code should be unchanged.

Gate status at authorship: repository inventory **SOURCE REVIEWED**; exact candidate source and diff **PENDING**, TypeScript/lint/web export **PENDING**, app tests **NOT EXECUTED**, browser motion tests **NOT EXECUTED**, native device **NOT EXECUTED**, user approval **PENDING**. Fill later evidence honestly; Vercel READY is not visual approval.
