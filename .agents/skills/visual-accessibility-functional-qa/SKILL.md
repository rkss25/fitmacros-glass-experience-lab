---
name: visual-accessibility-functional-qa
description: "Use after UI work or before release, independently from the maker."
---

> **14 NOV 2026 NATIVE ENGINEERING SOURCE CHECKPOINT:** Always re-pin and record the actual current GitHub main before each review. iOS-only `app.json` and missing calendar podspec are corrected at source; `ios:prepare` must prove CocoaPods linkage. Do not conflate CocoaPods syntax with Swift/Xcode compilation, or source inspection with iPhone UI. Shell, native toolbar, modals, GlassControl interaction ownership and device/a11y remain unresolved. Historical web/Android custom-control rules are not active. [Current classified issue register](../../../docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).


> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Visual / accessibility / functional QA: evidence first

**Governing authority:** `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md`, `docs/QUALITY_GATES.md`, current source and explicit user acceptance. Prior native-first plan is historical. Workflow A is the default; Workflow B requires explicit selection.

## Trigger
After UI work or before release. Independently review if independent tester exists; otherwise label SAME-EXECUTOR.

## Procedure
1. Validate actual data, actions, screens, keyboard/touch, console/a11y noise, focus, dynamic text, safe-area and dark/light. Native Liquid Glass evaluation requires a real iOS build/device.
2. Compare the same native iOS roles across their consumers, preserving branded content and Apple default control feedback; no web/Android parity review is active.
3. Check genuine ordinary animations and tap feedback (fast tap, cancel, scroll, rapid taps), content transitions and reorder. Record sticky overlay/flicker with screenshot/video where available; a source regex cannot prove visual behavior.
4. Preserve functional/domain/security tests and engineering build checks. Do not write new unit/snapshot tests fixing unapproved visual geometry, glass animation or arbitrary implementation syntax.
5. Report SOURCE, EXECUTED TEST, IOS JS BUNDLE, SWIFT/XCODE, PHYSICAL IPHONE, ACCESSIBILITY and USER VISUAL ACCEPTANCE separately. Unexecuted means NOT TESTED; do not invent a second reviewer.

## Output
Repro-based finding register with actual evidence, priority and owner. Do not edit good production logic to satisfy obsolete fallback visual assertions.

## Phase 5 interaction reliability integration — 12 November 2026
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its five transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

## Phase 6 integrated verification campaign — 13 November 2026
Use [the Phase 6 UI-001–UI-041 matrix](../../../docs/PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md) as actual executable/native QA intake, not a claim that 41 findings were reproduced. For every item record current owner, observed browser/mobile/iOS evidence, functional test, screenshots/video and user decision independently. Priorities include quick action original icons, date current-vs-selected highlights, notification grouped rows/native detent, Copy Day meal selector alignment, multiple confirmations, 44pt modal X/Check/Plus, keyboard/cancellation, missing taps, popup jumping and dark/light visual structure. Compare Apple native system control *purpose*, not exact fallback optical physics. Preserve meaningful functional regression tests, and only create stable visual tests after explicit user acceptance.

## 13 November shared design consistency correction
Read [latest 12-finding source/acceptance report](../../../docs/POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), then check **all consumers** rather than a single screenshot. A contextual popup menu is not a grouped Settings/Library page list: no row dividers unless genuine sections, while page lists keep separators. Every text-only action uses `MatteAction kind="text"` for an opacity-only foreground response, no gray/colored rectangular press fill; filled buttons/chips/selectable options stay their own roles. Do not introduce another action wrapper, tiny button role or one-off pressed color. List chevrons must remain visible under the shared pressed row in both palettes. Use `sharedMenuEstimatedHeight` for anchored popup geometry. Fallback month/year navigation uses `MonthYearWheelPicker` with two independent vertical snapping wheels and no year keyboard, whereas linked iOS uses its genuine UIKit calendar. Native iOS Library creation menu MUST reuse the exact same Lucide `Icon` definitions as its category rows; the action stays a SwiftUI `Menu` and native hosted custom content requires real iPhone testing. Always preserve original menu/actions/data and platform-native interactions. Source passing does **not** mean cross-platform visual parity or approval.

## 13 November NF corrective verification
Use the [NF acceptance ledger](../../../docs/NATIVE_FIRST_NF_CORRECTIVE_LEDGER_2026-11-13.md). Exercise all confirmation consumers incl Library, Food Log, Demo Reset, rapid repeat/cancel; DOB on onboarding and Profile with actual ages 19/100 boundary; shared goal pace validity; 44pt targets; text-only controls with no filled feedback; native single-select vs multi-select VoiceOver; fallback month/year touch and mousewheel without stale selection. Confirm native Library menu icons and header capsule on a physical iPhone before closing risks; distinguish Vercel web READY, source validation, native build, OS device, user-approved layout. No new unapproved geometry snapshot tests.

## Historical authority note (14 November 2026)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is preserved for provenance only where it conflicts with the active Apple-standard native iOS decision. See `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md` before interpreting older platform or feedback guidance.
