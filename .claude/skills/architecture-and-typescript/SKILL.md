---
name: architecture-and-typescript
description: "Use for app scaffold, feature boundaries, typed data models or refactor review."
---

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

## HISTORICAL 23 OCT — EARLIER DISCUSSION-ONLY STOP (SUBSEQUENT NAMED TICKET AUTHORIZED)
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md before historical "latest" texts. Current task is DOCUMENTATION/SKILLS ONLY. NO app, test, config or deployment changes until later explicit named-scope user approval following visual discussion. Rejected: dull gray card fills, stacked artificial neutral-glass rims and streaks, generic shrink-on-press, permanent glass period highlight. Preserve approved green solid-accent rim, flat period track/date-range, flat-at-rest bottom and period selectors with REAL native iOS moving-only GlassView and flat web/PWA/Android throughout. Card #FBFCFD, sharp specular transparent fallback and fluid fallback motion are APPROVED; numeric implementation tuning remains pending. Preserve desktop, diary/date, USDA and Workflow A guarded main; do not edit fitmacros-prod. Current app SHA e67880ca9afa0ebef2bc29ad816552ed949f4f81; browser CI 80 passed/4 failed/17 skipped, user visually rejected, native devices NOT TESTED. Keep mirrored .claude byte identical.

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
