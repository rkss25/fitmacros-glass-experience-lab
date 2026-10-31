# Native iOS Liquid Glass — Expo-native capability and retirement ledger
Date: 2026-10-31
Repository: `rkss25/fitmacros-glass-experience-lab`
Verified starting main: `abc7df9d505e8abd79a5d6258d8808b4e3bdacc4`

## User-defined end state

- **Native iOS first:** Use real Apple Liquid Glass and *complete Apple-native controls* through supported Expo/React Native APIs wherever available. Prefer system-owned shape, material, gesture, selection, animation and settling. No authored SwiftUI application or wholesale framework migration.
- **Cross-platform recreation second:** Desktop/mobile web, installed PWA and Android reproduce the approved native iOS appearance and interaction intent. Separate platform implementations are intentional, **not** duplicate code merely because their materials or motion differ internally.
- **Do not treat optical material as complete control ownership:** `expo-glass-effect/GlassView` produces genuine native Apple UIVisualEffectView material; a React Native Pressable, Animated value or PanResponder around it is still a *hybrid control*.
- **No silent UX drift:** Do not alter approved bottom tab count/order/icons/animation, prominent Plus one-row position, title shrinking + subtitle reveal, 44-point compact action slots, modal geometry, camera/voice behavior, or other-platform presentation. A fully native replacement that cannot reproduce a protected feature requires explicit product approval, not a disguised workaround.
- **No unrelated domain edits:** Existing logging, nutrition, charts, persistence, feature placeholders and exports remain unchanged.

## Current source classification

| Active surface | Current owner | System-native level | Full-native upgrade or blocker |
| --- | --- | --- | --- |
| Four main iOS tabs | `app/(main)/_layout.ios.tsx` / Expo Router `NativeTabs` | COMPLETE native UIKit bar and selection | **KEEP.** Four selectable destinations plus a separate prominent action trigger; no overlay, bottom accessory, handmade moving lens, or gesture spring |
| Prominent Log Food Plus | Same `NativeTabs` layout | NATIVE UIKit material/optics; HYBRID action | `prominent disabled` plus prevented `tabPress` opens modal; green `plus-accent.png` is icon artwork, not native background tint. A disabled tab is not documented as a semantic action button; iOS 27 physical taps/hold, disabled accessibility and reliable event delivery must be validated. No safe one-row fully native Expo action replacement verified |
| Metric Weekly/Monthly/Yearly | `NativePeriodTabs.ios.tsx`, `@expo/ui/community/segmented-control` | COMPLETE native system segmented Picker | **KEEP**; check real iPhone glass styling, VoiceOver and period switching |
| Header Share/Notifications/Settings | `Shell.PersistentHeaderActions`: native `GlassView` + RN `Pressable` | HYBRID | Expo Router `Stack.Toolbar` provides real native Liquid Glass buttons on iOS 26+, but the existing persistent three-action, 158×44 capsule and independent title scrolling geometry are not yet proven equivalent. A toolbar migration is BLOCKED on matched iPhone geometry and action lifecycle evidence |
| Compact X/Back/Check and camera/voice actions | `GlassControl` + `GlassSurface` | HYBRID | Expo UI `@expo/ui/swift-ui` glass/glassProminent Button is a native control accessible through React; `Host` can remeasure RN children. Prior modal Check/X layout regression makes direct replacement BLOCKED pending identical 44×44 geometry, glyph placement, long hold, disabled state and VoiceOver proof |
| Selected diary date | `DayCarousel` + native `GlassSurface` | HYBRID | Native optical material; RN controls day/week swipe and indicator spring. No complete Expo-native weekly calendar preserving exact custom product behavior identified; treat custom *date behavior* as legitimate until a native equivalent is verified |
| Floating menu / popover | `FloatingModal` + native `GlassSurface` | HYBRID | Expo UI `Popover` and menus exist, but precise anchored/centered variants, near-bottom flipping, nested Copy/Move inside a sheet, dismissal and focus must be device-proven. No wholesale migration without feature and geometry parity |
| FixedModal | `ModalPresentation.FixedModal` | CUSTOM RN 90% sheet with glass header controls | Expo UI BottomSheet and Expo Router formSheet are native presentation candidates. Existing 90% usable height, custom title/Confirm row, scrolling concealment, dirty-confirmation and nested modal lifecycle must be proven first. Sheet BODY is approved opaque, not meant to be all-glass |
| Scroll-gated header concealment | `HeaderChrome.EdgeBlur` | HYBRID native material + SVG fade veil | Expo Router native headers can own Liquid Glass, but current title shrinking, reserved subtitle region and custom scroll blur tail are not yet proven replaceable by a native toolbar. The concealment gradient is not a fake glass rim; evaluate separately from glass material |
| Ordinary widgets, food rows, fields and content cards | shared matte primitives | NOT a glass role by design | Do not force native glass into non-glass content; semantic feedback stays shared across platforms |

