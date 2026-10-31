# Exact native Liquid Glass recovery — 31 October 2026 (historical before SDK58 prominent Plus)

**SUPERSEDED for Plus placement by `docs/SDK58_PROMINENT_LOG_FOOD_ACTION_2026-10-31.md`:** The earlier `BottomAccessory` Plus caused the screenshot-confirmed extra bar and has now been removed in the SDK58 implementation. UIKit system selection remains. Do not use the old accessory recommendation below as current source authority.

## User-locked requirements and regression finding

The user approved the **actual UIKit NativeTabs glass behavior**: its native optical refraction, movement, transition and settling. The user also approved the earlier native period control transition and asked to use the native bouncy glass-button interaction from exploratory pages. The subsequent custom selector implementation (8c042823) replaced BOTH native controls with Reanimated-translated GlassView and falsely treated native material as equivalent to native interaction. **This attempt is rejected; never lock it in as approved.**

The correction starts from the real live main checkpoint 8c042823; the last preserved native optical owner on 5ff8925d is reference source only.

## Native architecture

- iOS main route layout: actual Expo Router SDK57 `NativeTabs` with four existing destinations in their prior order, native system selection and full UIKit material ownership. No React Native pan/slider animation controls the bar. Original NotebookPen, BarChart3, BookOpen and FileSliders icon outlines are supplied via four separate native monochrome template PNGs, which the system colors; labels/destinations remain the same. No fifth fake tab.
- Independent Log Food Plus stays in `NativeTabs.BottomAccessory` and opens the established modal. UIKit determines accessory inline-versus-above placement. A custom adjacent 65/62pt capsule is **not claimed restored**, because it conflicts with retaining the system bar's exact glass transition. This limitation is deliberate and must be disclosed.
- iOS Weekly/Monthly/Yearly: native `@expo/ui/community/segmented-control` at 44pt, with the pre-existing controlled period and chart/date semantics and no custom JS animation. The native segmented control is not guaranteed identical material to UIKit tab bar and should be checked on iPhone.
- Supported native Plus ONLY: dedicated `NativeLiquidButton.ios.tsx` uses Expo UI SwiftUI `Button`, `buttonStyle('glassProminent')`, and system circular button shape/control size for true native tactile press/spring/deformation, not manually transformed React Native `GlassView`. Button children are existing React Native glyphs hosted via `RNHostView`. Long-hold arbitration remains a device QA gate for Plus. FixedModal Check and all shared `GlassControl` compact accent buttons keep their original React Native Pressable 44pt geometry and actual interactive `GlassView`, without an embedded SwiftUI `Host` or native synthetic scaling. Unsupported/Reduce Transparency fallback keeps earlier functional RN button path.
- Supported native shared header: interactive Apple `GlassView`, but no animated outside scale/shine layer. Hold-preview callbacks and navigation/share behaviors remain. Native other glass icon controls retain their established hold previews; their supported material is not parent-scaled.
- `NativeGlassTabs.ios.tsx` and `NativeGlassTabs.tsx` from rejected correction are retired (no mounted consumers); prevent reintroduction. Historical `NativeScrubTabs` may remain unmounted only as legacy/regression reference.
- No changes to web/mobile-web/PWA/Android owner, nutrition domain, simulator logic, chart calculations, camera/voice, Firebase, production repository or dependency versions.

## Evidence / gates

Source gate: exact four routes and images, real NativeTabs+BottomAccessory, Expo native segmented period, native SwiftUI button styles, no mounted custom moving glass or native synthetic scaling; positive and negative assertions, parity hardening and candidate diff. Browser/build gate: independently verify actual TypeScript, zero-warning ESLint and Expo web export on final Git-linked Vercel SHA. **Full app test suite, native Xcode build, actual optical/gesture/Plus hold/period movement, crash-free iOS runtime, VoiceOver, color scheme, Reduce Motion/Transparency, 20-minute soak and user aesthetic acceptance are NOT TESTED without execution and device evidence.** A successful Vercel web build cannot certify native SwiftUI/Pod compilation or optical quality.

## User device acceptance checklist

Native bottom: tap/hold/scrub the four destinations and compare with the previously approved recording for authentic UIKit glass, settling and glyphs. Note Plus placement (above or inline) separately from optical behavior; tap versus hold must never submit unexpectedly. Period: repeat Weekly/Monthly/Yearly transitions and chart value/date updates. Actions: tap native Check/Plus, confirm Check stays centered with X within the 72pt iOS header while both retain genuine glass feedback; open/close fixed modals, share, camera, voice and return from secondary screens. Finally repeat background/resume, long presses, reduced-motion/transparency, dark mode, and crash reproduction. Record Xcode exception/backtrace for any crash; never guess its root cause.

## Architecture tradeoff still open

The user wants both exact UIKit glass motion and original adjacent bottom capsule geometry. Public Expo Router NativeTabs cannot guarantee its system tab bar shape or BottomAccessory position. A custom visual replacement cannot satisfy exact native motion. Do not claim the geometric requirement is solved; only a validated platform-native approach (or revised iOS placement acceptance) can close it without violating optical fidelity. Preserve native effects while this stays open.

## Build corrective evidence
The initial exact-native recovery web deployment failed two `react-hooks/refs` / `react-hooks/purity` lint checks because `onLongPressGesture` directly received an inline closure capturing `useRef` and `Date.now` inside render. The focused follow-up declares a `useCallback` handler outside the JSX modifier construction and passes the handler identity to `onLongPressGesture`; adds regression assertion. The initial deployment is ERROR. The corrected commit's TypeScript/lint/web build must independently prove READY before it is marked successful. No changes to UIKit tab optics or native period owners were made by this lint corrective.

## Second mandatory source lint correction
The follow-up `useCallback` still failed `react-hooks/refs` because a modifier constructed during render received a callback that closed over a React ref. The final native button drops JS timestamps, refs and deferred activation logic entirely: SwiftUI Button and an independent `onLongPressGesture(nativeHoldOnly, 0.32)` handle native gesture arbitration. No manual bounce or spring was introduced. Native hold-versus-tap behavior is an **explicit iPhone verification gate**; the source and web lint cannot prove its exact UIKit interaction. Check final Vercel exact SHA independently.
