# Native iOS Liquid Glass — FoodNoms-reference refinement

**REJECTED AFTER iPHONE REVIEW — NOT THE CURRENT IMPLEMENTATION CONTRACT.** The user rejected the oversize/merged selector and tinted header result shown after commit `7a0e4d2`. The Check-button change alone was accepted. The exact earlier selector/header visuals were restored while keeping a persistent three-action header; see [`IOS_GLASS_RESTORATION_2026-10-29.md`](IOS_GLASS_RESTORATION_2026-10-29.md). All design assertions below describe the rejected attempt and must not be followed as active requirements.


**Approved:** 29 October 2026  
**Baseline:** `82b155c48c0097a2d6ccf20bd4b05e1a7e46c7a9`  
**Workflow:** A — one guarded GitHub direct-main commit, no PR/branch.  
**Source owners:** `src/ui/Shell.tsx`, `src/ui/headerMaterialMath.ts`, `src/ui/NativeScrubTabs.ios.tsx`, `src/ui/GlassSurface.tsx`; metric period consumer `app/metric.tsx`. Native-only selection effects and shared control-material changes; no new per-screen glass controls.

## Consolidated approved issue register

| Issue | Approved correction | Source checkpoint status | Acceptance gate |
|---|---|---|---|
| Main header pill too faint, tall, uneven, tight icon spacing | Fixed three-icon pill, 48pt visual height, centered in the existing 74pt header row, 44pt hit slots, 7pt icon-slot spacing and 6pt side inset, modest neutral iOS glass tint | Implemented in detached candidate; confirm published diff | Native light/dark visual review, VoiceOver and hit targets |
| Header pill morphs into context-specific actions | Remove the scroll-driven replacement and label-expansion morph; Share, Notifications, Settings remain available, scroll title shrinking and tagline reveal remain | Implemented in detached candidate; confirm published diff | Navigate/scroll/long-hold/Share from each primary tab |
| Bottom nav and period selectors insufficiently glassy, constrained height, no merging; period tabs oversized | Existing `NativeScrubTabs.ios.tsx` owns a persistent system GlassView indicator + system-glass base within one GlassContainer, with native geometric/lens overflow: 65pt/75pt bottom and 44pt/50pt period. Preserves normal-size icons, native pan selection and fallback | Implemented in detached candidate; confirm published diff | iPhone: optical edge/refraction, adjacent-content reflection, merge/split, tap/drag/release, accessibility |
| Check button only glows rather than native Grow + Glow | Existing `GlassSurface` and `GlassControl` supply accent-tinted interactive native glass to the shared `LiquidAccentAction` used by FixedModal Check; old solid-plus-synthetic feedback retained as fallback | Implemented in detached candidate; confirm published diff | iPhone: check press/grow/illumination/release, safe confirm, disabled state |

All **native optical**, real-device, VoiceOver, dynamic text and user visual comparisons remain **NOT TESTED** until device evidence exists. A Vercel web READY deployment cannot satisfy them. No native claims are inferred from a source check.

## Architectural boundaries and regression plan

- Existing bottom navigation and metric-period routes/state keep the shared native scrub owner. Supported iOS is the only place where selector rendering changes; both still snap to one selection on release. The system GlassContainer provides platform-native merging; no hand-drawn rim, simulated magnification, explicit blur opacity crossfade or new gesture owner.
- Existing web/PWA/Android selector material remains flat silver throughout movement. The web nav uses the original 285ms animation. The period non-iOS component retains its spring/49pt dimensions.
- The `GlassControl` material change reaches equivalent native accent-glass actions consistently; it does not alter Plus's separate native implementation, generic card fills, popup structure, app flows, saved data, billing or production.
- `src/ui/headerMaterialMath.ts` remains the shared header vertical geometry owner. No change to `MAIN_SCREEN_HEADER_HEIGHT`, title shrink or subtitle fade. The header's single persistent action set is unchanged across primary routes.
- Focused source checks: `tests/app/iosFoodNomsGlassRefinementContract.test.ts`, plus updated existing selector, header and native action contracts.
- Native post-publish acceptance checklist: light/dark, Reduce Transparency, Reduce Motion, fast repeat tab selection, finger scrubbing both directions, intermediate preview and one final selection, Plus stays normal, header action taps and hold cancellation, Check press/confirm, secondary pages, accessibility hit targets and screen-reader selection names.
