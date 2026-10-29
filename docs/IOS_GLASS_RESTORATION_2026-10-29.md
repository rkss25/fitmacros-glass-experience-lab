# Native iOS Liquid Glass — approved corrective restoration (29 October 2026)

**User acceptance:** The native visual changes published as `7a0e4d2` were rejected after screenshot/device review. The Check-button improvement was explicitly retained. This document supersedes the failed optical prescription in `IOS_FOODNOMS_GLASS_REFINEMENT_2026-10-29.md`.

**Workflow:** A — existing main, one detached candidate, one guarded non-force fast-forward; no branch, PR or alternate environment.

## Correction ledger

| Issue | Current approved source correction | Validation |
| --- | --- | --- |
| Header appears gray, oversized, incorrect optical balance | Restore original untinted regular iOS GlassView, 146pt wide/52pt high geometry and original internal 2pt gap/4pt padding from pre-change checkpoint `82b155c`. Do **not** restore its scroll or long-hold action-specific morph: three shared Share, Notifications, Settings controls persist. | Static source diff and targeted contracts; iPhone and user optical sign-off pending |
| Bottom nav selector morphs into a giant blob | Restore **the entire original** `NavBar` source from `82b155c` and **the entire original** `NativeScrubTabs.ios.tsx` source; remove new `GlassContainer`, permanent enlarged glass lens and tint. Existing shared `GlassSurface` owns background; native scrub owns gesture/material movement. | Original source blob identity and regression assertions; native comparison pending |
| Native period tabs inherit oversized/merged appearance | Restore original `NativeScrubTabs.ios.tsx` and `app/metric.tsx` (49pt native period bar) verbatim; non-iOS values unchanged. | Original source blob identity and regression assertions; native comparison pending |
| Green Check button press behavior | **Keep** the accepted shared `GlassSurface.tsx` native accent-glass update: native interactive `GlassView` on supported iOS, existing solid-accessibility fallback, no Plus coupling. | Source invariants checked; user reports success |

## Strict protection

- Do not redesign or imitate FoodNoms during this restoration. Any improved optical treatment is a **separate future approval**.
- Preserve screen-specific title shrinking, subtitle transitions, content density and all navigation routes.
- Keep 44pt touch targets and action handlers; long-hold header icons must not morph or trigger the action on release.
- Preserve Plus, all FixedModal/FloatingModal owners, native iOS navigation gestures, non-iOS selectors, web, installed PWA and Android.
- Do not change `fitmacros-prod`, external services, dependencies, app state or business logic.
- Replace superseded optical tests with `tests/app/iosGlassRestorationContract.test.ts`; keep corresponding original scrub and period selector regression tests. Do not leave tests asserting rejected geometry.
- **Source verified** is not **native verified**. Reinstall and review iPhone in light/dark, scroll and selection drag/release, Reduce Motion/Transparency, full header action behavior and Check confirmation. Vercel web status does not certify native rendering.

**Status:** Code is a corrective source checkpoint until device and user acceptance are supplied.
