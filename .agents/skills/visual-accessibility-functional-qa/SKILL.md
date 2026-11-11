---
name: visual-accessibility-functional-qa
description: "Use after UI work or before release, independently from the maker."
---

# Visual / accessibility / functional QA: evidence first

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `docs/QUALITY_GATES.md`, current source and explicit user acceptance. Workflow A is the default; Workflow B requires explicit selection.

## Trigger
After UI work or before release. Independently review if independent tester exists; otherwise label SAME-EXECUTOR.

## Procedure
1. Validate actual data, actions, screens, keyboard/touch, console/a11y noise, focus, dynamic text, safe-area and dark/light. Native Liquid Glass evaluation requires a real iOS build/device.
2. Compare structural/function parity and overall premium brand feeling. **Do not require matching system-native motion or fallback-glass optics**; verify intentional OS differences.
3. Check genuine ordinary animations and tap feedback (fast tap, cancel, scroll, rapid taps), content transitions and reorder. Record sticky overlay/flicker with screenshot/video where available; a source regex cannot prove visual behavior.
4. Preserve functional/domain/security tests and engineering build checks. During exploratory fallback restyling do NOT write new unit/snapshot tests fixing glow/radius/timing. Once user accepts stable design, propose targeted durable automation only when warranted.
5. Report SOURCE, ACTUAL EXECUTED TEST, VERCEL, SWIFT, PHYSICAL IPHONE, ANDROID, BROWSER/PWA, A11Y, USER VISUAL ACCEPTANCE each separately as PASS, FAIL, NOT TESTED or PENDING. No fake second reviewer.

## Output
Repro-based finding register with actual evidence, priority and owner. Do not edit good production logic to satisfy obsolete fallback visual assertions.
