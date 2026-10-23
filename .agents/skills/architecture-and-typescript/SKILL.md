---
name: architecture-and-typescript
description: "Use for app scaffold, feature boundaries, typed data models or refactor review."
---

## 23 OCT 2026 — AUTHORITATIVE UI APPROVAL STOP RULE
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md before historical "latest" texts. Current task is DOCUMENTATION/SKILLS ONLY. NO app, test, config or deployment changes until later explicit named-scope user approval following visual discussion. Rejected: dull gray card fills, stacked artificial neutral-glass rims and streaks, generic shrink-on-press, permanent glass period highlight. Preserve approved green solid-accent rim, flat period track/date-range, flat-at-rest bottom and period selectors with REAL native iOS moving-only GlassView and flat web/PWA/Android throughout. Exact card HEX, transparent optical method and fallback bounce values are pending approval. Preserve desktop, diary/date, USDA and Workflow A guarded main; do not edit fitmacros-prod. Current app SHA e67880ca9afa0ebef2bc29ad816552ed949f4f81; browser CI 80 passed/4 failed/17 skipped, user visually rejected, native devices NOT TESTED. Keep mirrored .claude byte identical.

SPECIALIST: Treat material ownership as one shared system with distinct neutral translucent, solid accent, flat selection and content-card roles. Do not duplicate variant code or render a generic press shrink; any future implementation needs explicit visual approval first.


22 OCT 2026 — NEWEST PROTECTED GLASS LAB CORRECTIVE RULE (supersedes older conflicting text): FloatingModal never dims or globally blurs the screen; anchored menus reserve bottom navigation. FixedModal background dims immediately and ONLY the sheet slides; shared top fade/shrinking title and action slot Check/Share/none. Food Details is editable FixedModal preserving diary ID, food snapshot, servings/weight, meal dropdown, editable date and Check. Nutrient Totals is read-only FixedModal with Share, dropdown, 37 truthful nutrients and same white collapsible category cards. Shared animated disclosure with Reduce Motion; hide chevron for empty meals. Left-aligned floating confirmations with identical neutral selection material and red destructive text. Food Logs popup compact floating; Insights top selected interval/target and top-five Others one-decimal. Preserve Apple native Liquid Glass, 285ms nav glide, USDA/data/target semantics, current architecture/tests. No new features, broad refactor, speculative dead-file removal or fitmacros-prod modification. Workflow A one guarded main commit only after validation; actual user/native/CI/deploy acceptance separate. .claude mirrors .agents exactly.

# architecture-and-typescript

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Exactly two canonical presentation primitives (FloatingModal with center/anchored placement; FixedModal bottom-attached) and a separate FullscreenCamera exception. Reuse one host/gesture/backdrop/focus layer, avoid additional modal subclasses, and migrate old OverlaySheet variants without splitting domain state. Keep typed callbacks and defensive dirty-draft close. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` when relevant. Source migration candidate implemented 22 October (validation and visual review still pending); `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion task. Share one app/domain contract with runtime-specific iOS-native material and platform fallback renderers; no separate app variants or duplicated state. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays active; this documentation change does not modify or verify native running UI.

## Trigger
Use for app scaffold, feature boundaries, typed data models or refactor review.

## Prerequisites
Read `docs/ARCHITECTURE.md`, product contract and affected old production types only as reference.

## Procedure
1. Keep `app/` routes thin; separate feature UI from pure domain, data repository ports and platform adapters.
2. Use strict TypeScript, explicit error/result types, null-vs-zero semantics, deterministic dates and injected clock/IO.
3. Run `npm run validate`; once `app/` exists this triggers lint, type, test, Expo dep check and web build. Add focused contract tests.

## Output
Typed feature/API contract, ADR if needed, actual tests and rollback impact.

## Acceptance
No parallel Brain formulas or circular feature ownership; new platform flows share domain policy.

## Recovery
Revert narrow change, isolate adapter or dependency, add failing reproduction then fix.

## Anti-pattern
No premature microservices, second navigation framework or untested type assertions.

## Example
Target service computes calories once; food log screen only displays its typed view model.
