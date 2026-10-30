# Approved Interaction Reset — Glass Experience Lab
**Decision date:** 2026-10-26  
**Baseline:** `afff8528a543b1c5e1519fb032bbbe2385d09452` on `rkss25/fitmacros-glass-experience-lab/main`  
**Authority:** explicit 18-group user review and authorization to implement; supersedes prior RH-A broad pressed-surface rules.  
**Scope:** Glass Lab only, Workflow A; `fitmacros-prod` is READ-ONLY.

## Core invariant
**No background surface-fill tap feedback by default, anywhere.** Clickability, using `MatteAction`, and holding a selected-state indicator must not implicitly enable a press fill. Every fill needs an explicitly enumerated role. Touch feedback must paint at most ONE existing visual plane: no nested overlays, double highlights or competing scale/fill effects. Resting fills, color tokens, sizes, nutrition and routing are unchanged except for explicitly approved camera/Voice corrections and obsolete empty-state removal.

## Approved component map (18 reviewed groups)

| Group | Component | Background-fill response | Non-fill behavior |
| --- | --- | --- | --- |
| 1 | Goals and Insights metric widgets | Darken the entire widget surface temporarily | Fade only, no bounce |
| 2 | Logged food-entry row | Darken only the individual row | Smooth fade, existing long-hold menu |
| 3 | More/Copy/Move/Delete action-menu row | Darken only tapped menu item | Preserve anchored glass popup motion |
| 4 | Neutral confirmation Cancel/Delete/Delete All/Keep Editing/Discard | **Lighten existing neutral selection-colored button shape** | Red destructive TEXT, no second overlay |
| 5 | Chips, filters, theme options, goal/activity selectors | None | Persistent selected state only |
| 6 | Text-only Edit/Done/Add Food/Show More/Nutrient Totals/View All/View Less | None | Preserve prior text interaction and function |
| 7A | True glass-contained icon X/Back/header/camera/Voice | No MATTE fill; genuine glass illumination on native and established glass fallback | Existing role-specific spring/glow; header pill localizes shine |
| 7B | Standalone flat utility icons, search Clear X, arrows, meal ellipsis, widget-manager icons | None | Smooth restrained centered grow-and-return, NOT a shrink |
| 7C | Expand/collapse chevrons | None | Existing rotation/height disclosure only |
| 7D | Icons embedded inside clickable rows | None independently | Parent row owns any permitted feedback |
| 8A/8D | Dropdown triggers and containing glass popup | None | Existing opening geometry/transitions |
| 8B/8C | Dropdown option rows (including Destination Meals) | Darken individual option; selected row uses SAME surface with no second pressed shape | Existing selected state/checkmark |
| 9 | Legacy non-glass solid primary/secondary/destructive buttons | **Retired as a design category**; no new generalized feedback | Keep functional until purpose-appropriate control replaces each on its screen |
| 10 | Library, Food Search and Logging results | Darken individual result row | No icon response |
| 11 | Widget Manager | **Only the moving active metric row highlights while rearranging** | Up/Down icon motion, both swapping rows slide smoothly, add/remove no fill |
| 12 | Section disclosure headers | None | Existing disclosure animation |
| 13 | Text/search/form inputs | None | Caret/focus/keyboard, clear icon follows 7B |
| 14 | Fixed/Floating modal containers, static cards/backdrops | None | Existing modal open/close/drag/backdrop dismissal |
| 15 | Camera icons | Use approved 7A glass components, no new camera feedback category | Shutter retains its capture action, mode selection remains selected state |
| 16 | Voice | Use approved 7A glass; upper-left Close X, upper-right Retry, glass **Continue** replacing solid Use Transcript | Microphone recording states and transcription functions unchanged |
| 17 | Date/period navigation and chart selectors | None in addition to their existing selection indicator | Existing green/neutral highlights, glides and chart selection |
| 18 | Insights `Add your first Insight` empty-state card | **Remove** | Streak and Calories locked, default metrics already appear |