## Supported Expo API references checked 2026-10-31

- Native system tabs and `prominent` (iOS 27+), disabled behavior and `tabPress`: https://docs.expo.dev/router/advanced/native-tabs/
- SDK58 native tabs component props: https://docs.expo.dev/versions/v58.0.0/sdk/router/native-tabs/
- Genuine native `GlassView` / `GlassContainer`: https://docs.expo.dev/versions/v58.0.0/sdk/glass-effect/
- Native toolbar buttons on iOS 26+: https://docs.expo.dev/router/advanced/stack-toolbar/
- Expo UI native glass and glassProminent Button: https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/button/
- Expo UI Popover: https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/popover/
- Expo UI BottomSheet: https://docs.expo.dev/versions/latest/sdk/ui/universal/bottomsheet/
- Expo Router SDK58 native transparent Liquid Glass headers: https://docs.expo.dev/router/migrate/sdk-57-to-58/

**Capability availability is not a claim of exact fitmacros visual/gesture equivalence.**

## Corrective batch 1 — removal and test alignment

- Retire `src/ui/NativeScrubTabs.ios.tsx` and `src/ui/NativeScrubTabs.tsx`: the old hand-animated selector is unreachable in the active iOS `NativeTabs` layout; no production screen calls the component. Remove its dormant import, JSX and native-only `Shell.NavBar` conditional. `Shell.PersistentBottomNav` remains explicitly invisible on iOS. Preserve the web/PWA/Android capsule, native system tabs, native period selection, existing Plus presentation, header, sheets and every application action.
- Update stale source contracts for the correct **five** UIKit triggers (four destinations + one disabled prominent action), Expo SDK 58, speech recognition 58.0.1 and the current native glass no-synthetic-scale branch. Guard against reintroducing the retired native scrub path and protect web/Android fallback.
- Document native capability blockers rather than speculatively swapping header controls or modal geometry in an untested build. This is a **non-visual cleanup** batch, **not** a completed all-native migration.

## Remaining migration work (separate evidence gates)

1. **Button system control ownership:** Evaluate Expo UI glass Button on an isolated, unchanged-size native X/Back/Check sample while preserving RN parent slots, labels and hold semantics. Compare screenshots and tap lifecycle on a physical iPhone; never repeat the prior modal reflow mistake.
2. **Header/toolbar ownership:** Evaluate native `Stack.Toolbar` with persistent three-action grouping, safe-area alignment, title shrinking, subtitle reveal and real scroll response. If semantics or optics cannot match, record blocker without shipping a changed header.
3. **Popover and sheet ownership:** Evaluate full native presentation with anchoring, one sheet at a time, dismissal callbacks, keyboard, Copy/Move nested menu and 90% usable geometry. Do not remove any behavior to claim a native migration.
4. **Prominent Plus:** Confirm that disabled tab `tabPress` reliably activates Log Food once, remains non-navigating and VoiceOver-exposed as an action. Do not replace the one-row system Plus with BottomAccessory or custom overlay. Record Expo API blocker if complete action semantics are unavailable.
5. **Retire additional old code only with actual call graph:** `LiquidPlusAction.ios.tsx` and `NativeLiquidButton.ios.tsx` remain historical native components but are not mounted by the active iOS bottom bar. Verify all shared imports/contracts before their deletion. `SlidingSelectionFill` stays used by web/Android; do not remove its cross-platform responsibility.

## Validation and handoff truth

- **GitHub source verification** can establish active imports, static ownership, and the exact candidate diff. It **cannot** certify Xcode compilation, touch, native optics, tappability, accessibility or build status.
- The current `package.json` declares SDK 58 (Expo ~58.0.21; React Native 0.88.1), while committed `ios/Podfile.lock` has SDK 57 pods (including ExpoGlassEffect 57.0.4 / React-Core 0.86.3). Run a proper native CocoaPods regeneration during user Mac/Xcode preparation. Do not hand-edit the generated lockfile or call native compilation PASS.
- Required native tests: iOS 27 Xcode build and signed install, 30 tab taps, Plus tap/hold/VoiceOver, segmented period switching, compact X/Check geometry, dark/light, Reduce Motion/Transparency, scroll header title/veil, modal open/dismiss/reopen, camera/voice, accessibility and long navigation soak; capture normal-speed video and first crash/warning.
- Required non-iOS tests: desktop and mobile web, installed PWA, Android; all four routes, navigation/Plus, modal flows, typography/spacing, content semantics, and no new console/accessibility noise.
- **Unexecuted npm, native, simulator, browser and on-device gates stay NOT TESTED.** The user must review native visual evidence; no source-level cleanup is a claim of final all-native acceptance.
