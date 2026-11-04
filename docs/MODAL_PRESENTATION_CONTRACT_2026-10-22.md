> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Old fixed-percentage modal/header-hiding and generic bottom-task rules were superseded; keep measured-header FixedModal for Copy/Move/Copy Day and content-sized Go to Date FloatingModal. No source rollback, deletion or user visual acceptance is implied.

---

**LATEST APPROVED MODAL PRESENTATION EXCEPTION (1 NOVEMBER 2026):** [Shared bottom-task + FixedModal chrome](SHARED_BOTTOM_TASK_AND_MODAL_CHROME_2026-11-01.md) supersedes older FixedModal percentages and default FloatingModal no-X rule **only** for bottom-task. FixedModal is 90% and hides main-screen top header. FloatingModal bottom-task is fixed-height, bottom anchored and uses X/Check for Copy, Move, Copy Day and Go to Date. Centered/anchored ordinary floating popups still have no X. Native tabs must not remount merely to hide behind task modal.

23 OCTOBER 2026 — LATEST USER-APPROVED CORRECTIVE CONTRACT (OVERRIDES WEAK-BLUR / TWO-EDITABLE-FIELD HISTORICAL DESCRIPTIONS)
The preceding scroll-gated 11px/.055 top blur proved too weak: real scroll revealed overlapping readable labels and metric content. Corrected shared header concealment activates promptly on overlap, combines masked 21px neutral optical blur with a stronger canvas-matching gradient veil behind titles, then tapers smoothly to zero. Never leave a hard painted line, permanent blanket or 114px fixed-modal blur: the modal header stays 68px. Floating glass now has localized sharp specular top/side glints plus extremely subtle exterior shadow, without a painted complete rim or native iOS GlassView override; flat content cards remain quieter. Food Details is compact: one numeric field with Quantity DEFAULT or Weight (g), converting via an immutable gram-per-serving basis. Current USDA per-100-g library is not a documented source serving, so use an explicitly labeled 100g fallback, and preserve any verified serving metadata on future foods and the saved LogEntry. Retain original entry ID, nutrients/unknown semantics, meal/date edit, dirty cancellation, dates/charts/nav. Full governing spec: docs/GLASS_HEADER_FOOD_DETAILS_CORRECTIVE_2026-10-23.md. Workflow A ONLY (ChatGPT local copy → one guarded main commit → existing Vercel Lab); native/user visual approval requires independent evidence. Prior conflicting content below remains history.

23 OCTOBER 2026 — LATEST APPROVED SCROLL-GATED MATERIAL REFINEMENT (supersedes prior bright-card / permanently heavy top blur wording)
Liquid Glass interactive controls are the dominant luminous material. Ordinary cards use shared quiet #F6F7F8, never independent pure-white styling where a card competes with glass. The top header blur is ABSENT at rest; scrolling activates one subtle 11px masked optical layer with only .055 neutral tint, progressively and reversibly. FixedModal blur remains inside the actual 68px control row with symmetric button padding, never the old 114px color band; content starts 10px below. Preserve native GlassView, shared modal taxonomy, diary/chart/date behavior, 285ms bottom nav glide and Workflow A only. Canonical details and test/status distinctions: docs/SCROLL_GATED_MATERIAL_HIERARCHY_2026-10-23.md. This is a bounded material change, NOT user/native visual approval.

22 OCTOBER 2026 — NEWEST PROTECTED GLASS LAB CONTRACT (OVERRIDES CONFLICTING HISTORICAL WORDING)
FloatingModal must never darken or globally blur the screen; its anchored menus must flip before display and reserve the complete floating bottom navigation plus gap. FixedModal backdrop darkens immediately; ONLY its bottom sheet moves; header shares the gradual top blur and scroll-driven title shrink. Left X; right green Check only for an editable save, Share for Nutrient Totals, and no inert actions. Food Details is an editable FixedModal preserving one diary entry ID and food nutrient snapshot with serving/meal dropdown/date; Nutrient Totals is read-only FixedModal with actual Share, one three-mode percentage dropdown, and 37 truthful nutrient slots. Both use identical Edit Goals-style white expandable category cards; Core Nutrition opens first. Disclosure height/chevron animate accessibly including Reduce Motion; empty meals show no chevron. Floating confirmations are compact, left-aligned and use identical silver-gray selection material on both action surfaces, destructive red TEXT only. Keep Food Logs metric popup floating, glyph beside title, period pill outside chart card, no redundant heading/goal. Insights selected interval and target belong in top hero; exactly five ranked foods plus real Others, one decimal shares. Native Liquid Glass, 285ms navigation glide, gradual top blur, date-selected diary authority, snapshot provenance, 37 unknown-versus-zero semantics, historical goals and 12,682 USDA records remain protected. This is a Lab-only implementation constraint, not permission for backend work, broad rewrite or dead code removal. Earlier contradictory design/status lines below are SUPERSEDED but retained as history. Validation, exact GitHub main release, Vercel and native/user visual gates must be reported separately.

