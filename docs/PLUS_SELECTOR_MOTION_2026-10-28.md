# Plus and Selector Liquid Glass — Approved Correction (2026-10-28)

Repository: rkss25/fitmacros-glass-experience-lab; Workflow A, one guarded direct-to-main commit. Source reference: 91effa31f07de77cc248eafb34acc288c6b17b8e.

## User-approved behavior

**Bottom navigation / period tabs:** At rest the selected item is a quiet, relatively flat translucent light-silver matte. During tap selection or swipe glide its indicator stretches into a visible liquid-glass lens, then settles back to flat. On supported iOS this is native system GlassView; on web, mobile web, PWA and Android this is the shared blur/rim fallback. Never use the full glass lens as a permanent selected fill. Preserve the existing 285ms bottom-nav route glide, native scrub-release selection, period tab data state and selected accessibility semantics. Respect native Reduce Motion and Reduce Transparency.

**Central Log Food Plus:** Only this control deforms on hold-drag. The initial circle remains anchored in its nav slot. Its material extends elliptically toward the finger while the icon and tap target stay in place; releasing resets the material. A normal tap opens Log Food once. A hold/drag/release is a preview and does not open a modal. Supported iOS uses interactive tinted native Liquid Glass for this material; other platforms preserve their accent material with elastic deformation. Never generalize this gesture to solid-accent buttons.

**FixedModal Check:** The Check remains accent-filled but uses the same common GlassControl illumination/grow-and-release feedback as the X/Back actions. It does not pan, stretch toward the finger or inherit a separate Plus gesture. Preserve confirmation guard, disabled state and exactly one confirm callback.

## Ownership and exceptions

- src/ui/LiquidPlusAction.ios.tsx — native Plus-only hold/pan and original-position glass deformation; no route or modal ownership.
- src/ui/LiquidPlusAction.tsx — web/PWA/Android Plus-only press/touch deformation fallback, with existing usePressPop tap dispatch.
- src/ui/LiquidAccentAction.tsx — ordinary accent-filled GlassControl wrapper for Check. The former native Plus/Check combined iOS override is retired.
- src/ui/GlassSurface.tsx — the single shared resting/moving selector material; a blurred fallback only while moving, never a second pressed fill.
- src/ui/NativeScrubTabs.ios.tsx, src/ui/Shell.tsx, app/metric.tsx — indicator geometry and wiring, with route and data behavior unchanged.
- src/ui/ModalPresentation.tsx — Check consumer only. No fixed-modal geometry or sheet lifecycle redesign.

## Verification boundary

Source contract assertions cover owner separation, one-action semantics, flat/rest material, gesture and stretch implementation, preserved timing, and legacy negative cases. Executable TypeScript, lint, app tests, desktop/mobile browser visual interactions, Android behavior, native iOS gesture/material/device behavior and user's aesthetic sign-off require separately obtained evidence. A Vercel READY status alone does not establish UI correctness. No change to fitmacros-prod, schema, billing, camera, data or logging logic.
