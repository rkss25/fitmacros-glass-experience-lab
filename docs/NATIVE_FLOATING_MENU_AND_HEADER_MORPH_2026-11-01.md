# Native floating menu and adaptive header morph — 1 November 2026

> **NATIVE-FIRST GLASS OWNER (1 November 2026 — supersedes prior header/Pover mechanics):** [Native-first header and menus](NATIVE_FIRST_HEADER_AND_MENUS_2026-11-01.md). Header uses ONE SwiftUI interactive glassEffect capsule around plain native Button/Menu targets, resizing one native surface rather than merging separate glass circles or staging React Native icons. Destination Meals is SwiftUI Menu with native Copy Toggle and Move Button items, not a React Native Popover. Outlook subtitle: Scenarios & Projections. Source implementation does NOT prove native device rendering. Older contradictory header/dropdown paragraphs in this file are historical.


Status: SOURCE CANDIDATE. Physical iOS build, menu interactions, screenshot comparison, platform visual parity and user acceptance NOT TESTED.

## Owners
- `src/ui/Shell.tsx`: ONE persistent header host, one native `GlassView` (or existing fallback GlassSurface) with an animated right-anchored width. One shortcut is a **44×44pt circle**; 4 shortcuts are the same-height **209×44pt capsule** (44pt hit targets, 7pt gaps, 6pt side padding). Existing three-button width is 158pt. No separate one-button glass implementation, and no remount solely because the active route changes. Spring geometry is React Native Animated, while the glass material is native; do not claim the entire morph is implemented in SwiftUI. The right edge and top remain fixed; all scroll/title/navigation semantics stay unchanged.
- `src/ui/NativeMealActionMenu.ios.tsx` and `src/ui/MealSection.tsx`: use Expo SDK58 SwiftUI `MenuView` for each meal Total ellipsis, and `MenuView shouldOpenOnLongPress` for each food entry (native ContextMenu). Reuse the same Copy, Move and Delete business callbacks including confirmation. Native menu owns open/dismiss/tap-outside, not FloatingModal or a JS timer. Web/PWA/Android retain original anchored FloatingModal and 400ms row hold.
- `src/ui/NativeDestinationMealPicker.ios.tsx`, `src/ui/MealDestinationSheet.tsx`: native SwiftUI `Popover` anchored to the destination meal trigger inside the existing FixedModal, with `RNHostView` to preserve **Copy multi-select** and **Move single-select**; state and exactly-once submission gate remain in MealDestinationSheet. No second JS FloatingModal on iOS. Web/PWA/Android retain current anchored React Native selector. On compact iPhone the SwiftUI platform may adapt popover presentation, so the actual visual transition MUST be judged on device rather than assumed identical to MenuView.

## QA requirements
1. Static and executable: typecheck, zero-warning lint, source contracts, parity validator, browser tests for untouched fallback interactions, Vercel web export. No new UI console/accessibility noise in touched scope.
2. iOS native: verify 1→4→1 header morph preserves a single material body, right alignment and 44pt height in dark and light, clean tap target spacing, menu anchored to meal Total, ContextMenu on held row and ordinary tap still opens details, Copy and Move remain valid, Delete retains confirmation, anchored multi-select retains multiple checks and does not dismiss per selection, Move closes after single choice, system popover tap-outside and Close dismiss, no touch-through/duplicate modal, keyboard, focus, VoiceOver, narrow and large devices.
3. Ensure Expo UI Popover inside existing RN FixedModal presents safely on physical iOS; if it adapts unexpectedly to a sheet or conflicts with a parent modal, treat as failed device gate and correct the native presentation—not as equivalent to the desired menu behavior. SDK58 source API support does not prove rendered compatibility.
4. Scope: DO NOT alter existing tab order Logs / Insights / + / Outlook / Library, blue accent, goals/metrics data, nutrition engine, chart visuals, saved items, copy/move operations, or their data persistence. Do not change native files or lockfile. All previous functionality remains.

## Test evidence classification
- Repository source inspection and source contract assertions are SOURCE ONLY, not real execution.
- A Vercel web READY state validates that build pipeline, not Apple native UI.
- Until physical iPhone testing is provided, native geometry/optics/popover behavior and user acceptance remain pending.
