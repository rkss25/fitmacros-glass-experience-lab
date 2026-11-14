---
name: apple-hig-ux
description: "Use for native iOS navigation, hierarchy, accessibility, picker, form, menu, and presentation decisions."
---

# Apple HIG — iOS system controls

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## Trigger

Any native iOS view, controls, hierarchy, navigation, system sheet, menu, date picker or accessibility change.

## Prerequisites

Read the current Apple design policy, actual iOS owner/consumer source, current Apple Human Interface Guidelines and supported Expo SDK 58 component documentation. Check native capability rather than assuming an API.

## Procedure

1. Prefer system SwiftUI/UIKit Button, Picker, DatePicker/MultiDatePicker, Menu, context menu, List, native navigation and sheets for native system roles.
2. Let Apple own materials, selection, pressed and hover states, geometry, transitions, dismissal and accessibility adaptation. Do not overlay artificial glass, selected-date fills, tweaked system menu indicators or synthetic native springs.
3. Keep fitmacros-specific content, data charts and typed business workflows in their existing shared owners. The native presentation layer need not imitate a deferred fallback renderer.
4. Confirm the one existing native tab owner: Logs / Insights / Library with one separate system-prominent Log Food action. Simulator remains within Insights via the shared native segmented owner.
5. Review placement, hit areas, keyboard, safe areas, Dynamic Type, VoiceOver, dark/light and Reduce Motion/Transparency. Require actual simulator/device evidence for rendered correctness.

## Output

Role/owner decision, supported Apple/Expo API reference, affected consumers and an evidence-based native interaction review.

## Acceptance

No duplicate native/React Native feedback, preserved functionality and evidence-separated source, iOS bundle, Xcode, device, accessibility and user approval statuses.

## Recovery

If a native API or behavior cannot be verified, preserve the working route and document the blocker; do not invent a visual substitute.

## Anti-pattern

Matching a static mockup by overriding Apple-native glass, forcing bespoke picker timing, or declaring UI visually correct from source.

## Example

For month selection, use a real linked Apple date picker; a handcrafted month/year wheel is not an authorized current alternative.
