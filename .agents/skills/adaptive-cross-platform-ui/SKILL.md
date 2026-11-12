---
name: adaptive-cross-platform-ui
description: "Use for any destination on desktop, mobile browser, PWA, iOS or Android."
---

# Adaptive cross-platform UI: one premium experience

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `AGENTS.md`, active engineering/shared UX. Workflow A is the default; Workflow B requires explicit user selection.

## Trigger
Any desktop web, mobile browser, PWA, Android or native iOS surface.

## Procedure
1. Pin actual source and map screen structure, action/data callbacks, typography/color/spacing semantics and platform consumers.
2. Preserve SAME premium fitmacros identity and five-slot native iOS navigation (Logs/Insights/+/Outlook/Library) with equivalent reachable destinations on fallback.
3. Share useful ordinary screen/data transitions, chart motion, expand/collapse, regular tap feedback and selection/reorder behavior; keep functional state identical.
4. Let iOS-native components own native menus/lists/sheets/pickers/system Liquid Glass and interactions. Use polished fallback components appropriate to pointer/touch/platform; never fake Apple glass optics or lock glass timing.
5. Treat floating contextual menus and grouped page lists as different semantic roles. Do not force identical pixels or bad component sharing.
6. Check responsive layout, keyboard, focus, safe areas and controls in real viewports/devices where available. Report NOT TESTED otherwise.

## Output
Role/consumer/platform map, purposeful differences and genuine rendered evidence. No permanent experimental visual style tests before user acceptance.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 5 interaction reliability integration — 12 November 2026
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its five transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