**22 OCT 2026 — CANONICAL MODAL SOURCE IMPLEMENTATION CANDIDATE:** Shared `FloatingModal` and `FixedModal` presentation primitives are implemented in `src/ui/ModalPresentation.tsx`, with standalone `FullscreenCamera`. The previously duplicated OverlaySheet presentation switches and affected call sites were migrated. Confirmation/menu/meal copy/detail, widget, logging, food serving, manual and notification presentations now target the two primitives. Header/date/Insights and reflective rims were revised. **This is source work, not verified browser/native visual acceptance.** Workflow A main release/deployment and user review are independent gates. Consult `docs/MODAL_SOURCE_IMPLEMENTATION_2026-10-22.md` for file map, evidence and outstanding issues.

# fitmacros — Canonical Modal Presentation Contract

**Decision:** `TWO_MODAL_TYPES_PLUS_CAMERA` — user-approved 22 October 2026.  
**State:** BINDING DESIGN / BEHAVIOR CONTRACT; source migration candidate 22 OCT, validation pending.  
**Execution:** `WORKFLOW_A_STRICT_DIRECT_MAIN`; native iOS-first materials/motion per [Native iOS First](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md).  
**Scope:** Glass Experience Lab; `fitmacros-prod` READ-ONLY.

## Exactly two canonical modal types

### 1. FloatingModal — brief interactions

For small/medium/large **short** engagements: confirmations (individual Delete, Delete All), notification/notice popups, More Actions and other compact action menus, Food Log detailed and other quick information/metric detail modals, meal copy picker and comparable temporary interactions. **Content size does not create a new modal type.**

**Presentation / material**
- Native iOS: supported genuine Liquid Glass/frosted system material, interactive motion and subtle **glossy reflective rim** where appropriate; avoid fake piled borders/shadows over native glass.
- Mobile Safari, PWA, Android and desktop fallback: translucent frosted content/backdrop, subtle **directional light-catching edge** (including nearly solid fills), sharp text/icons, almost no shadow, no thick continuous strokes, double rings or glow. Shared `GlassSurface` is the material owner.
- Default center of the **usable viewport**, respecting keyboard and safe areas. Variable width/height based on content with clear side/top/bottom gaps; **never touch viewport edges**. Keep short tasks compact. A tall quick detail may use a capped height and internal scroll/accessibility fallback on smaller devices, without clipping information or actions; typical Food Log detail should stay compact and non-scrolling as previously requested.
- **No X/close button on any FloatingModal**, including Food Log detail and notification, unless the user explicitly revises the global rule.
- Dismiss via (a) outside tap, (b) an explicit applicable action such as Cancel, selecting menu item, or completing the task, (c) deliberate downward drag. iOS native dismiss / escape gestures may be used when compatible. All dismiss pathways are non-destructive and must **never** confirm a Delete/Save.
- A short drag/scroll inside content must not accidentally close a modal. Drag dismissal should be axis/velocity and scroll-position aware. On close, restore trigger focus, stop background interactions, respect reduced motion, keep live scroll position and data unchanged.

**Contextual mode of the same FloatingModal (NOT a third type)**
- More Actions / small menus anchor to the trigger, with a motion origin at the pressed element when feasible. Determine usable viewport bounds (keyboard, safe area, screen edges and scroll) **at opening and on resize**.
- Prefer opening below a near-top trigger, above a near-bottom trigger; choose side with room, otherwise reposition/clamp within safe margins, cap height and scroll the menu if necessary. Do not crop beneath the bottom nav or force the popup off-screen. Return focus on close. The menu may have clear grouped sections and consistent icon/label rows with a quiet divider.
- Only current working actions appear. For the meal card preserve Copy and Delete All, with optional future grouped actions supported by data-driven action descriptors. Do not implement placeholders such as Share/Save/Meal Type until actual behavior is authorized. Keep the trigger ellipsis **inside the top-right of the meal card** and restore the balanced full Entries divider.

**Confirmation**
- Compact centered frosted FloatingModal, **no X**. Identical quiet silver/neutral material for Cancel and Delete / Delete All; text/icon color (dark vs red) conveys destructive meaning. Labels exactly **Cancel**, **Delete** (one entry), **Delete All** (meal scope). Avoid pale-red fill differences if requirement is color-only.
- Outside tap / downward drag / Cancel = cancellation, never deletion. Destructive action requires its explicit labeled confirmation; delete remains scoped to the chosen food entry or current meal+date.

### 2. FixedModal — sustained / multi-step activity

For Plus logging workflow, Widget Manager/Edit Goals, manual food logging, serving/portion finalization, AI-assisted logging finalization and other longer configuration/editing experiences.

