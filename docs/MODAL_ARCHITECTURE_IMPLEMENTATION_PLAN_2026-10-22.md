22 OCTOBER 2026 — NEWEST PROTECTED GLASS LAB CONTRACT (OVERRIDES CONFLICTING HISTORICAL WORDING)
FloatingModal must never darken or globally blur the screen; its anchored menus must flip before display and reserve the complete floating bottom navigation plus gap. FixedModal backdrop darkens immediately; ONLY its bottom sheet moves; header shares the gradual top blur and scroll-driven title shrink. Left X; right green Check only for an editable save, Share for Nutrient Totals, and no inert actions. Food Details is an editable FixedModal preserving one diary entry ID and food nutrient snapshot with serving/meal dropdown/date; Nutrient Totals is read-only FixedModal with actual Share, one three-mode percentage dropdown, and 37 truthful nutrient slots. Both use identical Edit Goals-style white expandable category cards; Core Nutrition opens first. Disclosure height/chevron animate accessibly including Reduce Motion; empty meals show no chevron. Floating confirmations are compact, left-aligned and use identical silver-gray selection material on both action surfaces, destructive red TEXT only. Keep Food Logs metric popup floating, glyph beside title, period pill outside chart card, no redundant heading/goal. Insights selected interval and target belong in top hero; exactly five ranked foods plus real Others, one decimal shares. Native Liquid Glass, 285ms navigation glide, gradual top blur, date-selected diary authority, snapshot provenance, 37 unknown-versus-zero semantics, historical goals and 12,682 USDA records remain protected. This is a Lab-only implementation constraint, not permission for backend work, broad rewrite or dead code removal. Earlier contradictory design/status lines below are SUPERSEDED but retained as history. Validation, exact GitHub main release, Vercel and native/user visual gates must be reported separately.

**22 OCT 2026 — CANONICAL MODAL SOURCE IMPLEMENTATION CANDIDATE:** Shared `FloatingModal` and `FixedModal` presentation primitives are implemented in `src/ui/ModalPresentation.tsx`, with standalone `FullscreenCamera`. The previously duplicated OverlaySheet presentation switches and affected call sites were migrated. Confirmation/menu/meal copy/detail, widget, logging, food serving, manual and notification presentations now target the two primitives. Header/date/Insights and reflective rims were revised. **This is source work, not verified browser/native visual acceptance.** Workflow A main release/deployment and user review are independent gates. Consult `docs/MODAL_SOURCE_IMPLEMENTATION_2026-10-22.md` for file map, evidence and outstanding issues.

# fitmacros — Modal Architecture Next Development Implementation Plan

**Date:** 22 October 2026  
**Status:** READY FOR NEXT SESSION / IMPLEMENTATION NOT STARTED  
**Authority:** [TWO_MODAL_TYPES_PLUS_CAMERA](MODAL_PRESENTATION_CONTRACT_2026-10-22.md), [Native iOS First](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md), [Workflow A](DEVELOPMENT_WORKFLOWS.md).  
**Repository:** `rkss25/fitmacros-glass-experience-lab`, `main`, `fitmacros-prod` read-only.  
**Execution:** one bounded cohesive implementation ticket and ONE guarded direct-main commit under `WORKFLOW_A_STRICT_DIRECT_MAIN`. No branches, PRs, demos or alternative Vercel projects.

## Objective

Implement exactly two canonical presentation types — **FloatingModal** and **FixedModal** — plus one dedicated **FullscreenCamera** exception. Migrate actual existing call sites without changing behavior or domain logic. Deliver short-task native glass/polished fallback; sustained-task bottom-attached editor; smart contextual popovers; consistency on all current Food Log and Insights screens. Resolve the six pending visual corrections recorded in the modal contract.

## Before editing

1. Fetch fresh `main` SHA (do not assume the previous session checkpoint). Read `AGENTS.md`, `docs/DEVELOPMENT_WORKFLOWS.md`, `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md`, `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md`, `docs/DECISIONS.md`, `docs/CURRENT_STATE.md`, `docs/HANDOFF.md` and relevant skills.
2. Inspect existing call sites: `src/ui/NutritionFacts.tsx` / `OverlaySheet`, `WidgetManager.tsx`, `LoggingModal.tsx`, `MealSection.tsx`, `MealCopySheet.tsx`, `GoalWeekSheet.tsx`, `VoiceRecorderModal.tsx`, `CameraCapture.tsx`, `Shell.tsx`, `GlassSurface.tsx`, `HeaderChrome.tsx`, `DayCarousel.tsx`, `PeriodNavPill.tsx`, `app/today.tsx`, `app/metric.tsx`, `app/food-log.tsx`, `app/manual.tsx`. Inventory other modal/overlay call sites from a source scan, not from assumptions.
3. Record each modal's purpose, presentation type, trigger/close/save/data ownership, nested flows, dirty state and current tests. Avoid duplicating behavior or importing production UI.

