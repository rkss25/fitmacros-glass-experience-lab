---
name: design-system-and-visual-craft
description: "Use when adding tokens, components, typography, icons, motion or reviewing consistency."
---

> **2026-10-24 ACTIVE LAB CORRECTIONS:** See docs/OCT24_CONTROLLED_CORRECTIONS.md. This later bounded contract supersedes conflicting historical instructions. Implementation candidate requires user visual sign-off; do not infer approval from GitHub or Vercel status.

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

## HISTORICAL 23 OCT — EARLIER DISCUSSION-ONLY GATE (SUPERSEDED BY AUTHORIZED IMPLEMENTATION TICKET)
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md FIRST; it SUPERSEDES older conflicting "latest" material text. The previous session authorized documentation only; the later user implementation ticket now authorizes this bounded correction. Complaint/screenshot/discussion/handoff is NOT approval to change UI or source. Discuss design first, then require explicit, newly granted named-scope implementation approval before code. User REJECTED generic button SHRINK, dull card fill, thick stacked translucent glass rims and always-glass period highlighter. APPROVED/PROTECT solid-green accent rim; flat date range and metric period TRACK; bottom-nav AND metric highlighters flat at rest everywhere, web/PWA/Android flat during slides, genuine eligible native iOS Liquid Glass only in motion. Card #FBFCFD, premium specular fallback and iOS-inspired elastic motion are LOCKED; numeric tuning/visual QA remain pending. Baseline app SHA e67880ca9afa0ebef2bc29ad816552ed949f4f81, browser 80 pass/4 fail/17 skip; Vercel READY not visually approved, native visual QA NOT TESTED. Workflow A guarded direct main on approved scope only; never fitmacros-prod. .agents/.claude mirrors byte identical.

SPECIALIST: Approved correction: ordinary matte cards #FBFCFD on #EEF0F1 canvas. Audit all hardcoded cards and keep flat tracks/input treatments independent. Treat card tokens separately from Liquid Glass. No more decorative outlines.

# design-system-and-visual-craft

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Build only FloatingModal and FixedModal public presentation components, plus separate FullscreenCamera; share backdrop, stack, focus and gesture infrastructure. Floating uses frosted genuine iOS glass/fallback with subtle shiny edge; Fixed is calm full-width neutral sheet; solid Check/date selections need directional shiny rim but no thick border, shadow or halo. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. **Source migration candidate implemented 22 October; browser/native/user acceptance remains pending;** `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` for any UI/material/motion changes. Share one semantic glass renderer with true iOS effects and native motion, clean web/PWA/Android approximations, no glow/shadow/rings, solid cards. Remove bottom blur-fade and strengthen calibrated gradual top blur during the next authorized UI correction. **WORKFLOW_A_STRICT_DIRECT_MAIN** remains the development/release workflow; native PASS needs real runtime evidence.

## Trigger
Use when adding tokens, components, typography, icons, motion or reviewing consistency.

## Prerequisites
Obtain approved product tasks and current base primitives; check HIG and contrast.

## Procedure
1. Define few semantic colors, type scales, spacing intervals, widths and focus/touch thresholds in `src/ui/` once app exists.
2. Build accessible primitives with disabled/loading/error variants, system safe-area and text-scale support.
3. Validate rendering in desktop/mobile web plus native evidence; compare real screenshots and fix alignment/density drift.
4. Use reduced-motion path and avoid duplicate CSS/native versions without reason.

## Output
Reusable accessible source primitives, measured visual review and token decisions.

## Acceptance
No decorative dashboard bloat; controls look and behave coherently across screens.

## Recovery
Isolate offending token/component change and visual-regression test.

## Anti-pattern
No giant UI kit by default, gratuitous gradient, blurred content overlay or imagery filler.

## Example
FormField shows label, input, error and focus in compact mobile and spacious desktop.

## 2026-10-24 Settings and Appearance Lab checkpoint
See docs/SETTINGS_APPEARANCE_AND_MORE_2026-10-24.md for approved functionality, navigation, motion, theme tokens and deferred acceptance. Do not reintroduce dead Settings navigation or a fake dark-only preview.

## 2026-10-24 Dark and detail visual correction
See docs/GLASS_VISUAL_CORRECTIVE_2026-10-24.md for the scoped neutral Dark palette, shared header action lifecycle, no Share toast, and refined detail-card hierarchy. This is the active corrective contract pending user visual acceptance.

## 2026-10-24 FixedModal / Dark semantic refinement
See docs/FIXED_MODAL_ELEVATION_AND_DARK_SEMANTICS_2026-10-24.md for the active scoped material, dismissal and brighter semantic-color contract. User visual sign-off remains pending; prior dark-surface work is preserved.

## 2026-10-24 — Dark material hierarchy corrective checkpoint
See docs/DARK_MODAL_SURFACE_ROLLBACK_2026-10-24.md for the latest approved semantic FixedModal/card roles and exact color rollback; this supersedes earlier broad sheet illumination and bright semantic-color suggestions. Preserve dismissal recovery and all approved motion. User visual sign-off remains pending.

## 2026-10-24: Canonical interaction/theme consistency
The current source of truth is docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. It supersedes conflicting previous guidance: one general accent green, dark neutral navigation selectors, shared pressed feedback, Dark matte-card dimming, no FixedModal top rim, neutral glass halo, direct share with final recovery, theme-aware inputs. Protect navigation motion, Light Mode and app scope. Visual sign-off remains pending.
