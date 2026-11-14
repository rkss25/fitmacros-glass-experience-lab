---
name: adaptive-cross-platform-ui
description: "Legacy-named skill now governing native iOS integration boundaries and deferred-platform isolation."
---

# Native iOS platform integration — historical skill name

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## Trigger

Expo Router, React Native/SwiftUI integration, safe-area adaptation, platform extension and shared-state consumer changes.

## Prerequisites

Read docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md, docs/ARCHITECTURE.md and the actual platform-specific source files. Web, Android and PWA are deliberately deferred; this skill name does not authorize fallback work.

## Procedure

1. Keep native iOS as the only execution target; preserve Expo SDK 58/React Native plus SwiftUI/UIKit and shared TypeScript business logic.
2. Resolve iOS-native owners through .ios.tsx and Expo local module registration. Keep necessary type-only generic companions without reintroducing active cross-platform visual fallbacks.
3. Maintain Logs / Insights / Library and a separate prominent Plus; retain Outlook redirect compatibility and Simulator within Insights.
4. Preserve source state, dates, storage, actions, disabled states, deep links and correct layout ownership across all current iOS consumers.
5. Review iPhone safe areas, keyboard, text scaling, native Host intrinsic sizes, and event/gesture arbitration; require real device evidence for rendering.
6. Never implement web/Android, preview deployment, fallback style or cross-platform parity as part of an iOS ticket.

## Output

iOS host/owner/consumer map and a source-versus-native acceptance register.

## Acceptance

One interaction owner per role, preserved domain behavior, no new fallback UI and accurate platform-specific evidence.

## Recovery

If native linking is unavailable, preserve source contracts and report the Xcode/Pod blocker rather than inventing an Android or web replacement.

## Anti-pattern

Using a fallback layout as the iOS design authority or duplicating Apple selection/press animations in React Native.

## Example

A .ios.tsx DatePicker receives the same ISO date callback as existing logging state; simulator and device tests remain separate.
