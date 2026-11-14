---
name: visual-accessibility-functional-qa
description: "Use to verify iOS function, visual consistency, interaction ownership, accessibility, and reproducible defects."
---

# Native iOS independent quality review

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## Trigger

Every substantive UI, navigation, native bridge, modal, interaction, functional and accessibility corrective change.

## Prerequisites

Read docs/QUALITY_GATES.md, docs/IMPLEMENTATION_PRESERVATION_REGISTER.md, actual source and real reproduction steps. Distinguish source review by the implementer from a second independent review.

## Procedure

1. Reproduce defects first; capture actual screen, iOS build, selected state, device size, appearance and input sequence where available.
2. Map canonical control owners and all affected consumers; check duplicate press feedback, native/JS gestures, transient overlays, safe areas, clipping, scrolling and keyboard lifecycle.
3. Test protected food and logging paths, Copy/Move/Copy Day, 37 nutrients, data persistence, date integrity, Simulator/PDF, camera/voice and negative/error/cancel cases.
4. Use meaningful domain and regression tests, not unapproved pixel, timing or JSX regex locks for unfinished visuals.
5. Record separately SOURCE VERIFIED, TEST PASSED, IOS BUNDLE PASSED, SWIFT BUILD PASSED, DEVICE TESTED, ACCESSIBILITY VERIFIED and USER VISUALLY APPROVED; only mark a gate that actually ran.
6. For native review, exercise Dynamic Type, VoiceOver, Reduce Motion/Transparency, dark/light, hit targets, rapid taps, focus and gesture cancellation on a real build.

## Output

Severity/owner/reproduction ledger, inspected code and consumers, checks with exact results, and deferred Xcode/iPhone evidence.

## Acceptance

No fabricated visual PASS, no new console/a11y noise in touched scope and no unresolved regression disguised by a screenshot.

## Recovery

Preserve the failing reproduction, isolate the first broken ownership boundary, revert unsafe change and retest.

## Anti-pattern

Calling source assertions a native UI test, checking only a single screen, or signing off on another agent's undocumented claims.

## Example

A pressed row that hides its disclosure chevron needs actual dark/light and tap-state evidence before a shared renderer fix is approved.
