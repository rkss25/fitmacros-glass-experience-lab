# Glass Experience Lab — Interaction and Theme Consistency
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
- pressOverlayFill Light rgba(66,75,86,.15), Dark rgba(255,255,255,.15), reused by GlassSurface fallback, header action shine and MealSection ellipsis/menu actions. No one-off bright pressed overlay.
- Ordinary matte cards use useMattePress and darken on touch; Dark cardPressed is #17171A. Resting content fills unchanged.
- Glass halo shadows are neutral, not blue-gray; preserve restrained reflective rims on actual glass controls only.
- Header Share starts synchronously within the real user click to preserve browser transient activation. Its async routine always performs cancel() and resets activeHeaderAction in finally, including canceled share, clipboard fallback, unsupported sharing and errors. Do not invent a Share toast.
- More and Notifications already recover from X, backdrop and drag dismissal through FixedModal.onDismissComplete. Do not tie recovery only to X.

## QA and non-goals
Do not redesign screens, modify Copy/Move behavior, alter nutrition calculations, add features or modify production. Update tests and synchronized agent documents. Validate TypeScript, lint, app tests, USDA, web export, and focused browser interactions. Native iOS and user aesthetic sign-off remain deferred.

Historical documents on prior dark brightening or FixedModal top rim are superseded by this contract where they disagree.