## Individual implementation ownership
- `src/ui/tokens.ts`: `mattePaint(...,feedback='none')` has canonical resting and opt-in press colors; lightening on neutral confirmation shapes only.
- `src/ui/MatteAction.tsx`: no default fill, no implicit selection and no press-delay on actions without fill; `feedback="darken"` or `feedback="lighten"` only on approved callers. Selected/pressed ownership remains one plane.
- `src/ui/FlatIconAction.tsx`: shared standalone flat glyph grow-and-return, **no painted background**. Existing disclosure indicators never inherit this extra motion.
- `src/ui/MetricTile.tsx` and `src/ui/MealSection.tsx` FoodEntryRow: existing direct `useMattePress` dim; no changes to values or long-hold.
- MoreSheet, MealSection menu actions, Library, Food Log food results, LoggingModal food results, FormDropdowns options and MealDestinationSheet meal options opt into darkening individually.
- Neutral confirmation buttons in Today, Food Log and FixedModal discard popup opt into lightening. Their red TEXT remains red; no red pressed fill.
- WidgetManager: add/remove no press fill; up/down/remove icons only grow; moving metric slides with a brief highlight while displaced neighbor transitions. No drag-and-drop.
- Camera icon buttons use GlassControl, including gallery, torch, flip and photo shutter; Voice has an explicit glass X/Retry header and a full-width solid-accent glass Continue; no general FloatingModal X.
- `src/ui/Shell.tsx` bottom navigation and header pill, `src/ui/DayCarousel.tsx`, `src/ui/Disclosure.tsx`, `src/ui/TrendChart.tsx` and underlying domain and persistence remain protected.
- Unclassified Quick Log shortcuts (suggested searches, Manual Log, Ask) remain functional and do NOT gain unapproved new pressed fills.

## Quality and release gates
Evidence classes MUST remain separate: pinned source and static checks; executable typecheck, lint and app/data tests; web export/Vercel deployment; scoped Playwright; actual iOS/Android native behavior; user visual review. GitHub Actions are DISABLED BY DESIGN and must not be recreated. Vercel READY does not mean visual acceptance.

Negative tests must demonstrate NO pressed fill on text actions, filters, dropdown triggers, flat icons, disclosure, dates, modal surfaces and bottom navigation, including rapid taps, disabled states, dark/light theme, and selected-option interactions. Positive tests must demonstrate approved row/card darkening and neutral confirmation **lightening** on the same visible plane. Validate Widget Manager first-frame stability and repeated reorder, camera/Voice actions and data safety independently.

**Out of scope:** RH-B typography/contrast, RH-C historical demo Move/save architecture, RH-D unrelated dead-code/USDA work, new pages, production, native build release, dependency changes, legacy-button redesign outside Camera/Voice.

## 26 October corrective implementation addendum — authoritative
The original reset above remains the binding 18-role contract. The follow-up implementation audit at `docs/APPROVED_INTERACTION_CORRECTIVE_AUDIT_2026-10-26.md` is an evidence ledger, not new visual approval.

- **Glass optical response:** `pressOverlayFill` is a translucent WHITE illumination treatment (light: `rgba(255,255,255,.42)`; dark: `rgba(255,255,255,.18)`), NOT a dark gray matte overlay. It is used only by fallback glass and the existing localized header-push shine. The rest appearance, specular rim geometry, material fallback, and real native iOS system glass stay unchanged. `solidAccent` glass Continue also receives optical press feedback.
- **Matte option release:** shared `useMattePress` conditionally schedules selected-option/action-menu callbacks after their own 190ms release transition has finished; ordinary direct widget/food presses keep original callback timing, so persistent selection does not flip underneath a still-active pressed shade. Multiple rapid callbacks are not overwritten by one action timer. All feedback remains directly on the existing MatteAction surface, without a second highlight plane.
- **Widget reorder:** measure each row height before FLIP deltas, rather than assume a 62px translation; the moving row's temporary fill is clipped to its own rounded shape. Displaced rows receive only movement. Flat Up/Down/Remove icons keep icon-only feedback.
- **Flat icon motion:** `FlatIconAction.useFlatIconMotion` owns a visible centered 1.18x glyph peak and no fill. Food meal ellipsis uses that same owner; Food Search and Library clear-X controls migrate to it. Flat utility actions retain their brief minimum pressed dwell; an opt-in callback queue in usePressPop prevents repeated taps cancelling earlier actions. The default hook path used by the protected bottom navigation remains unchanged. Disclosure chevrons and metric period tabs do not gain this motion.
- **Protected areas:** no bottom navigation, selection glide, date carousel, chart rendering, data/domain logic, modal entrance/drag, resting card/modal fills or rim geometry is changed. The existing Shell header references the corrected shared glass-only token without modifying Shell source.
- **Validation discipline:** static/source assertions are only SOURCE VERIFIED. Newly added real Playwright pointer-state tests are NOT TESTED until actually run; native and user visual approvals are independently pending. No GitHub-hosted CI workflows or new Vercel sandboxes are authorized.

## Superseding 26 October user-recorded fluctuation correction (highest priority)

The preceding note requiring a 190ms post-release selection/action callback delay is **superseded** by direct user screen-recording evidence: that timing made the feedback visibly worse. `MatteAction` option rows and More/action-menu rows are press-driven: **press-in darkens the ONE row surface; press-out begins immediate return; onPress dispatches synchronously without an extra queued dwell**. Persistent selection remains in the selection check/typography; interactive dropdown options never paint a second selected-row gray background or switch the transient surface palette based on selected state. Noninteractive persistent selection treatments such as date cells, tabs, and chips remain unchanged. Widgets and logged-food rows keep their previously approved direct-press behavior.

