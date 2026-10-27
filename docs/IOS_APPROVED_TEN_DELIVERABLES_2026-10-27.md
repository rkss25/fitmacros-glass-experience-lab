# fitmacros Glass Experience Lab — Approved Ten-Deliverable Native Corrective Campaign

**Date:** 27 October 2026. **Baseline:** `795432ab86b966833eda596b726ac2fa7d53ecab`, tree `025be8ccc3f42b32fa4acdc1d9b2ddc64c675ec3`.
**Authorization:** User-approved ten-deliverable corrective scope after physical iPhone screenshots, with mandatory protection of canonical Workflow A/B, `fitmacros-prod`, existing non-iOS native visual branches, data semantics, and launch topology.

## Audit-first source facts

- `Shell` originally placed the native header capsule using a distinct top offset from the scrolled `ScreenHeader`; `FixedModal` used a 68pt action row plus 78pt content inset. The screenshots demonstrate title/date and FixedModal-button clipping at the native scrolled material boundary. New native-specific row geometry aligns actual control/safe-area positions with one bottom edge.
- `NativeScrubTabs.ios.tsx` originally used a flat resting selector and a glass-only movement material. The user later expressly approved **persistent raised glass at rest**, and selected icon/label preview should track the dragging lens rather than only committed route state. The older flat-at-rest contract is superseded for native iOS only; non-iOS selections remain flat.
- `GlassControl` native hold labels retained the icon beside the label, contrary to approval. Compact *neutral* glass controls now show text **instead of** the icon while held. Solid green Check and Plus use a separate `LiquidAccentAction.ios.tsx` native UI-thread gesture owner, with a glowing, elastic hold that can wobble in any direction, spring home and never execute on hold release. No tooltip for Plus/Check.
- `FixedModal` dirty discard confirmation and `MealDestinationSheet` destination selection opened a separate `FloatingModal` while a FixedModal was present. Native iOS now uses in-sheet confirmation and inline meal selection within that same UIKit modal. The non-iOS FloatingModal branches remain unchanged.
- The former Library tab exposed a large USDA catalog and navigated to logging. It now has an explicitly personal **Foods / Recipes / Meals** collection and a unified FixedModal creator/editor. Ingredient search and all search results are alternate content states *inside that same FixedModal*. USDA reference foods continue in Logging and ingredient search, not the user's own library home.
- Existing Lab demo storage already persists `userFoods`; `userCollections` extends that same storage state without creating a second persistence service. A saved recipe/meal references ingredient IDs with user-adjustable grams, and its nutrient totals are derived at read time using the canonical nutritional per-100 scale. Any missing nutrient remains **null**. Existing log entries retain their original nutrient snapshots.

## Approved ten deliverables and source implementation disposition

| # | Deliverable | Source outcome | Runtime gate |
|---|---|---|---|
| 1 | Root-cause audit | Screen/Fixed Modal geometry, gesture-state mismatch, secondary-modal conflict and Library redundancy identified | Independently review on device |
| 2 | Calm iOS transitions | iOS detail push and sheet opening/closing slowed moderately; other platform durations unchanged | Record actual motion |
| 3 | Persistent raised Liquid Glass selectors | Canonical native selector has a persistent real glass lens, transient drag-preview labels, single commit on release, native snap; web/PWA/Android unchanged | Drag, cancel, rapid tap, light/dark, glass optics |
| 4 | Canonical buttons | Native-only accent solid Plus and Check use liquid grow, long-hold glow/wobble and spring return; neutral icon buttons use label-only hold morph | Real touch, VoiceOver, no inadvertent activation |
| 5 | Headers and modal geometry | One native header row and content inset aligned by safe-area, balanced top/bottom, bottom border when scrolled; original non-iOS geometry retained | Scroll/dismiss under different iPhones |
| 6 | Screen titles/actions | Logs (with day/date and Lucide Share), Insights/Widgets + pencil, Library/Foods · Recipes · Meals + create Plus, Simulator/Scenarios & Projections + settings-2 | Scroll morph/return, action correctness |
| 7 | Widget Manager and Copy/Move | Widget X dismissal now uses inline iOS discard confirmation; Check uses native solid action; Copy/Move meal selections in same FixedModal; previous synchronous submission gate retained | No-widget-crash, save/reopen, copy/move |
| 8 | Personal Library | Home categories, recent saved items, create/edit/delete, in-modal ingredient results and weights, per-ingredient nutrient derivation, logging integration | Save/edit/remove/reopen; web and native flows |
| 9 | Native lifecycle reliability | Removed iOS competing modals in target flows; existing camera and voice safeguards retained, not misrepresented as device-passed | Mic/Camera/Barcode/keyboard/return |
| 10 | Architecture & regression | Reuse existing modal, materials, demo storage and tokens; SDK compatibility unchanged; added domain behavioral and browser journey tests; adjusted contracts for authorized new UX | Full app/browser/native suite outstanding |

