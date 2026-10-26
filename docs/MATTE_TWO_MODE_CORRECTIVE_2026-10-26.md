# Matte feedback two-mode corrective implementation — 26 October 2026

## User-authorized outcome
Replace contradictory temporary press/selected-state lifecycles with **one shared `useMattePress`**, two explicit behaviors, and one existing theme-aware shade per control. This scope covers the behavior of opted-in matte controls in **fitmacros Glass Experience Lab only**. It does not change `fitmacros-prod`, nutrition, storage, navigation, glass, icon pop, modal geometry, or reorder.

| Case | Controller mode | Shared paint | Action |
| --- | --- | --- | --- |
| Widgets, logged food entries, More/menu commands, confirmation actions, search results | tap | Existing opted-in darken/lighten material | Minimum 150 ms touch feedback, then action; release may finish offscreen |
| Copy destination meal choices, multi-select in anchored picker | selection | Same darken material as above | Persistent while selected; tap again deselects immediately |
| Move destination meal choices, single-choice dropdowns that dismiss popup | tap | Same selected material persists on selected value when reopened | Show 150 ms feedback first, then choose and dismiss |
| Date picker, date-circle Copy/Move selections, theme chips, period indicators | Their existing no-pressed-fill semantic selection | **Protected existing rest colors** | Not reclassified as a new pressed action |

## Root conflict and fix
The prior `MatteAction` always started one Animated background on press and its callback changed `accessibilityState.selected` while that same animation was still fading. Earlier attempts removed the selected background and tried to use 0-ms or extra 190-ms timing; they were rejected visually. In the current design selection never starts press-in/out animation, instead its color directly follows the application selected state. Tap actions retain the shared hook's minimum duration before dismissing. Selected/rest palettes use the existing `mattePaint` pressed token; no new color tokens or extra overlays. iOS Safari's browser tap overlay is suppressed for these app-owned matte controls only, without disabling keyboard focus.

## Explicit consumer boundaries
`MatteAction` is the only opted-in JSX matte feedback wrapper. `useMattePress` remains the sole hook and is also used directly by `MetricTile` and `MealSection.FoodEntryRow`. `MealDestinationSheet` chooses `selection` for Copy's persistent multi-choices and `tap` for Move's dismissing single choice. `FormDropdowns.SelectDropdown` opts into `tap` and uses the same selected fill on reopening. `MoreSheet` and `MealSection.MenuAction` keep default tap. Existing date selections with `feedback='none'` preserve their original styling.

## Evidence gates
- Baseline: GitHub `main` `9aa261971f7e86f86f7a5b11227a3302ba305315`; no prior uncommitted Safari timing candidate was published.
- Source checks: VERIFY exact implementation diff and all currently included test assertions against the candidate.
- Test execution: if Playwright or npm are unavailable in Workflow A, record NOT EXECUTED. Existing Vercel build checks are not browser timing tests.
- Regression cases: selected Copy row remains filled on repeated idle frames until deselect; deselected row remains transparent without flash; Move's menu remains visible after immediate click and executes after the shared dwell; More actions remain visible during hold; dropdown reopens with selected row filled; browser-native tap highlight is absent; no extra paint on no-feedback controls.
- Preserve user visual acceptance gate: user has not yet accepted this corrected rendering.
