---
name: fitmacros-development-alignment
description: "Lab-specific architecture and scope prerequisite shared by the two unchanged upstream GitHub delivery workflows."
---

# Development alignment — current native iOS Lab

## Authority and provenance

Read AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md and docs/ACTIVE_ENGINEERING_CONTRACT.md first. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical only where it conflicts. Workflow A is the default and Workflow B requires explicit user selection; preserve both exact upstream skills.

## Trigger

Before any feature implementation, bug fix, repository cleanup or governance change.

## Prerequisites

Read docs/dev-rule/engineering-constitution.md, AGENTS.md, docs/ARCHITECTURE.md, docs/IMPLEMENTATION_PRESERVATION_REGISTER.md and relevant .agents/skills; pin current GitHub main.

## Procedure

1. Declare scope, base SHA, canonical owner, all equivalent consumers and protected product functionality.
2. Confirm native iOS-only Expo SDK 58 + React Native and real SwiftUI/UIKit, with shared TypeScript business/domain state. No web/Android/PWA fallback or Vercel work.
3. Search before create: reuse the native tabs, native segmented owner, native calendar modules, logging/provider state and existing action/persistence contracts.
4. For an actual bug, reproduce and trace root cause before editing. Avoid stacked JS/native feedback or parallel modal/list/button renderers.
5. Use Superpowers methodology when accessible; use Context7 for version-matched framework APIs, official Apple documentation for system semantics, and Figma only when a specific approved accessible file/node is provided. State integration unavailability truthfully.
6. Separate source checks from executed TypeScript/lint/tests, Expo iOS JS bundle, CocoaPods, Swift/Xcode, device, a11y and user visual acceptance.
7. Follow one existing upstream release skill: github-direct-main-delivery by default (Workflow A); github-connected-local-delivery only with explicit Workflow B opt-in.

## Output

Pinned baseline, source/consumer map, bounded implementation plan, API/provenance notes and validation gates.

## Acceptance

No parallel owner, invented native API, Figma approval claim, production write, fallback revival or false runtime PASS.

## Recovery

On a failed gate or moved main, stop the unsafe publication and re-pin actual source; retain the exact candidate for investigation.

## Anti-pattern

Importing old Phase 6 'authoritative' fallback or menu geometry requirements, automatically changing workflow, or inventing a second specialist review.

## Example

For a native form inconsistency, map every consumer, verify Expo SDK 58 Host/Picker API, identify the single owner, and test the native result before declaring acceptance.
