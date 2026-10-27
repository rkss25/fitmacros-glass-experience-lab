# Native iOS — Live Liquid Glass interaction integration and device gates

**Date:** 27 October 2026. **Pinned base:** `d406e1ae1f1469ec00933db976eb455a05c389b8`; tree `93db42fefdc4bdb7c68ab069e5411eb2b68973ee`.
**Repository/workflow:** `rkss25/fitmacros-glass-experience-lab`, Workflow A. One guarded GitHub candidate, no branches/PRs/Actions/sandbox/production updates.

## Authoritative request and scope

The user explicitly authorized implementing native iOS gesture, optic and interaction enhancements **before** they can test on-device, to obtain a comprehensive acceptance scope later. The earlier isolated pilot is now a comparative test artifact rather than a gate that prevents implementation. Do NOT call the new native UI user-approved or physically validated.

**Protected:** Existing web, mobile web, desktop web, installed PWA and Android navigation, screens, card fills, default interaction timings, gestures, appearance, layout, domain data, persisted records, nutrition math, payment, Firebase and fitmacros-prod must not be redesigned by this iOS change.

## Implemented canonical architecture

| Concern | Canonical source | Native iOS behavior | Protected non-iOS |
| --- | --- | --- | --- |
| Shared drag/tap selector | `src/ui/NativeScrubTabs.ios.tsx`; counterpart `NativeScrubTabs.tsx` | One Gesture Handler Pan and Reanimated shared position for 4 destinations and 3 periods. Drag movement follows finger, spring settles with damping; React state/routing changes only once on release | Counterpart has no gesture imports and renders nothing; existing screen markup branch remains present |
| Native gesture root | `app/_layout.tsx` | `GestureHandlerRootView` wraps native app only | Original `AppearanceProvider`/Routes path is unchanged |
| Bottom navigation | `src/ui/Shell.tsx` | One `NativeScrubTabs mode="bottom"` commits existing `router.replace` destination on release; center Plus and shell stay separate | Existing indicator, labels, routes, 285ms NavMotionProvider timeline and feedback remain in non-iOS branch |
| Metric periods | `app/metric.tsx` | Same native selector in 3-slot period track; resets view anchor and selected point on successful change | Original Week/Month/Year `Animated.spring` selector intact |
| True Liquid Glass optics | `NativeScrubTabs.ios.tsx`, `GlassSurface.tsx` | Native `regular` untinted glass only during motion/settle where supported; selected indicator flat at rest; honors Reduce Transparency and Reduce Motion | Existing matte selected state/material/rims untouched |
| Compact glass action previews | `GlassControl` (`GlassSurface.tsx`) | On long hold compact icon expands into label, 360ms threshold; release after hold consumes tap; full-width actions explicitly excluded | Existing optional holdLabel opt-in and 450ms long-press unchanged |
| Special header/Plus actions | `src/ui/Shell.tsx` | A lightweight genuine glass action-label pill on hold; release after hold never executes Share/Notifications/Settings/Log Food; normal tap remains immediate | Existing header pill, glow, custom material grouping and Plus motion preserved |
| Native action latency | `src/ui/usePressPop.ts` and `useMattePress.ts` | No synthetic `usePressPop` action delay. `useMattePress` maximum dispatch dwell 60ms (reduced-motion still immediate). | Preserve current 155/150ms default minima and accepted feedback |
| Pilot | `app/native-glass-pilot.tsx`, `src/ui/native/NativeGlassPilot.ios.tsx` | Remains a separate Regular/Clear and long-hold comparison screen | No impact |

## Research and implementation choices

- Expo GlassEffect SDK 57: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/ — only supported iOS versions use genuine `UIVisualEffectView`; `GlassView` alone does not recognize draggable navigation and transparent parent fades can suppress glass; `GlassContainer` may merge nearby glass shapes.
- Gesture Handler 2.x Pan: https://docs.swmansion.com/react-native-gesture-handler/docs/2.x/gestures/pan-gesture/ — activate on horizontal movement, reject strong vertical movement; finalize cancelled gestures by restoring the prior selection.
- Reanimated v4 shared values: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/shared-values/ — use `.get()` and `.set()` for React Compiler compliance. UI-thread `useAnimatedStyle` updates x, `scheduleOnRN` commits only final selection.
- Apple tab bar design: https://developer.apple.com/design/human-interface-guidelines/tab-bars — system tab bar has its own rich Liquid Glass behavior; an Expo GlassView+gesture implementation is an engineering approximation until a real iPhone visual comparison validates its quality.
- Avoid custom gray tints over light glass. Do not glassify matte porcelain cards to artificially improve the effect.

## Mandatory independent QA before acceptance

**These are NOT PASSED by publication:**
1. **Source** — check actual exact changed-file list and static guards; only credible source-verified assertions.
2. **TypeScript, ESLint, Expo web export** — check the actual existing Git-linked Vercel build, report build errors without hiding them. This checks shared bundle compatibility, *not* native glass.
3. **Node app tests, data verify, agents workflow check, browser comparisons** — NOT TESTED until actually run (GitHub Actions are deliberately disabled).
4. **Native compilation** — fresh Mac checkout at exact published SHA, install dependency and Pods using `npm run ios:prepare` WITHOUT `expo prebuild --clean`; signed Release on physical iPhone. Builds preexisting JS/native scene setup; no production release.
5. **Gesture functional test** — rapidly tap each bottom destination 20+ times, confirm no duplicate route push or ghost screens; press-and-scrub from Logs to Simulator; reverse mid-drag; cancel by vertical swipe; test snap targets at the edges; test tab periods Weekly/Monthly/Yearly; ensure only one period/domain update per release, and selected state matches destination.
6. **Glass optics** — native **Light first**, then Dark/System, use low-contrast porcelain backgrounds and contrasting content, verify clear readable icon labels in motion, no opaque gray ellipse or nested-refraction artifacts; flat at rest; spring responsive without a theatrical drag.
7. **Icon hold test** — hold native header action buttons Share/Notifications/Settings, Plus and compact GlassControl icons; label should appear cleanly and disappear on release; no action executes after a hold; immediate normal tap executes once; screen-reader accessible. Full-width buttons must not collapse.
8. **Latency** — compare native tap path against 150/155ms web/Android dwell; confirm press visual feedback remains recognizable but navigation/actions feel prompt; test rapid double taps and background/resume.
9. **Regression** — other platforms must retain unchanged layout/selection/press behavior; check each original component branch; screenshots and real platform execution remain necessary.
10. **Previously open native defects** — Widget Manager reported crash, camera black-preview and real transcription are **still open** pending direct iPhone evidence; this change must not claim to resolve them.

## Honest limitations

We cannot validate Apple's live glass compositor, UI-thread real-device gesture correctness, on-device safe-area presentation, correct native long-press recognition, camera preview, voice recognition or actual crashes without installing and exercising the binary. Source and Vercel READY must **never** be called native QA PASS. Pilot remains to compare Regular vs Clear, but live iOS now uses a carefully untinted Regular candidate. If a device-recorded regression exists, fix the shared iOS owner and keep the other platform branches protected.

## Compiler-safe drag-tap suppression correction

The initial native selector source passed TypeScript but the existing strict ESLint React Compiler checks rejected `Date.now()` / ref-based duplicate-tap guarding inside the gesture callback construction. Live native selection now tracks `suppressTap` as explicit React state: a recognized drag prevents a trailing `onPress`, and a subsequent fresh press rearms the normal tap. No timers or changing other-platform dispatch timing, no lint suppression. The correction is source candidate only pending real iPhone validation.
