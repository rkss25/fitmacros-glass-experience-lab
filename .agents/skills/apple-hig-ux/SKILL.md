---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---

# Apple HIG and UX: native defaults first

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` and latest explicit user decision. Workflow A is default; Workflow B requires explicit selection.

## Trigger
Native Apple interface hierarchy, menus/lists/controls, navigation, modals, interaction flow.

## Procedure
1. Read the current Apple HIG and Expo UI SDK-version documentation. Prefer SwiftUI/UIKit standard components and system-provided material, animation, feedback, gestures, focus and dismissal. Build custom native controls only when genuinely required.
2. Protect functional structure and user-approved fitmacros branding. Use standard menus for tap actions, context menus for long press, proper lists/sections for page content, native date selection and sheets where available. Avoid superficial home-built Liquid Glass.
3. Maintain the same premium information hierarchy/regular product motion and feature outcomes on non-iOS platforms without demanding iOS glass pixels or physics.
4. Check native keyboard, VoiceOver, dynamic type, safe areas, Reduce Motion/Transparency and first-tap reliability on actual hardware or label unverified.

## Output
Source-backed native API owner/limitation matrix and actual device evidence; no experimental fallback visual lock tests.

## Fitmacros-specific iPhone feedback (11 Nov 2026)
The native List default label-indented separator is an Apple convention, not an immutable fitmacros requirement: use supported SwiftUI `alignmentGuide('listRowSeparatorLeading',0)` where the reviewed grouped-list contour needs full-width internal separators, while keeping Apple List semantics. Reuse approved existing Lucide icons via supported `RNHostView` rather than inventing unrelated SF Symbols for Library; confirm actual Menu-item rendering on hardware because system menus constrain custom content. A native Menu retains Apple's native feedback—do not simulate an RN delayed/glass press layer inside it. Disclosure headers have no painted pressed fill, and Widget Manager categories open expanded by default. Verify against actual iPhone screenshots and interaction recordings, not an appeal to the HIG alone.
