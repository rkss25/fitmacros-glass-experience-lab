**Historical checkpoint: For current colors, top-rim removal and Share recovery, see GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. Supersede earlier conflicting recommendations; keep approved dismissal lifecycle.**

# Dark Surface Hierarchy and Color Rollback — 2026-10-24

**Status:** Implemented as a Glass Experience Lab corrective candidate. User visual sign-off is pending.

## Authority and boundaries

The scope is exclusively `rkss25/fitmacros-glass-experience-lab`, starting from the verified main source tree `a36d3384490eee91581690bd9375b6275ec259de`. Preserve the user's approved near-black Dark Mode canvas and existing page-card appearance, the bright-edge restrained Liquid Glass specification, Light Mode, FixedModal dismissal recovery, and bottom/header motion. No new functionality, layout overhaul, routing, Firebase, billing, native release, or production repository edits are authorized by this checkpoint.

## Exact surface roles

A darkened backdrop remains behind each FixedModal, with its existing subtle shadow and low-contrast top reflective hairline. Do not brighten or tint the *entire sheet* with a broad white illumination overlay.

- **Canvas:** Dark `#101012`, unchanged.
- **Ordinary app cards:** Dark `#202023`, unchanged.
- **FixedModal surface:** Dark `#1C1C1E` (shared `fixedModalFill`).
- **Cards within FixedModal:** Dark `#2C2C2F` (shared `fixedModalCardFill` and `fixedModalCardSurface`).
- **FloatingModals / glass controls:** Preserve existing materials.
- **Light:** `fixedModalFill === colors.canvas`, `fixedModalCardFill === cardFill`, as before.

Use these **semantic shared roles**, not individual color overrides per modal. More, Goal details, Copy/Move, Widget Manager, Edit Food, Nutrient Totals, Notifications, and other existing fixed-sheet cards consume the same internal role. The FixedModal header's scroll-concealment tint follows the sheet background in Dark Mode rather than bleeding app canvas blue/black into the header.

## Color rollback

Roll back the 2026-10-24 brightening pass **exactly** to the previous sharp nutrient colors and action green from commit `275e74de30080099a886ada1948e7bdb3775e49b`, which are the earlier accepted reference. Dark selected-date fill returns to `#16A34A`, instead of the lighter `#32D76F`.

| Metric | Restored color |
| --- | --- |
| Calories | `#FB3C43` |
| Protein | `#FF8725` |
| Carbohydrates | `#1BC65D` |
| Total Fat | `#E8B917` |
| Water | `#12BFF0` |

Undo the contrasting dark icon-glyph change introduced specifically for the brightened badges. Keep default light metric colors and labels unchanged. The global Dark Mode base canvas and charcoal ordinary cards remain approved.

## Verification

Source gates: TypeScript, ESLint, app tests including palette reversibility and modal role contract, USDA integrity, agent/skill mirror check, fresh Expo web export. Focused mobile-browser check: render More/Goal details in Dark Mode and compare sheet, card and canvas computed colors; verify selected-date green; switch Light and confirm exact restoration. Do not claim native iOS or visual sign-off until the user tests.

Workflow A: one verified source tree, one non-force direct-main Lab commit after local validation, then verify GitHub main, Vercel exact SHA and CI state. No branches, PRs, blind publishing or production changes.

This checkpoint **supersedes the broad-illumination and color-brightening sections** in `FIXED_MODAL_ELEVATION_AND_DARK_SEMANTICS_2026-10-24.md`; its shared dismissal lifecycle implementation remains authoritative.
