---
name: liquid-glass
description: "Mandatory native-iOS-first Liquid Glass, fluid motion and appropriate browser/PWA/Android fallback skill for fitmacros interactive controls."
---

# Canonical liquid-glass skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Mandatory for any authorized UI surface, modal, glass touch, matte selection, animation, typography or interaction feedback change.

## Prerequisites
Read `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md`, `docs/OCT24_CONTROLLED_CORRECTIONS.md`, the exact UI source and the current ticket. Supported native iOS uses system Liquid Glass, subject to platform checks. `NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT` is historical background where conflicting.

## Procedure
1. Inventory shared material/motion/typography owners and all equivalent consumers. Categorize genuine glass, matte press, persistent matte selection, sliding flat-at-rest navigation selection, visible chart data selection, and Food Logs green day exception.
2. Genuine glass X/Back/header actions use approved shared glow/spring treatment; preserve sharp icon content, no global shrink or fake vertical lift. Native iOS uses system glass without custom fake rims.
3. **2026-10-26 approved reset:** no matte surface-fill feedback by default. Explicit `feedback="darken"` is limited to widgets, logged food-entry rows, action-menu rows, dropdown options and food search/Library result rows; explicit `feedback="lighten"` is limited to neutral-filled confirmation buttons. Widget Manager moving rows highlight only during actual reorder. No new pressed fill on text actions, chips/filters, expand headers, dropdown triggers, modal surfaces, date/period selectors, or flat icons. Flat icons may smoothly grow-and-return; glass icons retain separate illumination. Preserve selected/disabled/focus semantics and 44pt targets where feasible.
4. **2026-10-28 approved Plus and selector motion:** Bottom nav and metric period selectors are flat translucent silver at rest on ALL platforms. During selection travel, native supported iOS reveals genuine system Liquid Glass without a synthetic stretch; web/PWA/Android glide the SAME flat silver selection material throughout, without glass imitation, shape stretch or optical swapping. Preserve 285ms bottom-nav timing, destinations, accessible tabs and Reduce Motion/Transparency. Central Plus exclusively owns the special hold interaction: supported native iOS delegates its look and fluid response to the interactive system GlassView WITHOUT any custom Pan, scale or glow animation; web/PWA/Android use the existing standard accent-filled GlassControl grow/glow only, through a re-export of LiquidAccentAction. No custom deformation, pan, touch-move or simulated iOS physics is permitted outside native iOS. Tap opens Log Food, long-hold release never activates. Accent-filled Check shares the regular `GlassControl` action feedback with X/Back and does NOT inherit Plus's pan gesture.
5. **28 October approved header refinement:** The major-screen title alone is visible at rest; its established scroll shrink continues while its tagline fades in. Do not show tagline at rest or cancel title shrink. Main and FixedModal headers have NO permanent horizontal divider. Both action rows use shared centered geometry across iOS/web/PWA/Android. The scroll-only native Liquid Glass and web/native fallback blur-fade are moderately translucent with a soft lower edge, never almost solid or too faint. Preserve FixedModal size/scroll/dismissal and the Plus/bottom-nav interactions. See `docs/HEADER_MOTION_GLASS_BALANCE_2026-10-28.md`.
6. Current theme/semantic tokens and approved card fills remain unchanged unless expressly authorized. Keep accurate full/compact nutrient labels by available layout width. No accidental duller fill, double ring or blue-gray halo.
6. For modal work preserve FloatingModal / FixedModal / FullscreenCamera taxonomy, correct entrance geometry, dismissal and reduced-motion behavior. Protect native and web data/action semantics.
7. Validate source owners and touch lifecycles; run rendered mobile/desktop and native evidence only when actually available. User aesthetic approval is independent.

## Output
Canonical owner map, equivalent consumer migration list, cross-platform role matrix and independently classified source/browser/native/user checks.

## Acceptance
One coherent owner for each material role; all relevant authorized consumers use it; no regression to conflicting historical glass/selection specs.

## Recovery
Reproduce against exact current source and real rendered evidence; repair the correct shared primitive before adding local exception.

## Anti-pattern
Never imitate Apple system glass with fake overdraw on native. Never apply glass to all cards, generic press shrink, incidental vertical lifts, opaque dimming of unselected resting cards, or stale historical "latest" design advice.

## Example
A neutral-filled Delete confirmation button lightens its existing shape and keeps red text; menu rows darken individually; X/Back/header actions use glass feedback; flat arrows grow without a filled background; bottom navigation stays protected.

