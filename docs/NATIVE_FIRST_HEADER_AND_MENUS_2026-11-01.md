# Native-first Liquid Glass — Header, Buttons and Menus (1 November 2026)

**Current implementation authority** for iOS header glass and destination dropdown only. Previous React Native width springs, icon-staging instructions and custom Popover rows are superseded. Status: **SOURCE IMPLEMENTED / NATIVE DEVICE QA PENDING**.

## Product invariants
- Major screens remain Logs / Insights / + / Outlook / Library; selected navigation stays system blue, center + neutral. Layout, scrolling header, metric/chart presentation, domain state and action callbacks remain unchanged.
- Outlook subtitle (on scroll): **Scenarios & Projections**, using the canonical ScreenHeader subtitle animation; not an independently animated label.
- Header actions: Logs Share/Bell/Settings/Ellipsis; Insights Pen; Outlook Settings-2; Library Square-Pen. The trailing edge remains anchored, and the 44pt native button slots are unchanged.
- UI must not replace exact approved Lucide glyph designs with unrelated SF Symbols. Keep source Lucide glyphs in hosted native button labels, not in a React Native Pressable attached to glass.
- All menu choices retain existing callbacks and destructive semantics. Copy destination may select multiple meals; Move selects one; day selections, save gates and backend are unchanged.

## Canonical iOS ownership
1. `src/ui/NativeAdaptiveHeader.ios.tsx`: ONE persistent 209×44 host aligned to the right in `PersistentHeaderActions`. Inside it, native `Namespace`, `GlassEffectContainer` (12pt merging distance), `HStack` (7pt gap), `Button` and `Menu` with `buttonStyle('glass')` and `glassEffectId` own the system Liquid Glass surface, interaction/bounce and transitions from one to four controls. A single control is a native circular glass button. The SwiftUI container animates with its own native spring; there is **no RN Animated width, JS icon staging, synthetic touch/press spring, or native parent scaling**. The host remains fixed-width but only the rendered native controls should be visible. The last control keeps a shared glass ID across routes. Actual merging/geometry/press on physical iPhone is still unverified.
2. `src/ui/Shell.tsx`: retains React Native spring/staged icons ONLY for web, PWA, Android and iOS accessibility fallback when native Liquid Glass is unavailable/reduced. On ordinary iOS, it mounts the native header owner. All existing route registration and action handlers are reused.
3. `src/ui/NativeDestinationMealPicker.ios.tsx`: a native SwiftUI `Menu`, with native `Toggle` items and `menuActionDismissBehavior('disabled')` for Copy multi-select, and native `Button` items for Move single-select. No `Popover`, `RNHostView`, second RN modal, manual checkmark overlay, JS action-timer or separate animation. Existing `MealDestinationSheet` still owns selection and confirmation.
4. `src/ui/NativeActionMenu.tsx`: Expo `MenuView` remains the justified native ContextMenu owner for held food entries and simple meal actions. Header menus use direct SwiftUI `Menu` only because they must live INSIDE one native glass grouping; all system action feedback/dismissal is system-owned. Never add independent JS pressed surfaces on menu rows.
5. `NativeAdaptiveHeader.tsx` and `NativeDestinationMealPicker.tsx` are platform-neutral shims only; no visible parallel native implementations. Web/PWA/Android screens retain existing established fallback functionality and tokens.

## Safety and QA
- Source review: verify native group and Menu exist; verify no RN width/interactivity on active iOS native branch, no custom iOS Popover or RN rows, and Outlook subtitle.
- Execute typecheck, zero-warning lint, source tests/parity, browser QA/web export when available; list each as PASS/FAIL/NOT TESTED independently.
- Physical iOS device required to judge whether 1→4→1 glass actually merges/morphs naturally; single button deforms as the **glass** rather than its icon; native Menu opens/presses/dismisses with expected system feel; correct 44pt hit targets and right alignment; no icon lag, geometry jump, touch-through or lost actions; Copy can toggle multiple without dismissal; Move dismisses after one choice; VoiceOver, Reduce Transparency, light/dark, narrow/wide.
- **Do not assert successful Liquid Glass morph or single-button press on device from source compilation or Vercel READY**. If the Expo grouping doesn't render as desired, report the exact failure and consider only a bounded native bridge after verifying available Expo APIs, not more RN animation timing.
- This package does not modify native bottom navigation, login, nutrition calculations, data persistence, scenario models, or deployment configuration.
