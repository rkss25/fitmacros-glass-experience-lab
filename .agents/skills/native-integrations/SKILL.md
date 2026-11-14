---
name: native-integrations
description: "Use when implementing camera, barcode decoding, HealthKit/Health Connect, IAP or native permissions."
---

> **14 NOV 2026 NATIVE ENGINEERING SOURCE CHECKPOINT:** Always re-pin and record the actual current GitHub main before each review. iOS-only `app.json` and missing calendar podspec are corrected at source; `ios:prepare` must prove CocoaPods linkage. Do not conflate CocoaPods syntax with Swift/Xcode compilation, or source inspection with iPhone UI. Shell, native toolbar, modals, GlassControl interaction ownership and device/a11y remain unresolved. Historical web/Android custom-control rules are not active. [Current classified issue register](../../../docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).


> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical native-integrations skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use when implementing camera, barcode decoding, HealthKit/Health Connect, IAP or native permissions.

## Prerequisites
Native dev build and device/simulator required for PASS; original Health specification controls imported metrics.

## Procedure
1. Define typed platform adapter and supported permission-denied/restricted/unavailable states.
2. Use HealthKit/Health Connect read-only for steps/workouts/duration/active energy/weight; weight becomes check-in observation.
3. Isolate camera/billing/provider bridges and never call native-only module unguarded on web.
4. Capture actual development build, permission flow, foreground/background and native device logs.

## Output
Platform config, permission contract, real device evidence and limitations.

## Acceptance
No misleading PASS if only web build; no extra Health imports or paid provider changes.

## Recovery
Feature-detect native unavailable, surface graceful fallback and log exact simulator blocker.

## Anti-pattern
No production entitlements, unsupported Expo Go assumptions or premature store release.

## Example
Android deny Health Connect still permits manual food logging and Burn estimate display.
