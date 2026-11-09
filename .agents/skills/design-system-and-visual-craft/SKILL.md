---
name: design-system-and-visual-craft
description: "Use when adding tokens, components, typography, icons, motion or reviewing consistency."
---

# Canonical design-system-and-visual-craft skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use when adding tokens, components, typography, icons, motion or reviewing consistency.

## Prerequisites
Obtain approved product tasks and current base primitives; check HIG and contrast.

## Procedure
0. Read `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`; before changes, discuss 1–3 user-identified issues and await approval. Write semantic owner/consumer roles, including compact widget vs reading/chart/form typography and neutral vs accent selection. Never apply blanket font/radius/selection changes or reopen old visual approvals.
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

## Approved global radius contract — 28 October 2026

Reusable roles use canonical `radii` in `src/ui/tokens.ts`: floating =23, floatingInset=6, floatingOption=17, fixedModalTop=34, card=22, panel=24, field=16, innerCard=20, listRow=17, row=13; size-driven pills/circles follow their own geometry. Migrate equivalent consumers and inspect nested curves (parent minus inset), not blanket numeric replacements. The fallback anchored dropdown uses FloatingModal on web/PWA/Android; native iOS selection uses the genuine NativeValueMenu system menu. Visual consistency still requires device and screenshot QA.


## 4 November modal-shell and interaction clarification
Native iOS uses Apple's continuous curve only on FixedModal and FloatingModal outer shells. Cards, field wrappers, selection surfaces and every fallback platform retain circular corners. Modal corner numbers describe shell layout, not permission to alter ordinary content rounding. The fixed sheet aligns to the measured header pill top minus one logical point, clamped below the camera safe area; do not hide the original header. FoodNoms references concern neutral light/dark surface separation only, never the existing fitmacros blue accent.


## 4 November approved glass feedback and modal clearance
All fallback floating GlassControl buttons scale their visible material, icon and bloom together through usePressPop. SUPERSEDED 6–7 November: the older pressed-region-only 44pt growth was rejected. Current accepted fallback behavior scales the ONE entire visible capsule (material, icons, rim, halo and full-surface bloom) at 1.13× for all 1–4 actions; independent 44pt hit targets remain stationary. Native SwiftUI still owns its glass feedback. Supported iOS SwiftUI glass stays system rendered and interactive without synthetic overlays. Modal X/Check side clearance derives from their actual top clearance and outer corner geometry, not unrelated radius/2 padding. Preserve 44pt targets, theme colors and unchanged content semantics. Rendered/device/a11y parity is NOT TESTED until actual evidence exists.

## Screenshot-driven modal header / glass feedback parity — 4 November
Match X/Check **cross-modal** shell clearance: 16pt for both fallback modals; 17pt for both native iOS modal shells, using existing modalHeaderSideInset math and corner limits. When an action dispatch immediately hides its visual feedback, retain the existing usePressPop.runAction dwell rather than layering a second animation owner. Only the fallback capsule's visible material scales; its independent 44pt hitboxes remain stationary. Optical pressed-frame acceptance requires actual screenshot/video evidence.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.
