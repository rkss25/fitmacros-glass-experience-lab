# Plus and Selector Liquid Glass — Approved Correction (2026-10-28)

Repository: rkss25/fitmacros-glass-experience-lab; Workflow A, one guarded direct-to-main commit. Source reference: 91effa31f07de77cc248eafb34acc288c6b17b8e.

## User-approved behavior

**Bottom navigation / period tabs:** At rest the selected item is a quiet, relatively flat translucent light-silver matte. During tap selection or swipe glide its indicator stretches into a visible liquid-glass lens, then settles back to flat. On supported iOS this is native system GlassView, blended over a stable flat base during movement; on web, mobile web, PWA and Android it stays flat silver throughout the existing glide, with no glass simulation or stretch. Never use the full glass lens as a permanent selected fill. Preserve the existing 285ms bottom-nav route glide, native scrub-release selection, period tab data state and selected accessibility semantics. Respect native Reduce Motion and Reduce Transparency.

**Central Log Food Plus (latest approved):** Native iOS exclusively uses the actual accent-tinted interactive system Liquid Glass, with no custom directional geometry or synthetic optics; a tap opens Log Food, and releasing after long hold does not activate the action. On web/mobile web/PWA/Android, Plus is the same ordinary circular accent-glass action as other buttons—standard grow/glow, no hold-drag deformation or dedicated gesture. Preserve the original size and anchor. Native FoodNoms-like response requires on-device visual verification.

**FixedModal Check:** The Check remains accent-filled but uses the same common GlassControl illumination/grow-and-release feedback as the X/Back actions. It does not pan, stretch toward the finger or inherit a separate Plus gesture. Preserve confirmation guard, disabled state and exactly one confirm callback.

## Ownership and exceptions

- src/ui/LiquidPlusAction.ios.tsx — Plus-only system interactive glass, tap and hold-action suppression; no custom pan physics, routes or modal ownership.
- src/ui/LiquidPlusAction.tsx — a simple re-export of LiquidAccentAction for non-iOS platforms, sharing GlassControl grow/glow, action and accessibility semantics. There is no non-iOS deformation helper or special gesture.
- src/ui/LiquidAccentAction.tsx — ordinary accent-filled GlassControl wrapper for Check. The former native Plus/Check combined iOS override is retired.
- src/ui/GlassSurface.tsx — the single shared resting/moving selector material; the flat silver fallback throughout movement outside iOS; genuine native iOS glass is only visible while moving, never a second permanent selected fill.
- src/ui/NativeScrubTabs.ios.tsx, src/ui/Shell.tsx, app/metric.tsx — indicator geometry and wiring, with route and data behavior unchanged.
- src/ui/ModalPresentation.tsx — Check consumer only. No fixed-modal geometry or sheet lifecycle redesign.

## Verification boundary

Source contract assertions cover owner separation, one-action semantics, flat/rest material, gesture and stretch implementation, preserved timing, and legacy negative cases. Executable TypeScript, lint, app tests, desktop/mobile browser visual interactions, Android behavior, native iOS gesture/material/device behavior and user's aesthetic sign-off require separately obtained evidence. A Vercel READY status alone does not establish UI correctness. No change to fitmacros-prod, schema, billing, camera, data or logging logic.

## 28 October follow-up — native-first corrective approval

The user rejected the oversized browser Plus seen after the first implementation. The previous two-axis 62% stretching and additional synthetic iOS pan/scale/glow are **superseded**. In particular, the previous iOS hold/pan owner described above must not be restored.

- **Supported native iOS:** render the Plus using the system's interactive, accent-tinted `GlassView`, with no custom Pan recognizer, no independently animated scale/translation, and no overlaid fake glow. Apple's interactive material provides the basic organic grow/glow response and any available touch deformation. A long hold is prevented from accidentally invoking Log Food; a normal tap and an accessibility activation invoke the existing action once. Whether iOS reproduces FoodNoms' exact directional drag remains **unverified** until real iPhone testing.
- **Native iOS fallback:** when Liquid Glass is unavailable or Reduce Transparency is enabled, use existing shared glass press feedback, rather than fabricate native liquid physics.
- **Web/mobile web/PWA/Android:** final user correction supersedes this 10% deformation attempt. Keep the existing common grow/glow and Log Food tap behavior only. Do not mimic Apple's directional glass deformation on other platforms. Remove all non-iOS geometry helpers, animation owners and gesture handlers. The common GlassControl continues to own accessibility and reduced-motion support.
- **Unchanged:** Check/X/Back ownership, bottom navigation and period selectors, 285ms glide, modal actions, data state, layout and theme. Native-first is a guiding implementation principle, not authorization for unrelated rewrites.

Verification must distinguish source assertions and bounded math tests from rendered browser/Android/iOS interactions. This corrective does not imply native/device visual acceptance.

## Final non-iOS Plus cleanup approval — 28 October 2026

Explicit user direction: **do not imitate Liquid Glass deformation outside iOS**. Removed `src/ui/plusDeformation.ts`, `tests/app/plusDeformation.test.ts` and the non-iOS `LiquidPlusAction` custom pan/touch/geometry implementation; `LiquidPlusAction.tsx` now re-exports the existing shared `LiquidAccentAction`. Do not reintroduce any special non-iOS Plus gesture. Native iOS `LiquidPlusAction.ios.tsx`, all bottom navigation selectors, the recent shared top-header and fixed-modal corrections, and the current navigation behavior are untouched by this cleanup.

**Consolidated status after this approved batch:** Bottom nav/period-selector rest/move treatment: source implemented, visual acceptance pending; native iOS Plus interaction: source implemented, physical-device parity pending; non-iOS Plus fallback: standard grow/glow, custom deformation removed; modal Check: standard accent-glass action; major screen title/tagline/glass header and FixedModal alignment: source implemented, live visual approval pending. None of these pending **verification** items is silently treated as passed or erased.

**Approval process for future batches:** When the user adds more issues, carry forward all unresolved approved issues. Before any *new* implementation, restate a single consolidated list with status/ownership, identify decisions, and wait for an explicit go-ahead. An addition does not cancel prior approval.

## Latest selector clarification — 28 October 2026

The user confirmed that web/Android gliding itself already worked: the problem was simulated glass material and its slow flat-glass-flat switch. Both selectors now glide one unchanged flat silver fill outside native iOS; browser/Android stretching is removed. Native iOS no longer overlays an independent 105ms stretch and 110ms return or React-mounted optical material. NativeScrubTabs maintains a persistent base and a native glass layer faded on the UI thread while it travels, preserving gesture selection semantics and the previous motion durations. This is source implementation only; live iOS must be checked separately.
