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
