> **15 NOV 2026 iPHONE BUILD CORRECTIVE (SOURCE VERIFIED, NATIVE INSTALL NOT TESTED):** The user's earlier macOS Xcode transcript records two distinct blockers: Apple account/provisioning login errors and a React Native bundling command that split the absolute Xcode script path at a space in the Mac checkout folder. The *tracked* project already has a quoted bundle-script invocation; freshly generated/stale local Xcode projects can differ. A tested, idempotent build-plugin normalizer now fixes unquoted generated variants, and `npm run ios:prepare` verifies the actual Xcode phase before reporting it ready. `npm run ios:bundle-script:verify` may be run independently. `npm test` exercises the real shell space-path regression. Apple account, certificates, Developer Team and provisioning require local Xcode sign-in/automatic signing; do not commit or fabricate credentials. Use `npm install` (no npm lockfile), not `npm ci`. **No new Xcode/Swift/device compilation or installation pass is claimed.** [Current build instructions](../README.md#mac-iphone-install-blocker-native-bundle-phase-and-apple-signing).

> **15 NOV 2026 NATIVE RECOVERY — ALL REMAINING SOURCE PHASES INTEGRATED, RUNTIME GATES OPEN:** Original Foodnoms screenshots are the source of visual structure; Figma foundation is not a blocker. NativeTabs still provides Logs, Insights, Library and the separate system-prominent Plus. The three tabs use nested Expo Router native Stacks; main/secondary headers now use real SDK 58 Stack.Toolbar; RN absolute action-pill/title overlay is retired. Shared Fixed/Floating screens now use UIKit page/form sheet presentation with dirty/confirm/dismiss retention, native action buttons and Apple date controls. Dead header helpers and their outdated geometry/source-pattern tests are retired, replaced with a concise durable source contract in the core suite. No business/domain/state/native module/production changes. **npm/typecheck/lint/tests/JS bundle, CocoaPods/Xcode, iPhone visual/hit areas, VoiceOver and user approval remain NOT TESTED / OPEN**; don't call this a finished native UX. [Implementation and acceptance ledger](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#remaining-phase-native-source-integration-15-november-2026). Source base: `bd9a0d15675655db0188b70cacc3d4c91eb62e3f`.

> **15 November 2026 Phase 3 SOURCE CHECKPOINT:** The shared native grouped-list row has an explicit full-row hit shape, Settings/Library native navigation entries are one-line, and secondary header actions reuse the SwiftUI action owner. Main Shell/Stack toolbar and RN modal lifecycle are still P1 OPEN; no native runtime, device or a11y PASS. Foodnoms original screenshots are the direct visual reference and the unfinished Figma foundation is not a prerequisite. [Phase 3 record](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#phase-3--shared-native-ios-source-correction-15-november-2026).

> **15 Nov 2026 Phase 2 visual foundation:** The Foodnoms-referenced six-screen offline SVG/PNG board and screen-by-screen source-owned design spec are delivered. Figma MCP Starter-plan call limit **blocked editing and screenshots**; no Figma visual implementation, live app UI change or native/device pass is claimed. [Phase 2 specification](FOODNOMS_PHASE2_FIGMA_VISUAL_FOUNDATION_2026-11-15.md). Phase 2 remains partially complete; finish editable Figma composition and get visual approval before accepting it.

> **15 Nov 2026 visual correction (native iOS Logs):** App-specific SwiftUI week shortcut; one real SwiftUI glass action group; visible selected date in header; more readable daily goal tiles; meal entries ahead of Total with compact empty meals. Apple DatePicker remains the full date selector. Native build/device, safe-area/keyboard, VoiceOver and user visual acceptance are **NOT TESTED**. See [Foodnoms recovery](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md). Always re-pin current GitHub main. **Phase 1 source and reference audit** (15 November 2026) is recorded in [the canonical Foodnoms recovery record](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#phase-1--pinned-baseline-and-source-owner-root-cause-audit-15-november-2026): baseline faea7ae81e971e2eed3a66ad2d2853e84389d340; no runtime/UI changes; header, list hit area, Settings subtitles, native modal/feedback ownership and dated guidance are pending correction and device evidence.

# Glass Experience Lab — current source and validation state

**Last verified input to this engineering-governance pass:** GitHub main `d94c14644a619a59405af0c218df78f4566d810e` on 14 November 2026. Always read live main and its newest commit before starting work; this is a review-base reference, not a permanently current HEAD.

## Active authority

[AGENTS](../AGENTS.md) -> [Apple standard native iOS](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md) -> [architecture and shared owners](ARCHITECTURE.md) -> [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) / [shared UX](SHARED_UI_EXPERIENCE_CONTRACT.md) -> [preservation](IMPLEMENTATION_PRESERVATION_REGISTER.md) -> [quality gates](QUALITY_GATES.md) / [development workflows](DEVELOPMENT_WORKFLOWS.md). The [11 November cross-platform plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) and dated custom glass/fallback reports are historical unless explicitly reapproved.

## Source-inspected facts

- Expo SDK 58 + React Native 0.88.1 with SwiftUI/UIKit and local Expo modules; app.json targets iOS only.
- Three content destinations: Logs, Insights and Library; a separate native prominent Log Food trigger; the legacy Outlook route redirects.
- Simulator is inside Insights, with a shared SegmentedTabs -> NativePeriodTabs.ios owner also serving metric detail.
- Apple iOS DatePicker and local native calendar are source-present. The native calendar podspec exists; installed CocoaPods and resulting Swift/Xcode device build have **not** been verified.
- Source retains food logging, persistence, all 37 nutrients, Copy Day/Copy Meal/Move/Delete, library, camera/voice, Goals, Insights, widget, Simulator and PDF paths.
- The prior cleanup reduced tracked files to 439 and retired legacy renderers, old tests and broken browser E2E. [Cleanup ledger](REPOSITORY_CLEANUP_2026-11-14.md).

## Governance hardening in this activity

This activity addresses previously observed contradictory skill/constitution text and the mismatched canonical skill-section validator. The governance check itself formerly used a historical 11 November plan as current authority; it is being aligned with the Apple-standard 14 November policy. Domain code, installed native dependencies and actual iOS UI are **not** redesigned by this documentation-focused activity.

Do not imply the resulting source changes have passed local npm or device tests until those commands are executed on the exact published SHA. The [development workflow](DEVELOPMENT_WORKFLOWS.md) explains responsible use of GitHub, Superpowers, Context7 and a concrete approved Figma file.

## Remaining P1/P2 (not resolved by governance changes)

- **P1** native calendar autolinking, Podfile.lock regeneration, CocoaPods and Swift compilation.
- **P1** Shell / PageHeader / HeaderChrome ownership versus a genuine native toolbar and scrolling.
- **P1** ModalPresentation custom RN sheet, gestures, overlays and keyboard/dismissal lifecycle.
- **P1** React Native GlassSurface / MatteAction native-versus-JS press/selection feedback arbitration.
- **P2** SwiftUI Host intrinsic size, accessibility, Dynamic Type, dark/light, Reduce Motion/Transparency and iPhone layout/focus/keyboard QA.

## Evidence categories

GitHub source inspection and exact detached diff are SOURCE checks only. TypeScript/lint/governance/npm tests, iOS JavaScript bundle, CocoaPods, Swift/Xcode, physical iPhone, accessibility and user's visual acceptance are separate gates. Set each to PASS only with an actual command/device record; otherwise NOT TESTED. See [quality gates](QUALITY_GATES.md) and [native engineering audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).
