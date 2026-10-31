**31 October 2026 CURRENT USER-LOCKED NATIVE OPTICS RECOVERY: The previous custom Slot + NativeGlassTabs change is rejected because it removed the approved UIKit NativeTabs tab-bar glass animation and SwiftUI segmented period movement. Restore those exact native owners, using template PNGs of the four original Lucide icons, plus actual SwiftUI glass/glassProminent buttons for eligible iOS actions instead of artificial scale animation. The system BottomAccessory may sit above the bar; side-by-side geometry cannot be guaranteed without losing system optics. iPhone runtime/visual acceptance remains NOT TESTED. See docs/NATIVE_GLASS_EXACT_NATIVE_RECOVERY_2026-10-31.md.**

**SUPERSEDED BY USER CORRECTIVE APPROVAL — 31 October:** The NativeTabs/BottomAccessory and SwiftUI segmented-control implementation described below was rejected after device feedback and replaced in source by `Slot` + approved Shell capsule + genuine Apple GlassView selection. This file is historical implementation evidence only. Current owner and gates: `docs/NATIVE_GLASS_CORRECTIVE_BATCH2_3_2026-10-31.md`.

# Native iOS navigation and glass action integration — 31 October 2026

**Starting checkpoint:** `ed7067fce9e63a194b45936aba997b4867007c77`.  
**Status:** SOURCE DELIVERED, ACTUAL iOS BUILD/DEVICE/UI **NOT TESTED**. No user visual acceptance is implied by static checks or a Vercel build.

## User-authorized scope
Directly migrate the actual main iOS bottom bar and metric period selector to system-native controls, preserve Apple-owned selection/settling instead of manual optical scaling, modestly grow interactive glass buttons without losing native bounce, and remove unnecessary pilot pages. Protect four functional main routes, separate log-food Plus, camera/modal lifecycle, data/math, web/mobile web/PWA and Android. Do not touch `fitmacros-prod`.

## Native implementation
- Four actual screen files move into `app/(main)/` with their same public URLs (`/today`, `/insights`, `/library`, `/simulator`) and unchanged application content. Their imports gain one relative level. Root `app/_layout.tsx` continues to own the Stack for secondary screens, dismissals and providers.
- `app/(main)/_layout.ios.tsx` renders `NativeTabs` from `expo-router/unstable-native-tabs` (Expo SDK 57) with four Apple SF Symbol triggers, accent-selected icon/label, `minimizeBehavior="never"`. UIKit owns tab geometry, glass, swipe/press behavior and animation; **no custom selector material, Pan, spring or refraction layer** lives in this native layout. This is the actual user-visible navigation, not a pilot.
- `NativeTabs.BottomAccessory` contains the same `LiquidPlusAction`, calling `useLogging().open()` as before, with tap-versus-hold suppression. The system accessory may render **above** the tab bar in regular placement or inline if iOS chooses compact placement. **This differs from the previously approved adjacent 62pt Plus geometry and is a platform constraint.** Never silently claim it is identical to the old custom assembly. Plus must not masquerade as an extra destination or Search tab.
- `app/(main)/_layout.tsx` renders `Slot` for web/PWA/Android, where existing Shell navigation and independent Plus still operate. `Shell.PersistentBottomNav` skips rendering entirely on iOS to prevent duplicate bars. The older `NativeScrubTabs.ios.tsx` is no longer a mounted production selector, though legacy code is retained temporarily to protect other historical references.
- `app/metric.tsx` now uses `src/ui/NativePeriodTabs.ios.tsx` with `@expo/ui/community/segmented-control` (Expo UI SDK 57) on iOS. All period calculations, dates, selection semantics and web/Android/PWA fallback are unchanged. The control is genuinely SwiftUI-native, but Expo's SwiftUI Picker segmented style has a known report of **missing the new Liquid Glass treatment on iOS 26**. If an iPhone still displays old segmented material, do not add manual refraction; investigate current native Expo/SwiftUI versions or a native UIKit adapter separately.
- `GlassControl` retains native interactive `GlassView` and applies restrained 1.03× outside growth when pressed; `LiquidPlusAction.ios.tsx` grows 1.04×. Its existing native glass internal touch physics and long-hold semantics remain, with Reduce Motion honored through `usePressPop`. This is a small explicit animated scale, **not** a fabricated glass optical effect.

