---
name: native-integrations
description: "Use when implementing camera, barcode decoding, HealthKit/Health Connect, IAP or native permissions."
---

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
