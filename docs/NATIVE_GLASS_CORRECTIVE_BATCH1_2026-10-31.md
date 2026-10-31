# Native iOS corrective recovery — Batch 1: feedback and glass actions
Date: 31 October 2026
Pinned implementation base: `6a2dd2e7ea0f7bc3db858158c3b68e9f5e374998`
Workflow: A, detached one-parent candidate, guarded non-force main update only.

## Approved boundaries
Issues 3 and 4: press recovery for opted-in matte cards and Apple-native glass actions. Issue 5: **read-only** crash investigation. User-approved optics are protected. No bottom navigation, SF Symbols, period segmented control, chart/metric math, modal architecture, domain data, build dependencies, native project or web/PWA/Android layout change in this batch.

## Ownership and fix
- `useMattePress` owns transient tile/opt-in row surface fill and the 60ms iOS / 150ms other-platform dwell. Its tap action self-releases if Pressable skips `onPressOut`, has touch-cancel entrypoints on both `MetricTile` variants and `MatteAction`, clears action timers on cancellation, bounds orphaned presses to 2400ms, recovers on native AppState/background and browser blur/hidden, and preserves actual selections as selections. No new per-widget press implementation or overlay.
- `usePressPop` remains the one shared glass/flat-icon motion owner. Add native AppState recovery; ensure action self-releases when press-out was omitted. `GlassControl` closes held-label expansion on canceled/backgrounded feedback; Plus/header actions handle touch cancellation and do not dispatch held commands. Respect existing Reduce Motion; do not invent native material/refraction.
- Persistent header glass had an explicit `showNativeActionGlass ? undefined` transform that removed the previously computed growth. Apply centered bounded 1.03x horizontal / 1.025x vertical parent growth on genuine native glass; leave non-iOS header animation, glass `isInteractive`, native Plus 1.04x and compact controls 1.03x unchanged. Do **not** animate native glass ancestor opacity to zero.

## Read-only native stability triage
- Live route group: `app/(main)/_layout.ios.tsx` currently mounts `NativeTabs` and a `NativeTabs.BottomAccessory`, with root Stack/provider hosting in `app/_layout.tsx`; metric period uses `@expo/ui/community/segmented-control`. These remain high-priority native reproduction and crash-log targets for later recovery, not identified root causes.
- `package.json` has Expo `~57.0.31`, Expo Router `~57.0.21`, Expo UI `~57.0.21`, Glass `~57.0.3`, Reanimated `4.5.1`, Worklets `0.10.1`. No dependencies were changed.
- Existing Expo glass checks `isGlassEffectAPIAvailable()` and `isLiquidGlassAvailable()` are retained. On physical device obtain Xcode device crash report, exception/backtrace, iOS version, reproduction path, fresh native dependency/Pod evidence. Distinguish launch crash, tab-to-detail route, modal transition, foreground resume and background.
- The last Vercel READY at pinned base proves only web source export. **No iOS build/crash log was available at Batch 1 implementation; crash recovery NOT TESTED and not claimed.**

## QA and risk gates
Source-positive: recovery event/touch handlers, one shared press owner, selected-state persistence, header growth and genuine GlassView. Source-negative: no NativeTabs/period edits, new refraction/opacity layer, altered chart/data/route/Plus semantics, dependency churn or prod writes. Relevant contract tests updated, including formerly stale native-header-no-growth assertion.
Actual `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run parity:verify`, `npm run build:web`, Vercel deployment, browser/PWA/Android and iPhone builds must be reported by **actual execution**; unavailable gates remain NOT TESTED. Native optical quality, pressed feedback interruption, VoiceOver, Reduce Motion/Transparency and user visual sign-off require device evidence.
