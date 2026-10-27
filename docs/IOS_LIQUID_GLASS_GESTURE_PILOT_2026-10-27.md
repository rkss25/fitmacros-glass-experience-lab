# Native iOS Liquid Glass gesture pilot — research, architecture, and device gate

**Date:** 27 October 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab`.
**Pinned research and source baseline:** `b8c9cee55e8cce287a50dc4440418b82ceb846f8`, tree `5e59a6f7409e95fc09cafe06d567305bb08c5ce9`.
**Scope:** Standalone native iOS gesture *pilot only*. No approved live navigation/tab/button consumer is migrated by this increment. `fitmacros-prod`, web, PWA, desktop and Android UI are protected.

## Source-first findings and active interaction owners

| Pattern | Current actual source | Finding | Pilot/migration decision |
| --- | --- | --- | --- |
| Bottom 4-tab navigation | `src/ui/Shell.tsx` `NavBar` / `NavMotionProvider`; `SlidingSelectionFill` | Pointer-ignored visual indicator follows 285ms Animated.timing after button activation; no drag recognizer; 4 destinations are canonical. At rest flat, true native glass while moving where supported | Pilot 4 equal destinations with UI-thread scrub and a single commit on release. **Do not change production Shell yet** |
| Weekly/Monthly/Yearly metric tabs | `app/metric.tsx` `PeriodTab`, `SlidingSelectionFill` | Separate 3-tab owner, spring-based visual indicator; no drag recognizer | Pilot 3 equal tabs sharing one gesture selector owner; migrate only after real device acceptance |
| Other chips/filters/dropdowns | `src/ui/kit.tsx` `Chip`, `src/ui/FormDropdowns.tsx`, `app/library.tsx`, `app/food-log.tsx` | Discrete filters/options with independent semantics, not destinations or mutually exclusive period pages | **Do not automatically convert** to draggable tab selectors |
| Glass icon actions | `src/ui/GlassSurface.tsx` `GlassControl`, plus specialized `Shell.tsx` header grouping | Optional `holdLabel` expands a glass control, but it is not consistently supplied by callers; release needs a preview-vs-tap safeguard | Pilot three native action previews; never invoke an action on release after long hold. Keep actual buttons unchanged until trial |
| Flat actions | `src/ui/FlatIconAction.tsx`, `PeriodNavPill.tsx` | Standalone glyph grow-and-return and accessible labels already exist | No glassification, no changes in this pilot |
| Shared action delay | `src/ui/usePressPop.ts` | `remaining()` already returns zero for native glass; web/Android continue their established dwell, other delayed owners need separate audit | Do not blindly remove any additional delays in this increment |
| Glass optics | `expo-glass-effect` through `GlassSurface` and `SlidingSelectionFill` | `GlassView` is genuine iOS `UIVisualEffectView` on supported iOS, but does not implement tab drag or native tooltip automatically. `GlassContainer` can merge distinct glass views. Neutral light glass needs actual backdrop comparison. | Pilot `regular` versus `clear`, porcelain versus contrasting backgrounds, light and dark. **Do not alter matte card tokens to emphasize glass** |

## Verified platform architecture

- Expo SDK 57 **recommends `react-native-gesture-handler~2.32.0`**; Reanimated 4.5.1 and Worklets 0.10.1 are already installed and SDK-57 aligned.
- Native pilot uses `GestureHandlerRootView`, `GestureDetector`, `Gesture.Pan()`, Reanimated `useSharedValue` / UI-thread `useAnimatedStyle`, and `scheduleOnRN` **only for completed React state changes**. A finger-tracked indicator cannot be accurately represented by a delayed JS-only callback.
- The `GlassView` inside the animated indicator is only rendered **while interaction or settling is underway**; the resting selector uses existing `FlatSelectionFill`. Never fade a glass ancestor to opacity 0: Expo documents loss of native glass rendering in that case.
- A drag previews motion continuously; routes or page-data changes are **not dispatched repeatedly during movement**. Gesture release commits one destination. Taps remain available independently; a cancelled drag restores the selected position. The accepted 285ms live bottom glide has **not** been altered.
- Long-press controls show an expanding native-material action label without an immediate callback. Holding then releasing does **not** trigger the action. A normal tap triggers immediately. VoiceOver labels and `accessibilityState.selected` remain available.
- Reduced Motion minimizes animation, and Reduce Transparency uses flat fallback. System native glass may not be available on every supported OS or accessibility configuration. Both styles remain test candidates, **not approved final design**.

## Deliberate pilot isolation

**Only new iOS pilot consumers and access:**
- `src/ui/native/NativeGlassPilot.ios.tsx`: source of truth for both native pilot selectors and long-hold test.
- `src/ui/native/NativeGlassPilot.tsx`: non-iOS fallback with no native/gesture imports.
- `app/native-glass-pilot.tsx`: pilot-only route, returns null outside iOS.
- `app/pages.tsx`: one `Platform.OS==='ios'`-guarded link in the existing Pages screen.
- `app/_layout.tsx`: registers the new isolated route.
- `package.json`: direct SDK-compatible `react-native-gesture-handler` dependency.

**Not modified:** production `src/ui/Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts`, `FlatIconAction.tsx`, `app/metric.tsx`, `app/today.tsx`, shared cards, settings, domain code, Android/web designs, app theme or actual navigation behavior. Adding an isolated route has no authorized product-feature or data-side effects.

## Physical iPhone pilot procedure

After GitHub source is delivered, **no device result is pre-accepted**. Update the existing Mac Git checkout safely, install SDK-57-aligned modules, run the existing `npm run ios:prepare` (re-pods and preserves native project/signing), then signed iOS Release build/install via `docs/IOS_DEVICE_SETUP.md`. Do **not** use `prebuild --clean`.

To access: **More → Pages → Open Liquid Glass Interaction Pilot** (native iOS only). The pilot does not navigate actual bottom routes when you tap or scrub its controls.

1. In the app's Appearance page select **Light**. Open pilot. Compare `Regular` versus `Clear`, first on porcelain, then on a contrasting backdrop. Capture a screen recording of the glass shape, border, lighting, label legibility and transparency **during** motion. Watch for gray/white smearing, disappearing glass or stacked material.
2. Tap each of the 4 bottom items; the selected position should settle quickly while the route/content remains unchanged. Drag from Logs to Simulator and back, reverse halfway through, cancel by vertical movement, and drag across rapidly. There must be exactly one final selection per successful release, no ghosting, no frozen overlay, and a **flat idle state**.
3. Repeat these cases on the 3-item Weekly/Monthly/Yearly selector. It must use the same interaction mechanics and scaled geometry; avoid clipping on compact screens.
4. Tap each glass action, then hold for roughly half a second. The pill should reveal its action name, and releasing after a hold must **not** update the last-activated action. Immediately tap again to confirm no stale hold state.
5. Change app to **Dark**, test both glass styles and same gestures. Then turn on **Reduce Transparency** and **Reduce Motion** independently in iPhone settings; confirm readable, functional fallback behavior.
6. Reopen the production navigation, production metric detail tabs, and other screens to verify **unchanged behavior**. Test existing web/PWA/Android baselines separately; source isolation is not rendered parity evidence.

## Decision gate

**Do not deploy the pilot's behavior to actual Shell or metric tabs until:**
- real iOS gesture tracking and native `GlassView` optical behavior is observed, and
- the user approves a particular glass style, drag/release feel and long-hold label geometry.

If the custom glass cannot reproduce Apple's native tab-bar quality, consider changing the **presentation-layer technology for that single control**, not rewriting fitmacros, not faking Liquid Glass, and not changing other platforms by default. Apple's true UITabBarController behavior is not automatically provided by `expo-glass-effect`.

**Evidence ledger at delivery:** source static guard = limited; TypeScript/lint/web export = report from actual build only; native pod/build = NOT TESTED; real device gestures/material/voiceover = NOT TESTED; user acceptance = PENDING.

## Primary research (official)

- Apple UIKit Liquid Glass tab-bar design: https://developer.apple.com/videos/play/wwdc2025/284/
- Apple new Liquid Glass design language: https://developer.apple.com/videos/play/wwdc2025/356/
- Apple tab bar guidelines: https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Expo SDK 57 actual native material: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- Expo SDK 57 Gesture Handler pairing: https://docs.expo.dev/versions/v57.0.0/sdk/gesture-handler/
- Gesture Handler installation and root view: https://docs.swmansion.com/react-native-gesture-handler/docs/2.x/fundamentals/installation/
- Native-thread gestures and composition: https://docs.swmansion.com/react-native-gesture-handler/docs/2.x/gestures/pan-gesture/
- Reanimated v4 `scheduleOnRN`: https://docs.swmansion.com/react-native-worklets/docs/threading/scheduleOnRN/

## Corrected pilot source preflight

The first source candidate passed `tsc --noEmit` but failed ESLint `react-hooks/immutability`: shared values used as React effect dependencies were also modified inside a native gesture worklet. The corrective pilot owns its initial position at the actual `onLayout` measurement and then updates those shared values only from explicit taps/gestures, avoiding ordinary React-effect mutation. This changes no live components. Re-test TypeScript/lint/Expo export on the new commit; do not count the failed build as a pass.

## Reanimated 4.5.1 / React Compiler compatibility correction

A second lint check identified `react-hooks/immutability` errors when modifying shared value `.value` after passing the shared value to React hooks. This is specifically addressed in [Reanimated v4 shared-value documentation](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/shared-values/): **`.get()` and `.set()` are the React Compiler-compatible APIs**. The pilot now uses those for UI-thread drag/settle updates and the action-preview animation; no lint rule is disabled. This is an implementation-source correction only, **not native runtime evidence**.

## Manual memoization compatibility

A later strict React Compiler lint gate flagged manual `useCallback` memoization around the pilot's mutable shared-value objects, even after switching to `get/set`. The callback has no identity-sensitive consumer and is now an ordinary function in component scope; native UI-thread gesture callbacks still use `scheduleOnRN` only for committed state changes. No lint rule was disabled and no production selector owner changed.

## Superseding user authorization — live iOS integration

After pilot delivery, the user explicitly requested implementing the complete native iOS improvements now, to enable a broad device QA later. The live iOS navigation and metric selectors were therefore migrated behind `Platform.OS==='ios'` to `src/ui/NativeScrubTabs.ios.tsx`; the isolated pilot stays available as a comparison tool. This *authorization to implement* overrides only the pilot's earlier requirement to wait before live migration. It does NOT establish successful native runtime, Apple-like optics or user visual approval. The original web/PWA/Android selectors and timing remain preserved in their non-iOS branches.

For implementation details, known caveats and the evening test gate, refer to [IOS_LIQUID_GLASS_LIVE_INTEGRATION_2026-10-27.md](IOS_LIQUID_GLASS_LIVE_INTEGRATION_2026-10-27.md).
