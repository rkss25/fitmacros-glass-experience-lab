# iOS Library first-section overlap + FixedModal scroll-edge recovery — 19 November 2026

**Base source of truth:** `0f8ae6ff0d9528873e2fdf7224fd9dded460fdee`.  
**Actual-device evidence:** the user's Library screenshot shows the Foods/Recipes/Meals card starting beneath the Library header/title/Create control. The user's Edit Goals screenshot shows the native FixedModal's content cut by hard top/bottom bands while scrolling. Both defects supersede prior source-only assertions that all native scroll edges were correct.

## Ownership and root causes

**Library:** `app/(main)/library.tsx` opted into `Shell.nativeScrollUnderHeader`, and `NativeGroupedList.ios.tsx` attempted to reserve header clearance with the SwiftUI `listSectionMargins({edges:'top',length:topContentInset})` modifier. That is a *section margin*, not a reliable scroll-content/header safe-area reservation, particularly with `Host.ignoreSafeArea='all'`. The first grouped card could visually overlap the persistent React Native header. The correction opts **Library main only** out of scroll-under-header; `Shell` once again places the List viewport below its header. The canonical SwiftUI List applies SDK 58's `scrollEdgeEffectStyle('soft','top')` (iOS 26+) so the content fades at its actual scroll edge rather than showing a hard separator. It keeps `listStyle('insetGrouped')`, `listSectionSpacing(sectionStackGap)` (Logs 14pt standard), actions, exact row insets, icons and data. Settings/Notifications and Library detail are not silently repositioned.

**FixedModal:** `NativeFixedModal` uses genuine SwiftUI `BottomSheet`, but its `nativeHeader` previously painted an always-solid `backgroundColor:fixedModalFill` above a React Native `ScrollView`. That created a defined rectangular edge. Unlike the retained legacy presenter, the native presenter had no shared `ModalHeaderBlur` scroll treatment. At the bottom, the embedded RN ScrollView clipped content abruptly with no soft optical edge.

The fix reuses the existing shared `HeaderChrome.EdgeBlur` native optical material and gradient. It now supports both top and bottom edges, with a `ModalFooterBlur` mirror of the existing `ModalHeaderBlur` (no new opaque footer, fixed overlay, or distinct glass owner). The **top** blur is scroll-gated by the current offset; the **bottom** blur is gated by how much content remains below the visible RN scroll viewport, so it disappears at the real end of the scroll. Both overlays are `pointerEvents='none'`, occupy no layout height, and use native `expo-glass-effect` on supported iOS. The sheet's header buttons remain touchable. The optical state resets on reopening; the bottom overlay is omitted when scrolling is explicitly disabled.

## Preserved invariants

- FixedModal `BottomSheet`, native detent, `sheetHeight`, `fixedModalTop`, 78pt iOS header, horizontal 17pt content inset, sheet/background color, internal `paddingTop=headerHeight+16`, bottom safe-area and spacing: **unchanged**.
- No independent floating-modal geometry, Go to Date wheel/month/year, Copy/Move actions, selected dates, goals editor values, nutrition logic, dirty-discard, navigation, native menu, tabs or other screen layout changes.
- **Critical:** Quick Search dock from `0f8ae6f` was confirmed working by the user. `LoggingModal`, `BottomTaskDockTransition`, `taskDockGeometry` and their keyboard behavior must not be touched by this corrective.
- No custom permanently-filled header/footer cards, extra border, negative margin, repeated safe-area padding, or new Liquid Glass substitute.

## Verification and open gates

Source assertions validate the exact header opt-out and soft List edge, fixed sheet's shared native top/bottom optical layers, absence of a painted native header bar, preserved geometry and 78pt action controls, scroll-gated appearance/disappearance, plus explicit Quick Search-preservation contract. Earlier tests that enforced the now-proven-broken Library header opt-in have been corrected.

Executable TypeScript/lint/test execution, SwiftUI/Xcode import/compilation, physical iPhone Edit Goals scroll rendering, native soft List edge, VoiceOver/touch, modal resize, and light/dark visual acceptance remain **NOT VERIFIED** in this GitHub-only environment.

### Required real-device checks

1. Open Library at rest: first grouped card begins **below** the Library title/Create control; no visual collision or duplicate top gap. Scroll down/up: retain a native soft edge, no hard horizontal bar; section spacing matches Logs.
2. Open Edit Goals FixedModal: exact prior sheet top position, full content width, header alignment and control sizes unchanged. Scroll through Fats and Sugar: rows feather under the fixed title and at the bottom; no hard rectangular cutoff, shadow strip or stuck opaque panel. Scroll to the true end: bottom fade clears.
3. Close/reopen the fixed sheet: no stale glass veil; while nested date wheel needs scrolling suspended, no competing footer. Check X, Check/Save, dirty discard and text inputs.
4. Open Quick Search with keyboard visible and hidden: existing working floating pill, 48pt controls, side padding and 16pt gap remain unchanged.

Source checks are not permission to mark iPhone acceptance passed.
