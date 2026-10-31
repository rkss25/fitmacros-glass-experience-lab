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

## Phases 2–5 consolidated source campaign — 31 October 2026

Current source checkpoint: this campaign starts from `e498eb5ec7a364d5f2b65b7e593ef9bf0cd737bd` and is NOT a claim that every requested surface has a complete native Expo replacement. **Native iOS is the design authority; non-iOS platform-specific recreations are protected, not duplication.** The accepted date carousel is deliberately an exception: React Native may continue to control the seven-day navigation, week swipe and indicator spring; only its selected-day `GlassSurface variant="solidAccent"` must be genuine Apple-tinted glass.

| Phase / exact owner | Source implementation and outcome | Blocker / required evidence |
| --- | --- | --- |
| Phase 2 — standalone camera glass buttons | `SystemGlassAction` now routes to existing `NativeLiquidButton.ios` (`@expo/ui/swift-ui` Button, `buttonStyle('glass')` or `glassProminent`, native `tint(colors.accent)`, system press/settling) for photo gallery, flash, capture/retake, and flip on supported iOS. Web/PWA/Android and unsupported native glass retain original `GlassControl` geometry, labels and callbacks. Photo capture still uses its existing race/permission/session guards. | Native Host intrinsic size, press/long-hold suppression, VoiceOver, real capture and barcode flows require Xcode 27/iPhone proof. No UI visual acceptance from source checks |
| Phase 2 — FixedModal X/Check & other shared compact controls | **BLOCKED from migration, preserved as genuine native interactive tinted `GlassView` material in 44×44 RN controls.** The user's accepted row geometry, combined modal header, long-hold previews and dirty-dismissal callbacks are non-negotiable. | The prior `Host`/native Button substitution displaced Check relative to X. Prove a full native control can occupy the *same* 44pt slot with original glyph, hold semantics, disabled state, and VoiceOver before editing the shared owner |
| Phase 2 — Plus | **BLOCKED from native *background tint*, retained current UIKit `prominent disabled` trigger and approved green artwork.** SDK58 `NativeTabs`'s `tintColor` / `iconColor` color icons, **not** the prominent native glass surface. Native `glassProminent` Button is separately tintable but cannot be inserted into the existing system tab row through a documented Expo API. | Remove baked image only when a supported one-row native action + material tint replacement exists. Check disabled trigger action semantics and VoiceOver on physical iPhone; never use an overlay/BottomAccessory to imply completion |
| Phase 2 — date selection | **ACCEPTED unchanged intentional hybrid.** `DayCarousel` keeps React Native navigation/motion; the indicator already uses `GlassSurface variant="solidAccent"` and real native glass tint on supported iOS. | No further native-calendar rewrite required; confirm indicator green and selection/date logic on device |
| Phase 3 — main header | **BLOCKED, existing single native `GlassView` capsule is preserved.** Expo Router `Stack.Toolbar` is a complete native control in a *visible native Stack header*, but the app intentionally sets `headerShown:false` and renders a persistent scrolling custom title and three-icon single capsule outside the Stack header. | Migrating requires proof of identical title shrinking/subtitle reveal, persistent pill geometry/three icons, route transitions and safe-area behavior. Do not turn the native header on or replace the capsule with three individual native glass buttons speculatively |
| Phase 4 — FloatingModal | **BLOCKED, current native-material floating popup retained.** Expo UI Popover/Menu own system presentation, but fitmacros also requires center, anchored, collision flip, embedded Copy/Move within FixedModal, nested dismissal and keyboard behavior. | Run real device comparison of both anchor and embedded paths; no second UIKit/SwiftUI modal stacked above existing FixedModal |
| Phase 4 — FixedModal | **BLOCKED, current 90% custom native iOS sheet retained, with matte content and genuine glass header buttons.** Expo UI BottomSheet and Expo Router formSheet provide complete native gestures but not established parity with all 90%-usable viewport, dirty confirmation, scrolling title, onDismiss/native camera sequencing and keyboard behaviors. | Verify a device-backed replacement end-to-end before changing production; do not drop functionality to claim full native controls |
| Phase 5 — independent QA | New `tests/app/nativeFullGlassCampaignContract.test.ts` guards native camera button ownership, native material + green tint, iOS tab geometry and Plus blocker, date selector, and unchanged fallback/modal/header owners. Capability ledger and engineering contracts record the exceptions. | Executable npm/typecheck/lint/app suite, Xcode native build, device interaction/video QA, real browser/PWA/Android and accessibility/console checks remain **NOT TESTED** until actually run |