## Implementation sequence within one ticket (NOT separate deliveries)

### Increment A — shared architecture

- Add canonical presentation primitives under `src/ui/` (e.g., `ModalPresentation.tsx`, `FloatingModal.tsx`, `FixedModal.tsx`) with exactly **two public types**, no extra families. Use one overlay host/portal/backdrop/stack infrastructure where sensible; do not create an entirely new routing framework.
- Share backdrop touch interception, safe-area measurement, focus management, accessibility dialog semantics, reduced effects, backdrop layering, outside-tap handler, gesture arbitration and controlled close/complete callbacks.
- Floating geometry: center for most short interactions, responsive min margins, capped size; anchored mode with trigger measurement, viewport-safe flipping (top/bottom, horizontal clamp, keyboard/safe-area-aware), dynamic resize/scroll, and origin-aware open animation. Keep content scrollable as needed without clipping, and no X.
- Fixed geometry: `height ≈ .90 * usable viewport`, full width, 0 bottom gap, rounded top only, neutral background; top-left cancel X and top-right save/check with validation/dirty guards; internal forms scroll, keyboard safe, gesture dismissal safe.
- Native first: use supported iOS Liquid Glass and native motion for FloatingModal material and controls, actual supported native presentation behaviors, fallbacks for Safari/PWA/Android/desktop. Never claim native motion PASS without actual runtime. Material owner remains `GlassSurface`; add reusable reflected-rim token for both frosted glass and solid green/date fills (directional glint, not complete border or shadow).
- A dedicated FullscreenCamera remains separate; ensure capture/back/permissions and media tasks still work. Do not turn it into a third general-purpose modal variant.

### Increment B — modal owners and usages

- `NutritionFacts.tsx`: replace internal presentation switch `sheet|floating|compact|confirmation` with uses of the two new primitives; deprecate/remove old branches after all call sites migrate. Keep `NutrientTotalsSheet` actions working and classify its purpose correctly (short detail → Floating).
- `app/today.tsx`: individual Delete and Delete All centered FloatingModal, NO X; neutral same-material Cancel and Delete/Delete All buttons, red destructive text only, correct labels and operations. Outside/drag/Cancel do not mutate state.
- `MealSection.tsx`: ellipsis still inside top-right of card. Mount anchored FloatingModal for Copy/Delete All, action-row/section style using Foodnoms screenshot as reference for quality and scale, not copying assets. Popover intelligently flips upward at viewport bottom; anchors stay aligned after scroll/resize. Use stable action descriptors for future actions but no dead placeholders.
- `GoalWeekSheet.tsx`: Food Log metric detailed FloatingModal; no X; margins on all sides, appropriate responsive height, chart and weekly navigation outside/below chart card, scroll/drag arbitration.
- `MealCopySheet.tsx`: floating short multi-date picker, dismissible but its primary Copy retains original entries, snapshots and original dates.
- `Shell.tsx` notification/notice popup: FloatingModal, no X, outside/gesture close and clear completion action.
- `WidgetManager.tsx`: FixedModal, 90% full-width bottom-attached, X upper left, **solid accent green / white Check** upper right with delicate rim, preserve actual widget reorder/remove, validation/save/draft and scroll. Not a floating box.
- `LoggingModal.tsx`, manual/serving/AI-assisted finalization: FixedModal for sustained forms, preserving route parameters, all logging modes, close/cancel/complete and local demo persistence; no silent discard. Add camera FullscreenCamera exception where used.
- `app/metric.tsx`: Insights metric detail Weekly/Monthly/Yearly pill shares bottom-nav material family (same selection role and shell material role; dimensions may differ). Relocate the chart date/period navigation **outside the chart card directly beneath it**; chart axes and goal reference stay unchanged. Other actual call sites discovered must use Floating/Fixed based on interaction duration.

### Increment C — previously accepted scroll/material fixes

