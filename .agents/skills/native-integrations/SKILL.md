---
name: native-integrations
description: "Use for Expo local native modules, SwiftUI/UIKit bridges, camera/voice, native permissions and device-lifecycle integration."
---

# Native integrations — iOS only

## Authority and provenance

Read AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md and docs/ACTIVE_ENGINEERING_CONTRACT.md first. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical only where it conflicts. Workflow A is the default and Workflow B requires explicit user selection; preserve both exact upstream skills.

## Trigger

Changes to iOS native module registration, Swift/ObjC bridge, Podfile/podspec, Apple system control hosts, permissions, camera, speech or native lifecycle.

## Prerequisites

Pin current main and inspect affected app consumer, Expo module.config, podspec, Swift implementation, Podfile.lock and ios:prepare. Verify API signatures against installed Expo SDK 58 via Context7 and official Expo source; consult Apple documentation for SwiftUI/UIKit behavior. Xcode/macOS is required for a native PASS.

## Procedure

1. Build a source-to-native chain: React Native caller, Expo API, autolinking metadata, podspec, Swift class and emitted event contract.
2. Preserve use of local Expo module discovery and actual CocoaPods linking. Do not hand-invent Podfile.lock content or regenerate the tracked ios project without authorization.
3. Use genuine Apple controls for native interaction; keep native material/animation/gesture in SwiftUI/UIKit and shared domain/state in TypeScript.
4. Preserve denied, restricted, canceled, backgrounded and unavailable paths for camera, image picker and voice. Avoid duplicate deliveries or stale async results.
5. Run ios:prepare and Swift/Xcode build only in a suitable macOS environment. Separately check installed development client, permission prompts, recovery and VoiceOver on device.
6. Keep Android, web and fallback implementation deferred. Do not add production entitlements, billing integrations or store release.

## Output

Exact APIs with sources, native module linking trace, affected source list, failure modes and a per-gate verification report.

## Acceptance

No invented API, no Podfile.lock fabrication, no broken business workflow and no native-linking PASS without actual CocoaPods/Xcode evidence.

## Recovery

If native linkage is missing, report the exact unsatisfied pod/module step and preserve feature state; do not replace multi-date behavior with custom RN calendar.

## Anti-pattern

Assuming that an iOS JS bundle or source grep proves native module registration, or treating Android Health Connect as an active iOS task.

## Example

FitmacrosCalendar registration requires expo-module.config.json, a matching .podspec/Swift class, pod install and a successful Xcode build before the native calendar is accepted.