**Important:** These are explicit implementation outcomes and capability blockers, not a claim that the entire full-native target has been achieved. The blockers cannot be eliminated safely with the currently verified APIs and source evidence. Complete native controls are preferable but not at the cost of an unapproved layout/feature regression. Native camera button action callbacks are still React callbacks by design; only the control optics, gesture and settling are native-owned.

### Shared native circular control owner — follow-on checkpoint

The next Expo-native migration consolidates the formerly camera-local `CameraGlassAction` into `src/ui/SystemGlassAction.tsx`. Its only platform fork is **supported iOS → native Expo UI `NativeLiquidButton`**, otherwise **existing React Native `GlassControl`**. The following *isolated circular buttons* opt into that same owner without changing their callback logic or 44/48/64-point React Native slots:

- `CameraCapture`: Gallery, Flash, Capture/Retake, Flip
- `FullscreenCamera`: Close camera (44pt; existing fullscreen lifecycle unchanged)
- `VoiceRecorderModal`: Close and Retry recording (44pt); wide green Continue remains native-tinted `GlassView` plus RN control and the listening Mic remains native-tinted passive material
- `LoggingModal`: Voice Log and Scan food/barcode launcher actions (44pt); its original FixedModal header stays separate and unchanged

**Known visual/behavior gap:** Native `Button` suppresses long-hold activation but does not reproduce the React Native expanding label preview that `GlassControl` supplied for some 44pt actions. Physical iPhone evaluation is required before declaring feature equivalence; do not mislabel it as tested. React/Expo owns the application actions while native `Button` owns only its visual/gesture lifecycle; no authored SwiftUI application and no native framework rewrite. These controls remain explicitly staged, not certified by static test checks.

**Protected non-migrations:** `FixedModal` X/Check, the single three-icon top capsule, one-row prominent Plus, iOS diary date navigation, `FloatingModal`/Copy/Move nested sheets, and the 90% custom sheet are not modified. The Plus still uses green image artwork because Expo does **not** expose an independently tinted prominent-glass tab background, and native `glassProminent` Button cannot be injected into that row through a supported API. Continue to require the iOS 27 physical build/VoiceOver/resize/hold/rotation/foreground and non-iOS platform parity gates before another invasive migration.

### Native More sheet source implementation (31 October)

The first safe, focused native modal migration targets the *non-editable* More menu. `src/ui/MoreSheet.ios.tsx` uses the supported Expo UI universal `BottomSheet` (native SwiftUI presentation internally), with `Host`, `snapPoints={[{fraction:0.90}]}`, `showDragIndicator={false}`, `containerColor={fixedModalFill}`, and a native Expo `SystemGlassAction` 44pt Close button. The sheet's matte content and navigation routes are now owned by one shared `MoreSheetContent.tsx`, with the existing `MoreSheet.tsx` FixedModal wrapper preserved on web/PWA/Android. Native onDismiss is passed through to the existing `NavMotionProvider.onMoreDismiss` so the More -> detail route transition *intends* to wait for native detachment.

**Not yet proven:** universal `BottomSheet` RN content sizing inside `Host`, physical 90% geometry, programmatic onDismiss callback timing and repeated More → detail/reopen lifecycle, native focus/VoiceOver, dark mode, rendered appearance. These require a real iOS 27/Xcode 27 build before a production sign-off. Any lifecycle failure must be fixed at the shared presentation owner before promoting this pattern to other modals.

Editing `FixedModal` and `FloatingModal` retain their existing implementation and remain specifically **BLOCKED on runtime parity**, due to dirty-discard interception, Copy/Move's embedded picker, camera/voice transition ordering and required 44pt header layout. Native `Stack.Toolbar` likewise cannot directly replace the hidden main header without changing shrinking-title and three-icon capsule semantics. The green-background prominent Plus is still unavailable as a standalone public Expo native-tint API; do not fake it.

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
