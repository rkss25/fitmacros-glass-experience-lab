---
name: design-system-and-visual-craft
description: "Use for fitmacros visual consistency, shared product content, component roles, tokens, and approved design references."
---

# Shared visual system — native iOS Lab

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## 14 November Foodnoms-reference recovery

Use the user's ten screenshots and REFERENCE_MAP.md as the primary reference for screen content typography, layout, inset dividers, card proportions, grouped-list anatomy, empty states and sheet hierarchy. `IMG_6736.jpeg` is a **fitmacros** comparison. Implement roles through existing shared owners; do not turn screenshot coordinates into fixed device points or restyle SwiftUI system controls. Preserve fitmacros branding, accent and 37-nutrient semantics. The authoritative screen/source map and native-acceptance limits are recorded in `docs/FOODNOMS_VISUAL_RECOVERY_2026-11-14.md`. A Figma design is design evidence, never proof of running iOS behavior.

## Trigger

Changes to typography, spacing, nutrition colors, component roles, hierarchy, icons, charts or shared visual primitives.

## Prerequisites

Read docs/ARCHITECTURE.md, docs/SHARED_UI_EXPERIENCE_CONTRACT.md, source tokens and all consumers. Identify a specific approved Figma design file or screenshot before claiming design parity; if none is accessible, mark design reference NOT REVIEWED.

## Procedure

1. Preserve branded fitmacros content, nutrition semantics and a consistent information hierarchy. Inspect real source tokens rather than inventing new specifications.
2. Locate the single semantic owner of each role; use shared content components where roles truly match and distinct renderers when the Apple system role differs.
3. Let native iOS controls and Liquid Glass use Apple's automatic appearance and feedback. Do not add custom material layers, separate press animations or manual native control shapes.
4. Distinguish contextual popovers from grouped Settings/Library page rows; they are not interchangeable. Protect hit areas, chevrons, destructive state, loading and cancellation.
5. Compare equivalent consumers, dark/light and text scaling using actual rendered evidence; no premature pixel or hardcoded timing snapshots.
6. When a Figma file is supplied, read the approved nodes through the Figma connector; file or node unavailable means NOT REVIEWED. Apple system behavior overrides static visual approximations.

## Output

Source-to-design provenance, shared role ownership, changes to authoritative tokens and separately measured visual/functional verification.

## Acceptance

No unintended identity change, competing components or feedback. Unreviewed mockups never become new requirements.

## Recovery

Restore the last accepted semantic owner; isolate an inconsistent consumer before changing shared tokens.

## Anti-pattern

One-off color/size fixes, forced custom native buttons, presumed Figma values, or changing every screen to match an unapproved reference.

## Example

Review all consumers of a segmented selector before modifying it; retain the canonical iOS system-native implementation and its existing state contract.