1. Keep **top-only** progressive header blur, adjusting its lower extent so it ends **above the selected date capsule with a modest clean gap**, while the compact date label still sits over the blurred area. Avoid an overly high fade. No separate bottom blur overlay.
2. Compact date label: at threshold it renders instantly at **100% opacity**; remove opacity interpolation, preserve any accepted positional title motion and authentic selected-date navigation.
3. Confirmation popup buttons: exact labels Cancel/Delete/Delete All; equal silver-neutral fill; destructive color only in text/icon. Remove X. No redundant confirmations.
4. Anchored More Actions has solid typography, consistent row heights and grouped dividers, directional glossy rim; future-proof without fake functions.
5. All FloatingModal containers (menu, confirmation, detail, notification) have subtle frosted-reflective rim; solid green Check and solid selected-date capsule have their own delicate rim glint. No visible double-outline or decorative shadow.
6. Insights detailed period navigation is **outside chart card**, and its segmented pill shares bottom-nav materials.

### Increment D — regression suite and release

- Pure geometry tests: anchor top/bottom and both horizontal edges; insufficient viewport height/keyboard; clamped scrolling menu; one topmost overlay in a nested stack.
- Browser mobile and desktop tests: center popup within margins, no X, outside tap, Cancel/Select close, downward deliberate swipe; confirm a mild inside scroll does NOT close; scrollable small screens, no clipping; anchored top trigger opens below, bottom opens above; no nav obstruction.
- Fixed sheet tests: width equals viewport; bottom touches viewport; ~90% usable height; top corners only; X/green white Check; scroll, keyboard avoidance; failed validation retains sheet; dirty cancellation confirmed/preserved.
- Fullscreen camera tests: screen geometry, camera permission/unavailable fallback, returning to logging without losing date/meal; real camera native gate NOT TESTED if unavailable.
- Functional regressions: real diary add/edit/delete/copy, current date and weekly swipe, chart period and dashed goal/axis, widget reorder/save, notification, top header, bottom highlighter glide, no bottom blur, clean top blur, no icon glow.
- Accessible roles, announcements, focus trapping/restore, Escape/back, VoiceOver/TalkBack where real runtime available, reduced motion/transparency, no new console/a11y warnings in touched scope.
- With available environment run `npm run workflow:verify`, `npm run agents:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run build:web`; use existing browser suite if available. Do not spin up optional infrastructure or relabel NOT TESTED as PASS.
- **One final guarded non-force GitHub main commit**, after confirming main has not moved, then exact-sha Vercel deployment status. If real known compiler/test defect: fix in the same working copy before the commit. Deploy only to Lab, **not fitmacros-prod**. User visual approval is a separate final gate.

## Acceptance checklist for implementer

- [ ] Two and only two reusable modal presentation types and one FullscreenCamera exception.
- [ ] Floating default centered, responsive margin, variable size, glass + subtle rim, **no X**, outside/button/drag dismiss; More Actions anchored and viewport-flipping.
- [ ] Fixed bottom-attached, 90% viewport, full width, no bottom end, rounded top, X/Check, solid accent Check with white glyph and rim, protected unsaved draft.
- [ ] Floating context menu actual Copy/Delete All and future-ready row grouping.
- [ ] Confirmation exactly Cancel/Delete or Delete All, identical silver fill and only destructive text color different.
- [ ] Small and large details use correct floating type; Widget Manager, Plus, manual/AI serving workflows use correct fixed type.
- [ ] Food Log selected date/nav and compact label threshold accurate, top blur ends above date capsule, no bottom blur.
- [ ] Insights metric date navigation moved outside chart card; segmented selected material aligns to bottom nav.
- [ ] Functionality unchanged, no duplicate modal owners, no new console/a11y warnings, cross-platform fallback and native gates honestly reported.
- [ ] Scope complete, docs current, one GitHub main commit and verified Lab Vercel; **USER VISUAL REVIEW PENDING** until accepted.

## Important blockers/non-goals

No production Firebase/auth/billing/Brain modifications, no new provider integrations, no redesign of approved food data/cards/graphics, no partial stub action buttons. Do not copy Foodnoms assets. Do not begin Workflow B just to run iOS signing; work native-source-first under A and flag runtime tests pending. Source migration is NOT COMPLETE merely because this plan exists.

## Final handoff output

Give the user concise file ownership map, exact commit, Vercel state, tests performed vs unavailable, known defects and screenshot targets (top date blur, centered confirmation, anchored menu near bottom, Fixed Widget Manager, full-screen camera, Insights chart/period layout). The user personally validates in their iPhone Safari Lab.
