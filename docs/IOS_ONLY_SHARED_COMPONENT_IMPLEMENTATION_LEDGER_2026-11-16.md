# iOS-only shared-component consolidation — implementation and external evidence ledger

**Authorized 16 November 2026.** Repository `rkss25/fitmacros-glass-experience-lab`, branch `main`. The pinned recovery checkpoint is `a7bae7a40aa0395d8d4e85666b66ba55ba6af11b`. `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, `CANONICAL_SHARED_COMPONENT_REGISTRY.md`, `ACTIVE_ENGINEERING_CONTRACT.md`, `QUALITY_GATES.md` and `IMPLEMENTATION_PRESERVATION_REGISTER.md` remain the canonical companion docs. Old `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` assumptions regarding fallback parity are superseded by iOS-only work.

## Rules and scope

**ONE CANONICAL COMPONENT PER SEMANTIC ROLE.** iOS-only visual target; RN/Expo remain foundation for state, routing, data, persistence and domain. SwiftUI/UIKit provide native controls/materials where actually linked. Preserve original food logging, nutrition, simulator, personal library and onboarding constraints. No Android/web/PWA UI development or Vercel publication. Maintain Git recovery history; never force-push or change `fitmacros-prod`.

## Source changes in this source-only delivery

- App configuration advertises `expo.platforms=['ios']` and no Android/web blocks. EAS preview no longer declares an Android build. Web build/deploy/e2e scripts and web rendering test/deployment tools retired.
- The React Native `Shell` mobile fallback navigation renderer and `app/(main)/_layout.tsx` fallback `Slot` route are retired in favor of iOS `NativeTabs`. The four native triggers remain three destinations plus the system-prominent Log Plus; no detached-Plus pilot.
- Local Expo module discovery now has `modules/fitmacros-calendar/package.json`; `scripts/prepare-ios.cjs` checks its presence. `DateCalendar.ios.tsx` remains the sole native general calendar; generic TypeScript entry points to it. Multi-date and single-date consumers remain on that contract. Old cross-platform date-grid/wheel renderer removed.
- DOB switched from the SwiftUI graphical DatePicker to `datePickerStyle('wheel')`; native date bounds and validation are preserved.
- `GlassControl` no longer substitutes text for a glass glyph during hold or runs an extra RN press-scale animation when Apple's native GlassView is available. The native header's grouped capsule and its SwiftUI menu remain the existing owner.
- Obsolete `NativeDetachedLogAction.*`, `LiquidPlusAction.*`, `LiquidAccentAction.*` retired; camera/voice remain on `SystemGlassAction` / `NativeLiquidButton.ios.tsx` (these native button adapters need future convergence if device QA reveals differing optical or tactile behavior).
- Pure business/domain data source, diary history, meal selection and simulator engine were intentionally not changed. No new platform-specific behavior or extra native-gesture spring was introduced.
- `scripts/verify-ios-only-source.mjs` adds bounded source-level platform, module and canonical-consumer sanity checks; `verify-platform-gates.mjs` runs iOS source gates rather than an obsolete web export. Old fallback-sensitive static tests are retired or adjusted; functional tests remain mandatory.

## Phase outcomes — source versus external evidence

| Phase | Source assessment | What is still required |
| --- | --- | --- |
| 0 Recovery | Base `a7bae7...` pinned; Git history is recovery path | Confirm any prior physically installable device checkpoint separately; no previous commit implies current installability |
| 1 Governance | Active policies/registry/agent roles are updated for iOS-only | Review live team usage of new instructions |
| 2 Repository cleanup | Obsolete visible non-iOS UI paths, web toolchain and detached Plus retired; shared Expo/domain retained | Native Pod install/compile/install must prove no over-removal; remaining non-iOS compatibility branches may need dependency-led final audit |
| 3 Dates | General iOS calendar unchanged in SwiftUI with package discovery fix; DOB wheel source updated; Logs week remains distinct | **NOT TESTED:** CocoaPods linking, Swift compile, date bounds/wheels/scrolling on phone |
| 4 Modals | `ModalPresentation.tsx` now selects Expo UI's native SwiftUI `BottomSheet` for every iOS fixed task, embedding intact editor bodies in `RNHostView`; contextual and calendar glass overlays use native UIKit `Modal` fade/slide rather than stacked RN entrance/pan gestures | **STILL OPEN:** actual native build, user-visible popup grow behavior, iPhone floating corner fidelity, keyboard/nested content/dismissal acceptance; original RN legacy fixed code is non-iOS only |
| 5 Action buttons | `GlassControl` is one UIKit GlassView-backed family for modal Check/X, Today, voice/camera and isolated actions; `SystemGlassAction` only forwards; redundant isolated SwiftUI button implementation is retired. Grouped SwiftUI header is deliberately a separate semantic role | **STILL OPEN:** real press/hold/accent appearance, font/icon placement and long-press of system-prominent Plus on phone |
| 6 Shared roles | All previously identified fixed task consumers retain the single `FixedModal` API; `FloatingModal`, general calendar, Logs week, DOB wheel, grouped header, segmented tabs and shared destructive confirmation stay distinct | Consumer interaction and visual QA remains necessary on device |
| 7 Code health | Removed the superseded isolated button path, updated source doctor to enforce active native modal/press ownership, corrected known stale navigation and modal tests; retained inactive compatibility renderer as a safety boundary | npm source suites, dependency integrity and native warnings must still be run on checked-out repo; prune dormant dependencies only after successful native installation |
| 8 Validation | Git blob/tree/commit integrity and source-level invariant checks are available via connector; source assertions extended | npm/tsx/eslint/typecheck, Expo autolinking, CocoaPods/Xcode, install, device and a11y **NOT RUN** in this environment |

## Critical installability facts

- Source at the pinned checkpoint has `FitmacrosCalendar.podspec` and the Swift file, but `ios/Podfile.lock` contains **zero** `FitmacrosCalendar` records and retains old `FitmacrosBottomChrome` records. Therefore native linking is **UNVERIFIED**, not passed.
- On the user's Mac: install dependencies using the existing lock/source, run `npm run ios:prepare`, confirm `FitmacrosCalendar` in the freshly generated `ios/Podfile.lock` and Expo module provider, then run `xcodebuild` (or the existing supported `ios:release` path), install the app on an iPhone and inspect runtime logs.
- If CocoaPods cannot resolve the new module, investigate autolinking packaging/podspec rather than restoring a silent RN calendar fallback or deleting Expo infrastructure.
- The iPhone prominent Plus long hold has no independent native reproduction or acceptance in this session; selection color override was removed as a source experiment, **not a confirmed fix**.
- Corner radius source currently infers iPhone corner geometry using safe-area; that is not equivalent to Apple system corner measurement. Native sheet/popup ownership must be assessed in a Mac build before replacing it with guesses.

## Explicit evidence table

| Gate | Status |
| --- | --- |
| Git base/recovery SHA source read | VERIFIED via GitHub connector |
| Git-object staged source integrity | Inspected; see exact delivered commit |
| npm TypeScript | NOT RUN |
| npm ESLint | NOT RUN |
| npm functional tests | NOT RUN |
| Expo/autolinking discovery | NOT RUN |
| CocoaPods install / lockfile refresh | NOT RUN |
| Swift/Xcode build | NOT RUN |
| iOS install and app launch | NOT VERIFIED |
| iPhone press/hold, wheel, popup, modal, accessibility and visual QA | NOT VERIFIED |
| User approval | PENDING |

## Next corrective dependency order

1. Verify npm, Expo module autolinking and CocoaPods on a Mac; fix any errors without adding a fallback or deleting shared Expo packages.
2. Pass Xcode compile and actual app installation/launch on current iPhone. Capture build log, app launch log and module registration.
3. Test all date consumers including month/year wheels, multi-select and DOB leap/age bounds. Verify Logs week navigation separately.
4. Replace RN-managed modal entrance and corner simulation with supported native floating/standard sheet presentation **only after native bridge/build evidence**; do not introduce a screen-specific sheet owner.
5. Unify native glass action feedback and size across modal Check/X, Today, header capsule, and camera/voice; confirm Plus SF Symbol survives long press.
6. Run visual/accessibility matrix and obtain explicit user sign-off. Finally prune remaining dormant compatibility code where proven safe.

**No functionality or installability PASS may be inferred from this document.**

## Source corrective after concurrent-head reconciliation (16 November 2026)

The source-level single-action native owner no longer attaches a no-op SwiftUI LongPressGesture to a Button. The existing `suppressLongPress` caller interface is retained for source compatibility, but native system gesture handling owns the long hold. `SystemGlassAction.tsx` selects `NativeLiquidButton.ios.tsx` for all iOS instead of silently switching to React Native material based on a glass API availability check. The iOS-only source doctor checks both invariants. **No Xcode/iPhone tests were executed; the prominent system Plus and native sheet issues remain open until real device verification.**
