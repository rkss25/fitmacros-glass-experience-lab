# iOS Native System Tabs — Isolated Optical Pilot

**Status:** SOURCE IMPLEMENTED FOR EXPERIMENT, NATIVE RUNTIME / USER VISUAL ACCEPTANCE NOT TESTED.  
**Date:** 31 October 2026. **Starting GitHub main:** `d6415d25dc450acb145fa6b4ba4986408b7ae914`.

## Why this exists
The user provided Code with Beto's *Liquid Glass Bottom Tabs with React Native Expo* demonstration and explicitly directed native-first implementation. Repeated manual `NativeScrubTabs.ios.tsx` GlassView/spring attempts did **not** reproduce a rounded, horizontally elongated native selector on both quick taps and press-and-hold. We should stop claiming custom deformation approximates a system tab.

Expo SDK 57 already includes `expo-router/unstable-native-tabs` (supported by the installed `expo-router ~57.0.21`). The isolated `app/native-tabs-pilot` navigator uses that platform-native facility and native SF Symbols, without adding a dependency or a custom selection lens. `minimizeBehavior="never"` avoids unrelated system auto-minimization during this optics trial.

Official references: https://docs.expo.dev/versions/v57.0.0/sdk/router/native-tabs/ and https://docs.expo.dev/router/advanced/native-tabs/ . Video: https://youtu.be/L5f8Gy91Gv4 .

## How to inspect on iPhone
From **Pages** on iOS, open **Native System Tabs Pilot**. Inspect the real system selection across the four labelled destinations under light/dark mode:
- **Quick tap:** Does iOS form a horizontal, continuously rounded pill during movement and settle naturally?
- **Touch and hold:** Does the system glass remain a horizontally elongated pill, not an oversized bubble/circle?
- **Slide/scrub and release:** Does native selection travel and return predictably? Does selected glyph/label remain readable?
- **Accessibility:** Check Reduce Motion, Reduce Transparency, VoiceOver, larger text and repeat taps.

Record actual iOS/build/SDK version and visual outcome. Native system optics are OS-controlled; the source alone cannot prove a precise Foodnoms match or force a custom stretch.

## Architectural boundary and blockers
- **Production remains untouched:** Existing `NavMotionProvider`, `Shell.NavBar`, `NativeScrubTabs.ios.tsx`, period selectors, `LiquidPlusAction.ios.tsx`, four current route screens, modal behaviour, navigation state and all domain data remain unchanged.
- **Pilot is not a product migration:** Its four sample routes intentionally display read-only placeholder content. It does **not** yet incorporate the production Plus, does not share live data and does not replace current route owners.
- **Crucial native-layout limitation:** Expo Router `NativeTabs` owns system bar placement/size, unlike our old custom 65pt capsule + separate 62pt Plus with a 9pt gap. No supported `NativeTabs` prop gives arbitrary capsule width or an adjacent action button with the exact custom geometry. Do **not** repurpose `role="search"` as a fake Plus; it changes semantics and the separated search behavior differs across iOS versions, including iOS 27.
- **Next gate:** Use physical iPhone evidence to decide whether the OS native selector matches BOTH tap/hold pill criteria. Then evaluate a focused production navigation migration with the Plus preserved. Any system-versus-locked-placement tradeoff requires explicit user approval; do not silently shrink, replace or relocate Plus or change web/Android/PWA.
- **No accidental duplicate motion:** Do not put `SlidingSelectionFill`, `GlassView`, `Gesture.Pan` or JS springs around this native selection. The native tab controller owns it entirely.

## Source gates and evidence
Positive: exact four native triggers, SF icon + labels, native tint, no selector recreation, accessible iOS-only Pages entry, cross-platform fallback, isolated read-only screens. Negative: no production Shell edits, no app routing replacement, no special search tab, no new dependencies/CI, no Plus/gesture/data modifications.

Native iOS build/parser, device shape/animation, dark and accessibility evidence: **NOT TESTED** in Workflow A. Browser/web/PWA/Android regression: **NOT TESTED** for this pilot; existing production source is unchanged. Vercel is not a native animation acceptance gate.
