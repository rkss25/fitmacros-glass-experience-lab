# Library secondary pages and shared page/modal motion

**Approved corrections #5–#7, 28 October 2026.** Repo `rkss25/fitmacros-glass-experience-lab`, Workflow A direct main. Starting GitHub SHA `07eac755349e56a550f9b638f0b2e1b498509ae6`.

## Approved UI behavior

- Primary `/library` remains a main tab with its own dynamic Library header, tab navigation and recents.
- Tapping Foods, Recipes or Meals pushes `/library/[category]` (real navigable and deep-linkable secondary routes). Their header is the same shared `PageHeader` used by Profile: centered category title, glass Back in upper left, functional Create in upper right, no duplicated breadcrumb or duplicate title in content. The global action pill and bottom nav are hidden automatically on secondary routes, not by per-page exceptions.
- Lists, empty states, editing and creation use unchanged demo domain actions. Both Library home and category pages consume the shared `usePersonalLibraryItems` hook and `PersonalLibraryEditorHost`, which owns the existing `useFixedModalRetention` iOS-safe modal lifecycle. Invalid category URLs redirect to Library.
- `app/_layout.tsx` applies `transitions.detailPage` to all secondary routes including `library/[category]` and Profile, preserving native iOS push/pop and existing non-iOS slide. Main tab transitions remain owned by the nav system.

## Shared animation design

`src/ui/interactionMotion.ts` is the single role-based preset source:
- **Detail page:** iOS `simple_push` 290ms; elsewhere `slide_from_right`, already used by Profile.
- **FloatingModal:** role-specific anchored, centered and iOS entrance/spring/scale/exit settings; existing values retained.
- **FixedModal:** 280ms open and 230ms exit; existing sheet geometry, scroll and dismissal lifecycles retained.
- **Reduced Motion:** existing zero-duration branch remains for supported modal presentation paths.

Do not replace different presentation roles with a single arbitrary animation. Do not change the 285ms main bottom-nav glide, selector feedback, native iOS Liquid Glass, header shrink/tagline, modal buttons/height or domain behavior.

## Verification status

Source-contract checks can confirm route registration, shared ownership, absence of local category swap, preserved actions and common presets. Expo Router/browser transition visuals, native UIKit push/pop, sheet animation/easing and Android/PWA interaction must still be tested in real runtimes. Vercel build/READY is not native acceptance.

## Approved icon roles and Vercel build correction — 28 October 2026

Library home category glyphs: Foods = Lucide `Apple`, Recipes = `CookingPot`, Meals = `UtensilsCrossed`. The canonical `MetricGlyph` uses `Pill` for all vitamin-prefixed metrics and `Atom` for the defined mineral metrics across widgets, manager rows, and metric details; no extra icon mapping per consumer. Keep existing accent, metric colors, sizes, stroke widths, layout, and accessibility unchanged. `Gem` is intentionally unassigned pending separate user approval. Correct the shared FloatingModal centered transition key from `transitions.floating.center` to `transitions.floating.centered`, addressing the documented TS2551 Vercel build failure on commit `6efaa00b0908bf57e1945e77519e2ef2d9f79a1e` without changing the approved transition timing or navigation behavior. Build and device acceptance remain independent evidence gates.
