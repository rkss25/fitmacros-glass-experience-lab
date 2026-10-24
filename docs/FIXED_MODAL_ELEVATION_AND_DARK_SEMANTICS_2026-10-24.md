**Historical checkpoint: For current colors, top-rim removal and Share recovery, see GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. Supersede earlier conflicting recommendations; keep approved dismissal lifecycle.**

# FixedModal Elevation, Dismissal Recovery & Dark Semantic Colors
**Lab corrective checkpoint — 2026-10-24. User visual acceptance still pending.**

## Authorized scope and exclusions

This checkpoint applies **only** to `rkss25/fitmacros-glass-experience-lab`. Retain the approved neutral Dark Mode canvas `#101012`, existing charcoal content cards, all light-theme materials, the native Liquid Glass/fallback rim standards, and the already-approved bottom-navigation glide. Do not modify fitmacros-prod, Firebase, billing, navigation timing, or unrelated screen layouts.

## Unified FixedModal material

All instances of the shared `FixedModal` inherit composited elevation directly from the existing canvas. In Dark Mode a 6%-opacity neutral-white illumination layer, a 7.5%-opacity neutral top hairline, a restrained shadow, and a dark backdrop create visible depth. These are **optical material effects**, not per-screen surface palettes. Light Mode retains its existing surface and backdrop. FloatingModals remain independent. Header blur must be neutral in Dark Mode (not blue-gray).

## Unified FixedModal dismissal completion

`FixedModal.onDismissComplete` is emitted **once after the closing animation has finished and the React Native Modal is unmounted**, for any close trigger: X, backdrop, platform close or pan-down. Do not attach recovery exclusively to X, do not use arbitrary delays, and do not cancel the sheet's entrance before the next press. More and Notifications bind their completion to resetting the shared header-pill controller and action shine. The approved bottom-navigation behavior is unchanged.

## Brighter Dark semantic data colors

The existing central token authority owns nutrient fills and text across Food Logs, charts, widgets, metric icons and macro displays: Calories `#FF4D5A`, Protein `#FF963B`, Carbohydrates `#31D976`, Total Fat `#FFD347`, Water `#37CFFF`. Accent green is `#32D76F` in Dark Mode, with the original light green unchanged. Nutrient tracks stay subdued. Nutrient badges use contrasting dark glyph ink on bright Dark Mode fills. Switching back to Light must restore **every** overridden Light token, including semantic aliases.

## Validation and acceptance

Source gates: TypeScript, ESLint, complete app tests (including palette reversibility and shared dismissal contract), USDA verification, agents/Claude mirrors, and Expo web export. Browser checks must exercise repeated More/Notifications open-close for X, backdrop and rested touch swipe, and confirm elevated Dark surface. Actual native iOS gesture/device and final design acceptance remain **deferred to user review**, never relabeled passed.

Workflow A: from verified Lab `main`, one non-force guarded direct-main commit after checks, followed by exact-SHA deployment/CI status report. No branches, PRs or unvalidated claims.
