> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Former green Check/date and three-icon capsule assumptions are no longer current style authority. Keep current blue accent and adaptive native glass capsule. No source rollback, deletion or user visual acceptance is implied.

---

# Native iOS Liquid Glass polish — 30 October 2026

**Approved task:** The user's eight-item refinement and subsequent explicit flat-rest / glass-on-touch-and-motion clarification. **Base:** `cc432f75e51ec701af1e7e6a8ebd0e89f46e88a6`. **Delivery:** Workflow A, one guarded, non-force direct commit to `main`.

## Scope and shared owners

| Requirement | Canonical implementation | Source verification | Native gate |
| --- | --- | --- | --- |
| Higher top navigation | `Shell.tsx` raises both major title row and persistent action pill by 6pt on iOS | Same row/offset; preserved title scroll shrink | Real device position and header alignment |
| Lower bottom navigation | `Shell.NavBar` changes only iOS bottom safe-area offset from +8pt to +0pt; preserves Plus anchor and existing 65pt nav | Safe-area bounded, other platforms unchanged | Home-indicator clearance, overlap, tap reach |
| Apple-style corners | Native iOS continuous border curve in existing shared `GlassSurface`, flat card/track surfaces, selection, DayCarousel, FixedModal and nav; no radius changes | Same semantic radii, iOS guards for web/Android | Real iOS corners and masks |
| Selected diary date native green glass | `DayCarousel` reuses `GlassSurface variant="solidAccent"`, matching the accepted Check material | Existing day gesture, spring, selected-state semantics | iPhone tint/legibility and swipe |
| Compact header capsule | `Shell.PersistentHeaderActions`: 44pt capsule with 3×44pt touch targets, 7pt gaps, 6pt horizontal inset, native regular glass plus restrained neutral white tint | Same Share/Bell/Settings actions, no morph | On-device icon centering, coverage of text behind |
| Aligned scrolling headers | `HeaderChrome.EdgeBlur` removes opacity from the native GlassView and transitions native glass style; major ScreenHeader and FixedModal retain respective centered rows | No new divider, preserved scroll gating/dismissal | Native text concealment, centered title and actions |
| Normal bottom selector | `NativeScrubTabs.ios` remains single gesture owner; `GlassSurface.SlidingSelectionFill` supplies flat silver at rest and native glass only during press/hold/drag/glide. Native glass transition uses supported Expo SDK 57 `glassEffectStyle` configuration rather than opacity-zero rendering | No GlassContainer, no oversized lens, no icon resizing, no second gesture owner | Inspect touch-and-hold, spring snap, refraction, reduced motion |
| Compact tab selector on card surface | Reuse the exact same native scrub and selector material, 44pt native height; period track uses shared theme-aware `cardFill` | Existing period state and non-iOS 49pt track remain | Real-device compact legibility and selection |

**Rejected designs stay rejected:** the permanently oversized 75pt/50pt lens, grouped-base `GlassContainer`, gray tinted header and tab blur backdrop are not reinstated. The intended genuine iOS glass response is a simple style transition on the existing selector, not invented optics.

## Safety and evidence

Web, mobile web, PWA, Android selectors and position are unchanged. Plus, modal dismissal, native route commits, data, billing, authentication, food processing, charts and other typography remain intact. `GlassControl` and `LiquidAccentAction` Check implementation remain unchanged. Continuous border curves are guarded to native iOS where shared code reaches other platforms.

Source-contract assertions and candidate diff are **source evidence only**. TypeScript, lint, test suite, web builds, native build, runtime interactions, accessibility and final iPhone visual parity require actual execution/evidence; unrun checks must be reported NOT TESTED.

The supported Expo SDK 57 `GlassView` style transition and warning against opacity-zero rendering are documented at https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/ . Native React Native continuous border curves are documented at https://reactnative.dev/docs/view-style-props .

## Native acceptance checklist

Inspect light and dark modes; resting silver selector; tap-and-hold turns glass and releases cleanly; drag/glide stays glass until settle; periods stay on card background; date selection remains green glass and swipes; header/FixedModal scroll concealment, vertical centering and no underlying content bleed; top/bottom safe-area positions; 44pt touch targets; long-hold action suppression; Reduce Transparency/Reduce Motion; VoiceOver labels; no console errors. A successful Vercel build does not prove these.
