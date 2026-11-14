---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---

> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Apple HIG and UX: native defaults first

**Governing authority:** `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md` and latest explicit user decision. The earlier native-first plan is historical. Workflow A is default; Workflow B requires explicit selection.

## Trigger
Native Apple interface hierarchy, menus/lists/controls, navigation, modals, interaction flow.

## Procedure
1. Read the current Apple HIG and Expo UI SDK-version documentation. Prefer SwiftUI/UIKit standard components and system-provided material, animation, feedback, gestures, focus and dismissal. Build custom native controls only when genuinely required.
2. Protect functional structure and user-approved fitmacros branding. Use standard menus for tap actions, context menus for long press, proper lists/sections for page content, native date selection and sheets where available. Avoid superficial home-built Liquid Glass.
3. Maintain a coherent premium fitmacros information hierarchy and product-content behavior on iOS without overriding Apple's native system interaction or feedback.
4. Check native keyboard, VoiceOver, dynamic type, safe areas, Reduce Motion/Transparency and first-tap reliability on actual hardware or label unverified.

## Output
Source-backed native API owner/limitation matrix and actual device evidence; no experimental fallback visual lock tests.

## Fitmacros-specific iPhone feedback (11 Nov 2026)
The native List default label-indented separator is an Apple convention, not an immutable fitmacros requirement: use supported SwiftUI `alignmentGuide('listRowSeparatorLeading',0)` where the reviewed grouped-list contour needs full-width internal separators, while keeping Apple List semantics. Reuse approved existing Lucide icons via supported `RNHostView` rather than inventing unrelated SF Symbols for Library; confirm actual Menu-item rendering on hardware because system menus constrain custom content. A native Menu retains Apple's native feedback—do not simulate an RN delayed/glass press layer inside it. Disclosure headers have no painted pressed fill, and Widget Manager categories open expanded by default. Verify against actual iPhone screenshots and interaction recordings, not an appeal to the HIG alone.

## 12 November native shared-control corrective
Always check native SDK-specific menu APIs before customising Menu items. Expo SwiftUI `Menu` supports a React Native view as the *trigger* but does not reliably render custom RNHostView as an action `Button` label; provide `label` + `systemImage` per native action while reusing shared menu semantics/callbacks. Calendar user requirement: unselected current day accent glyph without fill, selected day accent fill/white foreground; UIKit `UICalendarView` is now the Apple native source implementation. Exact special-today styling is not fully configurable; actual device acceptance is mandatory. Confirmations share one body/control grammar across native/fallback even where platform presentation is different. Avoid stacking native alerts over task Modals.

## 13 November native-specific validation boundary
Use a genuine `DatePicker` with `range` for birthday selection, and native `Picker` for exclusive choices; `Menu`/`Toggle` remains for multi-choice. Keep one native system header capsule and correct platform-driven interaction. On SDK58, hosted RNHostView is not guaranteed to appear in a SwiftUI menu action label: preserve the exact approved Library icon identities and report a reproducible iPhone failure before requesting a supported asset-backed native alternative. Do not claim icon rendering fixed from TypeScript or a web build. Complex RN task sheets are documented exceptions rather than proof of fully native system sheets.

## Historical authority note (14 November 2026)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is preserved for provenance only where it conflicts with the active Apple-standard native iOS decision. See `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md` before interpreting older platform or feedback guidance.