## Approved pressed-light and glyph correction, 26 October
Do not infer glass optics from neutral matte colors. The shared `pressOverlayFill` used by fallback GlassSurface and localized header-action shine must be translucent luminous white, never gray/opaque pressed fill. Preserve the resting rim paths and native-iOS real Liquid Glass. Both quiet and solid-accent glass controls must visibly illuminate; flat icons must never use this overlay. `FlatIconAction.useFlatIconMotion` is the canonical standalone glyph-motion owner (centered grow-and-return, visible ~1.18x peak, NO button fill); anchored meal ellipsis shares it. **Superseded by recorded 26 October corrective evidence:** MatteAction selected dropdown and More/action-menu rows have NO artificial post-release callback delay. They darken only while touched and release immediately; selection is independently shown by check/typography. Keep the rest of the material and mode matrix unchanged. Widget FLIP rows must be OPAQUE to prevent text bleeding through during crossings. WidgetManager measurement-based rounded FLIP is a specialized exception, NOT a generic list animation. Audit ALL equivalents, verify repeated taps and Reduce Motion; source checks cannot claim browser/native/user visual success.

## Later user-directed canonical feedback reuse — 26 October
The earlier 'menu actions have NO artificial post-release callback delay' remains true, but **it never meant a zero-length pressed dwell**. The current explicit rule supersedes the old `touchOnly` shortcut: widgets, More/Copy/Move/Delete rows and dropdown option rows share **the same existing 150ms `useMattePress` minimum visible feedback and `runAction`**. Preserve the prior fix to selected/unselected palette parity. Do not invent separate action-specific timings, queues or colors. In the header pill, localized active-action identity must be cleared by the existing `usePressPop` return completion and recovery paths, not only modal dismiss or Share promise completion; Share still starts synchronously and a stale async Share result must never reset another tap. See `docs/FEEDBACK_OWNERSHIP_AUDIT_2026-10-26.md`. Complete press lifecycle equality is mandatory even when source uses a shared component.

## Final canonical matte feedback modes — 26 October
Follow the user's newer two-mode rule, superseding previous checkmark-only/no-selected-row-rest wording: **one `useMattePress` hook with only `tap` and `selection`.** `tap` paints its approved material for >=150ms before a dismissing action; release can happen after unmount. `selection` persists the *same* fill while selected and clears on another tap, with NO animation release timer. Copy destination meal multi-select uses selection; Move (single picker dismissal), FormDropdowns and More/action menus use tap. Selected single-choice items show the same fill on reopening. No consumer-specific timing or duplicate paint planes. Browser-native tap highlight is suppressed only on opted-in matte controls. Existing glass, flat-icon, card rest fills, date/calendar exception, nav and reorder remain independent. Read `docs/APPROVED_INTERACTION_RESET_2026-10-26.md` latest section and `docs/QUALITY_GATES.md`; source-only verification is not visual approval.

## Approved corner and anchored-picker ownership (28 October)

`src/ui/tokens.ts` holds semantic radii, including `floating` (23), `floatingInset` (6) and `floatingOption` (17); all ordinary anchored floating rows derive their inner 17pt curve from the parent, not local numbers. `ModalPresentation.FloatingModal` is the only floating presentation owner on all platforms. Copy/Move must never install a native iOS inline dropdown in place of the shared floating picker. Preserve exceptions for genuinely different component roles (calendar circle, fullscreen camera, custom pill, fixed sheet) rather than forcing a single radius globally. On iOS, persistent native selector glass must be mounted with UI-thread opacity, not swapping components during React state updates. Browser and Android use flat silver for their whole glide.

## 29 October 2026 — newest explicit native FoodNoms-reference refinement

The user approved a new **native-iOS-only** optical selector direction that supersedes this skill's old instruction to make iOS selection matte at rest or fade system glass only during travel. A selected iOS tab now rests as a raised, real GlassView lens and remains visibly glass throughout motion, inside the same GlassContainer as the bar. The native 65pt bottom bar has a 75pt selection lens; the native 44pt period row has a 50pt lens. The glass lens may optically blend with the base via the native compositing group. No icon magnification, artificial glass overlays or opacity-zero ancestors. Preserve one committed destination on release, Reduce Motion/Transparency fallback, and non-iOS flat-silver indicators.

The major main-screen action pill now remains the same three icons at all scroll offsets (no contextual collapse or hold label morph), compact 48pt high with equal top/bottom centering and generous lateral spacing. **Do not** remove scrolling title shrink/tagline reveal. Shared accent-glass `GlassControl` now uses native interactive green-tinted GlassView when supported, giving Check native grow/glow while preserving the existing solid accent + shared press feedback as an accessibility/unavailable-glass fallback; the Plus remains independent. No parallel screen-specific material implementation. See `docs/IOS_FOODNOMS_GLASS_REFINEMENT_2026-10-29.md`; optical equivalence needs physical iPhone evidence and user review.
