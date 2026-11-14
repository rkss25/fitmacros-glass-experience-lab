---
name: liquid-glass
description: "Use for genuine Apple Liquid Glass, SwiftUI/UIKit navigation, system controls and native interaction ownership."
---

# Apple system Liquid Glass — native iOS

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## Trigger

Native iOS controls, tab bars, toolbars, menus, popovers, segmented controls, calendars, sheets or feedback/motion.

## Prerequisites

Read docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md and docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md. Verify the exact installed Expo UI and SwiftUI API against version-matched official docs; check actual native host and all consumers.

## Procedure

1. Prefer Apple-standard SwiftUI/UIKit controls and their automatic Liquid Glass appearance. Keep product-specific React Native content but do not add custom glass where the system already renders it.
2. Preserve NativeTabs with three content destinations (Logs, Insights, Library) plus one separate system-prominent Log Food trigger. Simulator remains inside Insights via the shared system segmented owner.
3. Let Apple own control geometry, press/selection states, menu disclosure, spring motion, scroll-edge effect, focus and dismissal. Do not overlay extra React Native feedback or hardcode native physics.
4. Use genuine linked native DatePicker/MultiDatePicker for calendar tasks. Do not restore handcrafted day strips, custom selected-date lenses, old wheel pickers, or historically proposed blue fills.
5. Investigate Header/Shell, modal, native/JS feedback, keyboard and fixed Host dimensions as unresolved ownership risks; cleanup does not mean these P1 defects are fixed.
6. Verify dark/light, Reduce Transparency/Motion, VoiceOver and variable text sizes on actual device build, separately from source and JS bundle checks.

## Output

Canonical source owners, supported Apple/Expo APIs, retained feature contracts, and precise unexecuted native gate list.

## Acceptance

No synthetic native glass, no duplicate gesture/selection state and no claim of Xcode/device/user visual approval without evidence.

## Recovery

Keep the existing feature workflow intact and document native-build dependency when a bridge or system API cannot be validated.

## Anti-pattern

Copying an old five-tab or detached-plus design, recreating fallback glass physics, forced native radii/timing or treating a mockup as iOS runtime.

## Example

Use the existing iOS system tab trigger for Plus instead of rendering a separate RN GlassView button over the bar.