The same recording shows **transparent overlapping text during Widget Manager FLIP reorder**. The specialized moving/displaced rows must retain the existing opaque modal-card fill as their baseline, with only the moving row temporarily darkened, and a proper rounded clipping shape. No tinted translucent overlay or layer that lets moving and displaced labels show through. Keep measured movement and respect Reduce Motion. Related browser checks must assert selected/unselected parity, return to transparent after a multi-select change, and an opaque moving row during widget reorder; the source/test/build statuses remain distinct from user visual approval.

## 26 October — canonical shared-feedback lifecycle correction (supersedes obsolete touchOnly / extra-release timing)
See `docs/FEEDBACK_OWNERSHIP_AUDIT_2026-10-26.md` for the audit-first file/owner inventory and scope. **Current rule:** every approved matte press, including More/Copy/Move/Delete action-menu rows and selected/unselected dropdown options, must use the SAME `useMattePress` 150-ms minimum dwell and `runAction` path as the existing widgets, without the `touchOnly` zero-dwell shortcut. Do not reintroduce a second 190-ms post-release callback queue. Menu actions that navigate or dismiss leave after the same brief widget dwell, not after a full extra fade. Dropdown selected/unselected painted surfaces remain invariant and selection checkmarks stay independent (the previously fixed fluctuation must not regress).

Header pill's localized glow is still owned by `usePressPop` and its system-glass material remains unchanged; the new optional `onRest` signal clears the active icon when the shared release spring finishes. Shared cancellation/blur also restores the identity. Header Share must start synchronously in the user gesture; the press is released **before** invoking Share, and delayed Share promise settlement must not cancel later header presses. Modal dismissal is a secondary fallback, not the only recovery route. Preserve special header geometry, flat-icon feedback, widget reorder, all existing colors and bottom navigation.

**Gate:** A component-name/owner-presence audit alone is inadequate. Check full press-in → pressed visibility → press-out → shared action → recovery behavior, rapid interactions and unmount, plus actual browser/native evidence separately. This correction does not authorize migration of unrelated legacy opacity controls.

## Authoritative two-mode matte simplification — 26 October (latest user approval)

**This section supersedes the older touch-only, checkmark-only, and all-darkening-options-use-tap instructions above.** There is ONE `useMattePress` hook with TWO states/modes, selected by the consumer's *actual purpose*:

1. **`tap` — transient command feedback:** one approved darken/lighten material fills the existing surface, appearing immediately on contact, with a minimum **150 ms** observable duration before the action that may dismiss/replace that surface. The recovery fade can finish offscreen. Widgets, ordinary More / Copy All / Move All / Delete All actions, and single-choice selections that dismiss their picker use this behavior.
2. **`selection` — persistent selected state:** the exact SAME approved surface material is present while the item is selected and disappears on deselection. There is **no press-in/release animation or delayed callback competing with that state**. Copy destination-meal multi-select uses this behavior. The optional Check icon remains semantic confirmation, **not a separate highlight**. Selected single-choice items also display that same filled resting state on reopening.

`MatteAction` passes `pressMode` to this ONE hook, with selection sourced solely from the consumer's accessibility selected/checked state. Non-feedback date cells, chips and filters retain the previously approved non-press selected styling. No per-screen timers, alternate pressed layer or theme token change. Suppress browser-native WebKit tap flash only for opted-in matte feedback surfaces, preserving focus/keyboard accessibility. **Do not** apply this rule to glass, standalone glyphs, Widget Manager reorder, or bottom navigation.

The previously published intermediate source on `9aa261971f7e86f86f7a5b11227a3302ba305315` still failed the user's recorded interaction; prior READY deployment and code-presence tests did not establish visual acceptance. Validate the actual selected/off toggles, Copy multi-select, Move single-choice picker dwell, More commands, quick taps, dark/light and browser-native/native-device behavior before calling these complete.

## 30 October 2026 explicit material override

The newest user approval changes the **color only** of existing opted-in neutral tap feedback: use the same perceived *very light silver* family as the bottom navigation's flat resting selector, with opaque light/dark variants for whole-card press surfaces. Older references above to “darken” describe the transient ownership/lifecycle, **not an authority to restore the former dark-gray color**. Do not add feedback to any unapproved control; semantic accent/danger, glass-only shine, neutral confirmation lighten, 150ms tap mechanics, rounded Widget Manager reorder feedback and straight dividers remain separate. The bottom iOS native Liquid Glass optics/geometry are governed by the newer shared UI contract.