## Architecture ownership and protected behavior

- `src/ui/NativeScrubTabs.ios.tsx`: native selector, finger tracking and final commit. `src/ui/GlassSurface.tsx`: shared material and reduced-transparency fallback, with `persistent` opt-in that defaults off for every pre-existing non-iOS consumer.
- `src/ui/LiquidAccentAction.ios.tsx`: native-only button physics, illumination and accessibility action; `LiquidAccentAction.tsx` fallback uses existing `GlassControl` for the other platforms. No extra UI widget application state or duplicate business logic.
- `src/ui/ModalPresentation.tsx`: canonical native FixedModal presentation and native inline discard confirmation; non-iOS FloatingModal retained.
- `src/ui/PersonalLibraryEditor.tsx` and `src/domain/personalLibrary.ts`: one personal collection editor and one nutrient derivation function. No duplicate catalog and no remote persistence.
- `src/data/demo.tsx`: the existing AsyncStorage state owner. No migration of historical log records, pricing, credentials, billing, Firebase, production app, or external vendor APIs.
- Approved **Workflow A and Workflow B files are strictly unchanged**; no branches, GitHub Actions, CI setup, branch-protection or signed native project changes.

## QA and open issues — mandatory honesty

The exact GitHub diff and Vercel TypeScript/lint/export evidence are to be reported **after publication**. They are not native app tests.

**Must run before user acceptance:** actual iPhone screenshot/recording of (1) header clipping on Logs/Insights/Library/Simulator, (2) native FixedModal X/Check/dirty confirmation, (3) 30+ Widget Manager reorder and save attempts (historical crash), (4) Copy and Move meal choice/date and single-submit, (5) plus hold wobble and cancel/release, (6) glass pill label-only morph, (7) 4-tab and 3-tab selector drag reversals, (8) personal Foods/Recipes/Meals create/edit/delete with ingredient search and known/null nutrient checks, (9) real camera/barcode/voice, (10) Reduce Motion/Transparency, and (11) web/mobile web/PWA/Android regressions.

**Not declared resolved from source:** physical-widget crashes, genuine glass refraction quality, full native speech/camera, safe-area and Dynamic Type acceptance, real frame-rate measurements, Mac CocoaPods/signing and actual physical-device build. Historical F06 More-sheet return timer, F08 npm lockfile reproducibility, and F11 native signing workarounds are **separate unclosed gates** from the prior F01–F12 audit; no speculative signing/governance changes have been made.

## References

- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines
- Expo SDK 57 glass effect: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- Gesture Handler Pan: https://docs.swmansion.com/react-native-gesture-handler/docs/2.x/gestures/pan-gesture/
- Reanimated shared values: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/shared-values/
- Prior source ledger: [IOS_12_FINDING_CORRECTIVE_LEDGER_2026-10-27.md](IOS_12_FINDING_CORRECTIVE_LEDGER_2026-10-27.md)
