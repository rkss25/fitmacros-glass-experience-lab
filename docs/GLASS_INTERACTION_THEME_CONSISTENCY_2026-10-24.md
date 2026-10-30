# Glass Experience Lab — Interaction and Theme Consistency

**HISTORICAL 24 OCTOBER DESIGN EVIDENCE, NOT CURRENT DESIGN AUTHORITY.** Some earlier flat/glass and accent rules below were superseded by approvals on 28–30 October. Current authority: `docs/ACTIVE_ENGINEERING_CONTRACT.md` and `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`. Preserve this record for provenance; do not implement its superseded styling.
2026-10-24 corrective release. Visual sign-off pending.

## Authority
Scope is fitmacros-glass-experience-lab main only; previous verified SHA e8e0ffc91368de284223054ed796b983aaf8ba17. Workflow A: use the unchanged canonical `.agents/skills/github-direct-main-delivery/SKILL.md` (pinned source → complete Git blobs/tree → detached candidate → comparison → ONE guarded non-force main ref update). No shell clone requirement. Do not touch fitmacros-prod, Firebase, billing, domain logic, routes or unrelated UI.

## Canonical colors and surfaces
- colors.accent = #16A34A is the ONLY general action green in both themes. Remove forest, forestDeep and forestLight and never reintroduce them for buttons, chips, tabs, links, loaders or filters.
- Nutrient colors remain identical in both themes: Calories #FB3C43, Protein #FF8725, Carbohydrates #1BC65D, Total Fat #E8B917, Water #12BFF0; mineral and vitamin metric icon blue #5686D6.
- Keep approved canvas and ordinary content card fills unchanged: Light #EEF0F1 / #FBFCFD, Dark #101012 / #202023.
- FixedModal sheet: Dark #1C1C1E, cards #2C2C2F. NO visible top hairline and no broad white illumination overlay. Preserve subtle shadow, rounded silhouette and established dismissal lifecycle.
- Search and Log Food input fields share searchFieldFill: Light #E9ECEA, Dark #242427. Neutral selected chips and feedback replace supporting green tints.

## Shared selection and motion
- flatSelectionColor Light rgba(100,108,117,.24), Dark rgba(5,5,7,.42); corresponding opaque fallback flatSelectionSolid.
- Bottom active selector and Insights Weekly/Monthly/Yearly selector use the same SlidingSelectionFill. Resting states stay FLAT; only true supported native iOS during sliding may render Apple system glass; on web/PWA/Android always flat.
- Keep bottom-nav 285-ms glide and current pill motion. Do not add delayed navigation or shrink effects.
- DayCarousel selected date uses canonical #16A34A action green, not neutral navigation selection. Date-range navigation is a control track, not the same as a segmented tab selector.

## Press feedback and Share lifecycle
- `pressOverlayFill` Light rgba(66,75,86,.15), Dark rgba(255,255,255,.15) is **GLASS-only shine**: GlassSurface fallback, header action and meal ellipsis. Never use this translucent brightening as ordinary matte-menu feedback.
- **HISTORICAL RH-A rule (2026-10-25; SUPERSEDED 2026-10-26):** Broad matte content/menu/selection/controls darkening was introduced here and caused unwanted feedback. The approved replacement is explicit opt-in to `mattePaint(kind,surface,selected,selectionTone,feedback)` only for named roles. See `docs/APPROVED_INTERACTION_RESET_2026-10-26.md`. Resting colors and glass palette stay unchanged.
- Dark material examples: content `#202023 → #17171A`, fixed-modal card `#2C2C2F → #242427`, fixed-modal sheet `#1C1C1E → #151518`, floating menu `#17171A` pressed. Light content/card `#FBFCFD → #E0E2E5`. Never inject a per-consumer bright overlay on top of the selected fill.
- Copy/Move date cells retain their full-width hit area, but their persistent neutral selected fill **and** transient press fill use the same centered 35px circle; there must be no outer rectangular touch highlight. The separate food-date picker continues to use the authorized green selected day.

- Ordinary matte cards use useMattePress and darken on touch; Dark cardPressed is #17171A. Resting content fills unchanged.
- Glass halo shadows are neutral, not blue-gray; preserve restrained reflective rims on actual glass controls only.
- Header Share starts synchronously within the real user click to preserve browser transient activation. Its async routine always performs cancel() and resets activeHeaderAction in finally, including canceled share, clipboard fallback, unsupported sharing and errors. Do not invent a Share toast.
- More and Notifications already recover from X, backdrop and drag dismissal through FixedModal.onDismissComplete. Do not tie recovery only to X.

## QA and non-goals
Do not redesign screens, modify Copy/Move behavior, alter nutrition calculations, add features or modify production. Update tests and synchronized agent documents. Validate TypeScript, lint, app tests, USDA, web export, and focused browser interactions. Native iOS and user aesthetic sign-off remain deferred.

Historical documents on prior dark brightening or FixedModal top rim are superseded by this contract where they disagree.

## RH-A correction scope and evidence — 25 October 2026

The latest explicit user approval authorizes only RH-A matte interaction architecture, selected/pressed ownership, Copy/Move double highlight and equivalent controls, plus proportionate tests/docs. RH-B typography/accessibility, RH-C duplicate food editors/storage/history Move and RH-D cleanup/release closure remain **discussion-pending** and are NOT silently authorized here.

Actual consumer roles: `MetricTile`/`FoodEntryRow` remain existing direct `useMattePress` content-card consumers with identical `mattePaint('card','content')` tones. Floating meal menus use `MatteAction surface="floating"`; More and widget rows in fixed-modal cards use `surface="modal-card"`; manager headers use `surface="modal-sheet"`; ordinary UI/list rows use `surface="content"`; dropdown menu choices use `surface="floating"`. `kind="selection"` understands checked/selected accessibility state. `indicatorSize={35}` puts exactly one press/selection fill inside Copy/Move calendar hits. `kind="chip"` preserves the original unselected `colors.paper` surface and uses neutral selected fill.

Intentional exceptions not changed by RH-A: real Liquid Glass controls, the header pill and ellipsis glass shine, nav/period sliding indicator, Food Logs green date carousel, camera/shutter-specific controls, scroll-mediated Insights Edit opacity, chart rendering, form/data semantics, and still-pending PageHeader action classification. This is not approval of their runtime quality. No arbitrary per-consumer `restFill`/`pressedFill` overrides should return.

## 2026-10-26 approved interaction reset — current authority

The previous RH-A wording and its broad semantic feedback ownership are **superseded**. A touchable control has **no pressed background fill by default**, regardless of wrapping component or selected state. Callers request `feedback="darken"` only for widgets, logged food-entry rows, actual action-menu rows, food search and Library result rows, and dropdown option rows; they request `feedback="lighten"` only for neutral-filled confirmation buttons. The same visual plane owns the action, and selected indicators do not stack. Flat icon controls grow smoothly WITHOUT any filled shape; disclosure chevrons rotate only. Glass icon controls illuminate through real native glass or the existing fallback material, preserving their distinct motion. Bottom nav `src/ui/Shell.tsx` is explicitly untouchable under this ticket. Widget Manager row highlighting happens only during actual smooth Up/Down rearrangement. Camera icon controls become glass; Voice gets glass X upper-left, Retry upper-right, glass Continue. Obsolete Insights empty-state card is removed. Retired ordinary solid-filled buttons remain intact only as legacy until their respective screens are deliberately refined; do not generate a new universal category for them.

The complete approved mapping, exceptions and pending visual QA are in `docs/APPROVED_INTERACTION_RESET_2026-10-26.md`.