## Removed dead pages
- `app/native-glass-pilot.tsx` and `app/native-tabs-pilot/*`
- `src/ui/native/NativeGlassPilot.ios.tsx`, `src/ui/native/NativeGlassPilot.tsx` and `src/ui/native/NativeSystemTabsPilotScreen.tsx`
- Their links in `app/pages.tsx`, retired pilot-specific test suites and the obsolete proof-only document.

The real `Pages` menu, navigation destinations, metric detail and secondary screens remain. No demo records or domain calculations are intentionally deleted.

## Native build and manual acceptance
A fresh dependency install and native rebuild are required because `@expo/ui` is new. Use the project's existing iOS preparation/build workflow; verify Xcode 26+ / iOS 26+ capabilities for Apple glass. These commands were **NOT RUN** through Workflow A.

On device verify:
1. Four main tabs show actual content and navigate correctly from onboarding/Pages and back; selected tint only, no duplicate custom bar.
2. Quick tap and long hold show Apple-native horizontal capsule motion. Scrub, release and repeated taps should not select twice.
3. Plus remains a distinct clickable action in the Apple-accessory position; tap opens logging, hold-and-release never logs. Test Log Food photo/barcode/voice/manual, modal dismissal, and when logger is open.
4. Metric detail Weekly/Monthly/Yearly changes chart calculations/labels without a custom fake glass overlay. Record whether native segmented optical material matches the tabs; known Expo limitation may prevent matching.
5. Standard floating controls and Plus exhibit modest growth with soft native bounce; long-hold X/Back/header previews, action dispatch and accessibility still work.
6. iOS light/dark, Reduce Motion, Reduce Transparency, VoiceOver, larger text and iPad placement; web/mobile web/PWA/Android original nav, Plus and period selectors.
7. Scroll behind tab bar under transparent content; test native safe-area and footer overlap, especially native accessory's regular placement above the bar.

## Official references and risk
- https://docs.expo.dev/router/advanced/native-tabs/ (SDK 57 import path; native accessory and layout constraints)
- https://docs.expo.dev/versions/v57.0.0/sdk/ui/drop-in-replacements/segmentedcontrol/ (SwiftUI segmented selection)
- https://github.com/expo/expo/issues/44739 (native segmented Picker Liquid Glass rendering limitation)
- https://docs.expo.dev/versions/v57.0.0/sdk/ui/swift-ui/button/ (native button style alternative if needed)
- https://youtu.be/L5f8Gy91Gv4 (user's motion reference)

**Release gates:** Workflow A single guarded GitHub `main` fast-forward, source-level negative tests, Vercel linkage and native execution are independently reported. There are no GitHub Actions workflows and `fitmacros-prod` remains untouched.

## Build-lint recovery after native migration

Four consecutive Vercel deployments after `96dd727f` reported `ERROR`, all during `eslint app src --max-warnings 0` after passing typecheck: `aad8515e` (React effect dependency warning), `d6415d25` (React effect synchronous `setState`, ref-read-in-render errors), `ed7067fc` (same errors plus an apostrophe in the later-deleted pilot), and `8530d17c` (same errors plus two new period-control warnings). Source-corrective hotfix: remove the synchronous preview `setState` effect and derive the preview instead, convert legacy gesture route synchronization ref to a UI-thread shared value, alias the official `@expo/ui/community/segmented-control` default import to avoid `import/no-named-as-default`, remove unused fallback React import. Do not suppress ESLint. A dedicated regression test checks the fixes. Current native-tabs route architecture is unchanged. **Vercel READY remains a separate acceptance gate**; subsequent web-export or dependency blockers, if any, must be reported and fixed based on the new build log.

## 31 October user corrective supersession — Batch 1 boundary
Device feedback after the migration **rejects** the changed bottom bar structure, SF icon substitutions, stacked Plus accessory and native period segmented-control presentation. The user **accepts and protects** the Apple-native refractive glass effect. The above implementation account is historical source evidence, **not** UI sign-off. Batch 1 fixes only press lifecycle and glass-action growth in their existing shared owners; no edits to `app/(main)/_layout.ios.tsx`, `src/ui/NativePeriodTabs.ios.tsx` or their route/optical implementation. Batch 2 navigation and Batch 3 period controls await specific approval. Native crash diagnosis is open pending physical iPhone/Xcode logs. See `docs/NATIVE_GLASS_CORRECTIVE_BATCH1_2026-10-31.md`.
