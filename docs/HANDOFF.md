> **15 NOV 2026 REMAINING-PHASE IMPLEMENTATION HANDOFF:** The native iOS source recovery is assembled from `bd9a0d15675655db0188b70cacc3d4c91eb62e3f` using original Foodnoms screenshots directly, not a separate Figma mockup. Main tabs now have nested SDK 58 native Stack headers; all primary and secondary actions use Stack.Toolbar with Apple materials/feedback. The RN absolute header host and dead helpers are removed; shared modal presentation moves from RN PanResponder/Animated/custom keyboard offsets to UIKit-backed form/page sheets, maintaining state/dirty/dismissal/voice and calendar callbacks. Library/Settings whole-row native interactions and single-line destinations from Phase 3 remain preserved. Clean up obsolete source-shape header tests in favor of one contract run by `npm run test:ios:core`. **No npm, Expo bundle, CocoaPods, Swift/Xcode or real iPhone/VoiceOver tests were run in this connector-only environment; visual parity/user acceptance is OPEN.** Next verification: run `npm ci`, `npm run agents:verify`, `npm run typecheck`, `npm run lint`, `npm run test:ios:core`, `npm run ios:bundle`, `npm run ios:prepare` (Mac/Xcode) and exercise original Foodnoms screenshots and all edit/dismiss/camera/voice/calendar/Plus workflows on device. Retain the current full source rather than reverting to older visual screenshots or reintroducing a Figma prerequisite. [Full owner/register](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#remaining-phase-native-source-integration-15-november-2026).

> **15 November 2026 Phase 3 SOURCE HANDOFF:** Direct Foodnoms screenshot references govern content; no separate Figma design approval gate. Against 0c24e4e9f9219a7eff6c5b5da20975491cda22e5, the NativeGroupedList hit plane, Settings/Library primary row labels and PageHeader SwiftUI action ownership were corrected in source. Root Shell/Stack toolbar layout, ModalPresentation RN physics/keyboard/dirty retention, full npm checks, iOS bundle, CocoaPods/Swift/Xcode, iPhone/VoiceOver and visual acceptance are OPEN. This is a bounded source increment, not a completed end-to-end Phase 3. [Detailed record](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#phase-3--shared-native-ios-source-correction-15-november-2026).

> **15 Nov 2026 Phase 2 continuation:** Read [Phase 2 offline visual specification](FOODNOMS_PHASE2_FIGMA_VISUAL_FOUNDATION_2026-11-15.md), reattach the delivered SVG/PNG review board by its documented SHA-256, and finish the actual Figma design. The Figma Starter-plan MCP tool limit blocked Figma editing and screenshots; no Figma node changed. The six-screen vector board is NOT an editable Figma delivery or a native runtime result. Preserve the Phase 1 baseline and wait for actual visual design acceptance before claiming Phase 2 complete.

> **15 Nov 2026 source continuation:** Inspect the latest main for the Foodnoms Logs visual correction: SwiftUI week shortcut, grouped Apple glass actions, selected date beneath title, daily metric text/ring layout and meals-first cards. The system calendar and protected product flows remain intact at source. The real device/Swift/iOS bundle evidence and P1 native toolbar, ModalPresentation, keyboard and overlapping feedback work are still OPEN. No complete visual parity is claimed. See [recovery record](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md). **Phase 1 diagnosis complete at faea7ae81e971e2eed3a66ad2d2853e84389d340:** see [Foodnoms recovery Phase 1](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#phase-1--pinned-baseline-and-source-owner-root-cause-audit-15-november-2026) for owners, reproduced-from-source findings, screenshot mapping, connector calls and outstanding device gates. This is a documentation-only delivery, not a validated UI correction.

# Native iOS Lab — engineering and governance handoff

**Repository:** rkss25/fitmacros-glass-experience-lab. The reviewed starting SHA for this pass was `d94c14644a619a59405af0c218df78f4566d810e`. **Re-pin actual live main** and use its exact commit as the next session's source of truth.

## Start here

1. [AGENTS](../AGENTS.md) and [Apple-standard native policy](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md).
2. [Architecture/current canonical owners](ARCHITECTURE.md), [engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UX](SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation](IMPLEMENTATION_PRESERVATION_REGISTER.md).
3. [Current state](CURRENT_STATE.md), [decisions](DECISIONS.md), [quality gates](QUALITY_GATES.md), [native P1/P2 engineering audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).
4. [Development workflows and plugin roles](DEVELOPMENT_WORKFLOWS.md) plus relevant repository-owned .agents/skills. The [11 November native-first plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical where it conflicts.

## Protected iOS implementation

React Native/Expo SDK 58 + real SwiftUI/UIKit is the approved hybrid. Only native iOS is active; no web/Android/PWA fallback or Vercel work. NativeTabs own Logs / Insights / Library plus one system-prominent Plus opening Log Food; Simulator is under Insights via the shared system segmented control. Preserve 37 nutrients, persistence, IDs/ISO dates, logging/copy/move/delete, camera/voice, Goals, widgets, Simulator engine/charts/PDF, settings and deep-link compatibility.

Use Apple's standard control appearance, Liquid Glass and interaction behavior rather than custom React Native simulations. Figma, if an approved file is explicitly supplied, may guide product-specific content but not Apple's native control physics. Do not infer an approved design file from a connected Figma account.

## Engineering workflow for next ticket

Pin SHA -> identify affected route/component/native module and every consumer -> reproduce root cause -> confirm Expo SDK 58 / Apple API through version-matched docs -> modify one canonical owner -> run relevant meaningful regressions -> compare exact diff -> deliver once through the selected GitHub workflow. Preserve current/pending decision and acceptance status in docs without duplicating historical guidance.

**Workflow A is the default:** [GitHub Direct Main](../.agents/skills/github-direct-main-delivery/SKILL.md), one detached candidate and guarded non-force publication. **Workflow B requires explicit user selection:** [Connected Local Git](../.agents/skills/github-connected-local-delivery/SKILL.md). Both upstream skills are preserved unchanged. Superpowers, Context7 and Figma tools are conditional helpers, not new publication workflows.

## Open native corrective work

Priority P1: (1) genuinely regenerate calendar CocoaPods link and compile Swift/Xcode, (2) coordinate Shell/header with native toolbar and scroll ownership, (3) coordinate fixed/floating modal sheet, confirm and dirty-state migration, (4) remove overlapping JS/native feedback without losing action callbacks. P2: iPhone safe areas, intrinsic host sizes, keyboard, VoiceOver/Dynamic Type, Reduce Motion/Transparency, and device performance.

Keep these issues OPEN until runtime/device evidence. A source-only documentation pass cannot assert that the application is visually native or free from clipped layouts. No production release or Vercel deployment is authorized.

## Validation report format

State exact published main commit and diff; source review, governance validation, TypeScript, ESLint, functional tests, iOS JS bundle, CocoaPods, Swift/Xcode, device, accessibility and user acceptance with distinct PASS / FAIL / NOT TESTED. Do not claim a command was run if it was only read. No independent reviewer should be invented.