**Geometry**
- **Bottom-attached, edge-to-edge in width**, occupies about **90% of the currently usable viewport height** (adapt intelligently for landscape, small heights, keyboard, safe areas and system insets).
- Rounded **top corners only**; left/right touch screen edges; **bottom continues to and under the visible bottom safe area**, with no detached gap, bottom radius or floating outer rim.
- Calm solid/neutral sheet body; **not one enormous floating glass card**. Internal scrolling permitted for longer input forms with a stable header/footer if relevant. Keyboard avoidance must not hide fields or confirmation actions.
- Usually upper-left **X** (cancel/close) and upper-right **Check** (save/complete). Use accessible touch targets. Check control: **solid fitmacros green accent, white check mark, delicate reflective rim** (shiny catchlight on a solid fill), not faded glass green or stacked outline. X: restrained native glass / fallback.
- Native presentation/motion first where supported; platform fallbacks with equivalent opening from bottom, gestures and accessibility. Treat confirmation/save as explicit stateful actions, not implicit swipe-down submission.

**Dismissal / safety**
- X is primary cancellation affordance. Swipe-down or outside-tap behavior must never silently lose unsaved changes; dirty drafts must be preserved or trigger a clearly labeled Discard Changes confirmation (FloatingModal), with Cancel keeping the FixedModal open.
- Completion by Check validates and persists/commits only on success; show pending/errors and retain form on failure.
- Modal closing/back gestures, stacking, keyboard and scrolling must be consistent. A deeply nested screen may require explicit cancellation routing, never an accidental loss.

### Exception — FullscreenCamera (not a third modal family)

Only dedicated fullscreen capture surfaces: food-photo capture, barcode scanner, manual meal camera input and profile-photo capture when camera is used. Existing photo-log camera visual and control patterns remain the canonical reference. Occupy the **full usable screen**, provide own camera controls/permissions/recovery, no Floating or Fixed geometry. Selecting an existing library image uses native picker behavior, not this fullscreen camera presentation.

## Exactly one host / role-based implementations

A shared overlay/portal/backdrop/focus/stack infrastructure may underpin these, but **exactly two public modal presentation components**: `FloatingModal` (with `placement="center"|"anchored"` as a *position* prop, not a type) and `FixedModal`. `FullscreenCamera` is a separate media workflow. Do not create new independent `CompactModal`, `MenuModal`, `ConfirmationModal`, `BottomSheet` families merely because content differs. Content composition may use small reusable non-presentation pieces (action row, title, footer, destructive button).

**Source inventory at decision time; migration targets, not completed code:**
- `src/ui/NutritionFacts.tsx` currently exports `OverlaySheet` with `sheet|floating|compact|confirmation`: consolidate the competing geometry paths behind FloatingModal/FixedModal; update callers.
- `src/ui/WidgetManager.tsx` uses generic OverlaySheet: migrate to FixedModal. Maintain metric add/remove/reorder and persistence.
- `src/ui/LoggingModal.tsx` presently has an independent modal body: migrate sustained logging to FixedModal without losing source selection, log state or controls.
- `src/ui/MealSection.tsx` currently renders contextual menu directly inside the card: migrate to anchored FloatingModal, measured against viewport and able to flip upward. Keep triggering ellipsis in the Total/top-right header, not beside Entries.
- `app/today.tsx` currently uses OverlaySheet for confirmations, `src/ui/GoalWeekSheet.tsx` for Food Log detail, `src/ui/MealCopySheet.tsx` for Copy, `src/ui/Shell.tsx` for notification: migrate the relevant short interactions to FloatingModal and remove X.
- `src/ui/CameraCapture.tsx` retains dedicated camera ownership. Routes such as `app/manual.tsx`, `app/food-log.tsx`, `app/metric.tsx` require an actual call-site audit before changing their presentation.
- `src/ui/GlassSurface.tsx` and `src/ui/tokens.ts` own material tokens/reflected rims. Do not fork material recipes in each popup.

**No code has been modified by this decision record.** Historical docs claiming old geometry, translucent Check or a close X on floating confirmations are superseded, not deleted.

## Further approved UI corrections to carry with the next implementation

1. **Header blur** must taper out **just above selected weekly date highlighter**, with a clean modest gap, but still leave sufficient blurred area behind the compact date label. Do not arbitrarily force a hard opaque boundary.
2. **Compact date label** appears immediately at **100% opacity** once the correct scroll/obscuration threshold is crossed; no opacity tween. Preserve the selected ISO date and weekly navigation data refresh.
3. **Confirmation controls** as above: remove X, equal neutral selected-material fill, dark Cancel and red Delete/Delete All texts.
4. **More Actions** anchored, auto-flipping, properly spaced/typed frosted glass, future-ready action sections with currently working Copy/Delete All only.
5. **Insights metric detail**: period/date navigation must be **outside and immediately below the chart card**, matching Food Log detailed view. Weekly/Monthly/Yearly segmented pill uses **the same canonical material family** as bottom navigation: shell variant aligned, selected capsule neutral silver-gray, sharp text/icon; different dimensions acceptable.
6. **Floating glass rim** on compact confirmation, contextual popovers, Food Log detail and other floating modals, plus a **solid-fill reflective rim** on selected date and FixedModal green Check: glossy light-catching edge **without visible continuous outline, heavy shadow or glow**.

