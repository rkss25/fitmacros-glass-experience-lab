# Phase 4 — premium fallback without imitation Liquid Glass

**12 November 2026 — SOURCE implementation checkpoint**  
Repository: `rkss25/fitmacros-glass-experience-lab`, Workflow A, direct guarded GitHub main. Pinned source base: `4613bc4bfa2df940eb13713ff00a9950575c080c`. The exact final published SHA is read from GitHub after publication; only then is deployment evidence attributable to this phase.

## Purpose
The fallback must be recognizably the same premium fitmacros app, with the same content, icons, colors, labels, accessible actions and useful standard feedback, **not** a handmade simulation of iOS glass. Apple's native system Liquid Glass continues to own its own platform material/gesture behavior.

## Canonical ownership and migrated consumers

| Role | Shared/source owner | Phase 4 implementation | Behavior preserved |
| --- | --- | --- | --- |
| Floating actions and pills | `GlassSurface.tsx` plus `GlassControl` | Named ordinary opaque neutral/accent/danger finishes with modest **offset** elevation; no fake halo/specular/refraction | 44pt hitbox, real callbacks, app blue accent |
| Header action capsule | `Shell.tsx` + `GlassSurface` | Same fallback material and ordinary subtle press; removed inert shine/halo props | One-to-four actions, transparent stable hitboxes, live route/menu callbacks |
| Scroll header readability | `HeaderChrome.tsx` | Web/PWA/Android share a solid theme-aware SVG gradient that strengthens with scroll; eliminated CSS `backdropFilter` and imitation masked blur | Fixed + page header readability, no blur at rest, shared scroll strength |
| Floating menus / confirmations | `ContextualMenu.tsx`, `FloatingModal`, `MatteAction` | Anchored options never scale/translate; centered popups use short eased entry/exit, **not glass spring physics** | Anchoring, ScrollView, keyboard, dismissal, Copy/Move/Clear |
| Fixed sheets | `FixedModal` + `ModalHeaderBlur` | Shared non-glass concealment for fallback; no new fake optical layer | Original safe-area, header X/Check alignment, dirty discard & keyboard handling |
| Native iOS | `NativeAdaptiveHeader.ios.tsx`, `NativeActionMenu.tsx`, `GlassSurface.tsx`, `HeaderChrome.tsx` | **No native reimplementation**: authentic SwiftUI/UIKit/GlassView branch retained | Native five tabs/menu/picker/list/BottomSheet/Glass material |
| Regular motion | `usePressPop.ts`, `interactionMotion.ts`, `motionPreference.ts` | Removed unused "shine" animation/legacy glass dwell constant and fallback-specific spring tuples; ordinary 1.025x press remains | Immediate callback, Reduce Motion, disclosure, metric/date, reorder |
| Material provenance | retired `glassRimGeometry.ts` and `ReflectiveRim` | Deleted obsolete artificial rim geometry and SVG paths; no production import remains | Existing system-native iOS optical rendering untouched |

## Cleanup / test disposition
Removed only the specifically obsolete frozen optical-appearance test from `tests/app/nativeGlassContract.test.ts`; removed one assertion requiring old fake halo/shine from the otherwise retained native-action test; removed one obsolete `ReflectiveRim` assertion; and retired a spring-geometry-only test from `tests/app/iosNativePhase2Contract.test.ts`. Retained genuine native-system ownership, five-tab, anchored-menu geometry, food/business data, serialization, permissions and behavior tests. This does **not** pretend all old tests are already aligned; Phase 6 needs full-suite execution and one-by-one diagnosis.

No additional fallback visual-regex or pixel-lock tests were introduced. No package/dependency, native module, production, Firebase, billing, nutrition, demo data, assets or feature-route code changes are authorized by this phase.

## Verification matrix (honest, distinct states)
- Source architecture and candidate diff: reviewed in detached Git tree; final published SHA recorded separately.
- TypeScript and ESLint: require actual exact-commit Vercel logs before marking PASS.
- Web export/deployment: require same-SHA Vercel READY before marking PASS.
- `npm test`, `npm run test:app` and Playwright: **NOT EXECUTED** here; many historical source-visual contracts remain for Phase 6 reconciliation.
- Browser desktop/mobile/PWA, Android, native Swift compilation/iPhone, Reduce Transparency, dynamic type, VoiceOver/TalkBack and user visual review: **PENDING** combined acceptance.
- Phase 5 remains responsible for measured first-tap, gesture, popup, flicker, and reliable callback lifecycle; Phase 6 consolidates full test evidence and final user acceptance. Phase 4 source completion never implies device acceptance.

## Regression/acceptance walkthrough to execute after development completion
Compare light/dark desktop web and mobile/PWA/Android: header capsule 1–4 actions, top scroll veil on Logs/Library/Settings, one-four page menus, date picker, contextual Copy/Move/Delete, modal X/Check and Clear/Discard confirmation, native iPhone counterpart, and data/scroll motion. Verify unchanged icons, text hierarchy, tappable 44pt controls, no fake refraction or backdrop blur, one command per press, readable overlay contrast, no new warnings. Screenshots/device outcomes are **not** inferred from source.

**Build corrective (12 Nov):** Removed the now-inert `shine` destructure/prop from the **unsupported/reduced-transparency** path in `LiquidPlusAction.ios.tsx` after exact-commit Vercel TypeScript detected an old prop reference. The supported Apple SwiftUI `NativeLiquidButton` branch, interaction, long-press suppression, icon and action are unchanged. This is a compatibility wiring fix, not a native glass redesign.
