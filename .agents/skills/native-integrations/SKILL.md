---
name: native-integrations
description: "Use when implementing camera, barcode decoding, HealthKit/Health Connect, IAP or native permissions."
---

## CURRENT APPROVED GLASS / CARDS / MOTION — SINGLE AUTHORITY (23 OCT 2026)
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

# native-integrations

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Native iOS modal motion and Liquid Glass require actual supported runtime proof, not a web build. Only one separate dedicated FullscreenCamera for photo/barcode/media, no camera inside Floating/Fixed geometry. Preserve native permissions, safe-area, VoiceOver, reduced motion and unverified status. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. Current task is docs/skills only, not migrated UI; `WORKFLOW_A_STRICT_DIRECT_MAIN` stays in effect.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for any UI/material/motion changes. Native Liquid Glass and interaction/motion require supported API/runtime validation; guard GlassView/GlassContainer, Reduce Motion/Transparency and real device evidence. Remove bottom blur-fade and strengthen calibrated gradual top blur during the next authorized UI correction. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains the development/release workflow; native PASS needs real runtime evidence.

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

## 22 October 2026 — Lab internal-installation acceptance
Maintain `app.fitmacros.lab` separate from production on both platforms. EAS `preview` iOS requires authenticated project linkage, real Apple Developer signing and registered actual iPhone. Android `preview` requests directly installable APK, and the Lab GitHub Actions Android build must verify actual APK signing and expose an artifact before declaring it available. A successful cloud build alone is not device PASS. Collect cold-start/persistence, camera permission, photo picker, barcode, background/resume, accessibility, Liquid Glass (iOS) and Android fallback evidence per installed device. Never invent an IPA/APK, EAS project ID, build URL or device QA result.