The previous separate bottom blur-fade **has already been removed in source**; do not reintroduce. The graduated TOP blur remains but needs the positional correction above. Maintain 285ms bottom active navigation glide and other accepted behavior.

## Accessible interaction contract

- Use semantic dialog roles, modal accessibility/focus containment for appropriate platform, focus restore to trigger, escape/back or system-dismiss actions when available, large enough targets and swipe alternatives for users unable to drag.
- Gesture priority: content scrolling and nested chart controls take precedence over dismiss; thresholded intentional vertical gesture in header/safe region or outer surface; avoid interfering with horizontal day/week swipes.
- Overlay stacking: exactly topmost modal accepts outside tap/drag/escape; no background click-through; handle a FloatingModal opened above FixedModal without dismissing both. Confirmation action triggers exactly once; duplicate presses guarded.
- Respect Reduce Motion/Transparency, contrast and larger text while preserving essential actions. On a cramped viewport prioritize content usability over arbitrary fixed dimensions.
- Desktop anchor and keyboard behavior require parity; iOS native Liquid Glass and motion require actual iOS 26+ device/simulator validation; web iPhone Safari is browser fallback, not native iOS.

## Acceptance and evidence

Functional tests: centered float keeps margins; dynamic sizing; trigger-anchored placement and flip both sides; safe-area collision; outside/Cancel/drag dismissal (never action commit); keyboard/back/focus; confirmation labels and identical neutral materials; FixedModal 90% full-width bottom attachment, uninterrupted bottom, X and solid green white Check; dirty-state protection; camera full-screen; preserved logging, chart/period placement and diary state. Verify zero touched-scope console/a11y noise.

Report source, web/mobile viewport, real iOS native, Android, deployment and **USER VISUAL REVIEW** separately as PASS/FAIL/NOT TESTED/BLOCKED. `Vercel READY` is not native/iPhone visual approval.

**Implementation and release are a separate NEXT TICKET.** This governance update does not claim modal migration, visual polish or runtime tests have already been done.

## 26 October 2026 — User-observed viewport height correction (supersedes 90% geometry)

The user supplied two iPhone-browser screenshots of **Copy Breakfast** showing the upper edge of the FixedModal shifting between five-row October and six-row November, while the bottom stays attached. This is a confirmed user-observed regression. The live source showed `MealDestinationSheet` setting a per-month `compactHeight` calculated as `340 + weekCount * 39`.

**New explicit requirement:** every FixedModal remains bottom-attached, full-width and **95% of the currently usable viewport height**, with a stable top edge **independent of content height**. Long forms and varying 4–6-row calendars scroll *inside* the fixed sheet. Keyboard height, device rotation and reduced viewport may affect available height; changing the displayed calendar month must not.

The canonical shared geometry owner is `src/ui/ModalPresentation.tsx`. Remove the now-obsolete `compactHeight` API and Copy/Move's per-month override; no new modal family, independent calendar-height compensation or altered outer rest treatment. Preserve existing 28px top corners, 68px header blur, X/Check behavior, native glass control rims, dark elevation, backdrop, drag/dismissal animation, and dirty-state safety. FloatingModal remains content-sized and unchanged.

The 95% rule supersedes the old ~90% specification in the original FixedModal geometry section. Source and web build success alone are not rendered/mobile Safari/native visual approval. Validate via real geometry tests from October→November→December and physical device feedback.

## 26 October 2026 — Fixed six-row destination calendar (supersedes variable 4–6 rows)

User's follow-up iPhone Safari regression screenshots confirm that while the FixedModal outer 95%-viewport sheet now stays in place, Copy Breakfast still reflows the calendar and Destination Meals below it between October and November. **New lock:** Copy/Move destination calendars must render exactly six complete seven-day rows (42 consecutive real ISO dates) for every month, starting on Monday and using muted adjacent-month dates where required. No arbitrary blank placeholder dates, truncated month days, seventh row, or month-specific vertical spacing. Calendar card height and the Destination Meals/summary positions must remain stable when browsing months. Selection/copy/move behavior on adjacent-month dates stays intact. The existing shared FixedModal remains 95% height; no other calendar consumer or chart redesign is authorized by this correction. The Food Logs metric detailed-view presentation is under review and not visually redesigned in this increment.
