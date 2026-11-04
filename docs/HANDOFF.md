# Glass Lab — Recovery implementation handoff

**Date:** 4 November 2026. **Repo:** `rkss25/fitmacros-glass-experience-lab`, `main`. **Workflow A** is default and **Workflow B** only on explicit request. Pin latest live `main` at the next session: never substitute a historical ZIP or remembered SHA.

## Required reading order

1. `AGENTS.md` and `docs/ACTIVE_ENGINEERING_CONTRACT.md`.
2. `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/QUALITY_GATES.md`.
3. `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, and `docs/RECOVERY_REPOSITORY_AUDIT_2026-11-02.md`.
4. Relevant canonical `.agents/skills/` and actual files at the pinned GitHub SHA.

## Implementation completed / source handoff

- Batch 1: native Toggle desired-state forwarding, consistent Copy/Move/Copy Day selection, Go to Date draft refresh; shared header menu registration stabilized on semantic changes only.
- Batch 2: fallback glass header no longer distorts on press, fixed-alignment contextual menu rows, canonical matte feedback and route-change dismissal.
- Batch 3: corrected superseded assertions and stale mutation fixtures, added current ownership checks, updated active parity validator, consolidated four active state/decision/handoff/ledger documents. No UX redesign, native iOS glass/tab code modification, domain or dependency change was authorized.
- Exact Batch 3 audit baseline is `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3`. The final published SHA appears in the release response and must be reverified from GitHub.

## Consolidated campaign: not yet accepted

The user requested **one validation campaign after all phases**, not after every commit. Run source/governance/typecheck/lint/app-test/web-build and applicable browser/device checks in a real environment; distinguish each output and failures. Never mark a suite passed because a GitHub diff or Vercel web deployment succeeded.

Native: repeated single deliberate taps, all page-header menus, native five tabs and + return sequence, Copy Day source filtering, Copy/Move destination Toggle, Go to Date reopening, graphical OS month/year, task sheet expansion and dismissal, repeated rapid interactions, interrupted gesture, day deletion/confirmation, VoiceOver and safe areas, light/dark/reduced motion/transparency.

Fallback: desktop/mobile web, installed PWA, Android; compare capsule dimensions/press-release frames, contextual popup row icon/label alignment and anchoring, keyboard/focus, shared menu dwell, date/meal filtering, scrolled header, fixed/bottom-task sheet geometry, console and a11y warnings.

## 3 November modal correction

User-directed override supersedes the old four-task FloatingModal rule: Copy Food/Meal, Move Food/Meal and Copy Day move into the shared header-aligned `FixedModal`, whose top is 1 point above the header capsule but at least safeTop +8. Go to Date alone remains in a large floating `calendar` variant; it fits its X/title/Check + graphical calendar + Today content without a vertical scroll or arbitrary 76%-viewport height. FixedModal owns Total disclosure auto-scroll. Native calendar, selection, original nutrition, idempotent Toggle and submission gate remain unchanged.

3 November clarification: the approved FoodNoms reference is for **theme surface colors**, not orange accent. Light canvas `#F2F2F6`, white cards, dark black canvas, charcoal `#1C1C1D` cards and raised `#2C2C2D` modal cards; fitmacros original blue accent `#007AFF`/`#0A84FF` and all nutrient colors stay unchanged. Native iOS FloatingModal/FixedModal shells use Apple continuous corners; cards/wrappers and fallback all use circular corners. FixedModal no longer conceals or disables the underlying header; its position covers the mounted header geometrically. Left/right 44pt controls share symmetric edge clearance. Validate iPhone date/month-year, Copy/Move selections, calendar/modal height/dismissal, expandable food details and nested menu anchors, and browser/PWA/Android equivalents separately.

## 3 November responsive validation targets

- Confirm native actual `fixedModalTop` against real iPhone safeTop and header pill, including Dynamic Island, older notch, rotation and keyboard. Verify no header flicker, no tab occlusion, no modal button clipped within curved edges, scroll under keyboard, and dismiss recovery.
- Confirm iOS-only modal continuous corner rendering against every standard circular card/control, and confirm Android/PWA/web circular corner parity.
- Verify colors under both themes, including white/black separation, sheet/card layering, original blue accent, nutrient semantics, native glass transparency and accessibility contrast. TypeScript/lint/web build evidence does not prove these visual/native gates.

## Open risks and recovery rule

SwiftUI hit-testing, UIKit interruptions/overlay ownership and any remaining first-tap failures **require physical-device tracing** before gesture implementation is changed. The fallback header popup remains a deliberate persistent-overlay role rather than an unsafe forced migration into `FloatingModal`; test its anchoring before consolidation. Other historically unused owners are inventoried but not deleted without import/test evidence.

If a final gate fails: reproduce on the same platform, identify the concrete owner, fix with a bounded regression test, publish via the selected safe workflow and repeat the failed gate. No unapproved visual drift, no changes to `fitmacros-prod`.

Historical sequence remains in Git history and [archived handoff](archive/HANDOFF_PRE_RECOVERY_2026-11-01.md), not this active handoff.

## Consolidated campaign build recovery finding

Vercel `dpl_ASSqrqRJAR16Swho2gwhQuCtMf1p` (Batch 3 `89fa1c8`) failed TypeScript compilation because a historical-source-test correction used undeclared `src`; Batch 2 deployment `dpl_6PeGfMp3pnCCmyHBqMv4cjdbUfsd` (`1a4f8c4`) failed ESLint's `react-hooks/set-state-in-effect` in persistent fallback popup route cleanup. Both error lines were verified in actual Vercel logs, and both are corrected in the current validation follow-up. Check the next exact SHA's build separately; do not relabel native/device/browser/actual test suite PASS without evidence.


## 4 November corrective recovery / next runtime acceptance
The user approved the consolidated audit-based implementation. The candidate repairs fallback stale actions during capsule width animation, isolates the native header host from unrelated scroll redraws, uses measured header layout to position FixedModal (with safe fallback), and prevents long-press preview expansion on modal X/Check controls. Approved corner roles, FoodNoms neutral surface palette and fitmacros blue accent are protected; an obsolete 90%-height assertion has been corrected. Follow Workflow A for one bounded Git-object delivery and verify its exact published SHA and Vercel status.
**Device acceptance pending:** iPhone first-tap reliability on SwiftUI header menus and modal buttons; rendered 1-to-4 and 4-to-1 fallback transitions on mobile web and Android; header measurement under Dynamic Island/notch, rotation, keyboard and Dynamic Type; modal corner continuity, light/dark theme, native system month/year and Toggle selection. Browser, Swift, Android, PWA, accessibility and user gates are NOT TESTED until executed. Any remaining native gesture interception requires physical-device evidence and a subsequent bounded fix.

## 4 November — narrow corrective handoff and acceptance
- Baseline: `3bdfa4a9bca2dccc272839364336b47de0206a2d`. The follow-up targets two confirmed roots: FixedModal's 20pt horizontal versus 12pt top clearance on fallback, and the header's icon-only scale despite full-control GlassControl feedback.
- Shared mathematical inset now derives from actual row height, 44pt button size, calendar top padding and a curved-shell safety bound; FixedModal and Go to Date use it without altering shell curves or measured top. Fallback action region, glyph and bloom grow/settle through the existing usePressPop while shared capsule bounds remain stable. Native SwiftUI interactive glass is unchanged, as are the current-route and memoized header recovery, native dates, 5 tabs, blue accent and domain behavior.
- Validate real rendered X/Check top-versus-side gaps in light/dark, 320–430pt safe-area devices, large text and desktop. Film slow press/release and rapid taps for standalone GlassControl against fallback pill; verify disabled, interrupted, reduced-motion and first-tap reliability. Native Swift compile and physical iPhone Liquid Glass interactions, Android, PWA, browser and user visual acceptance remain NOT TESTED without executed evidence. Only mark Vercel READY after the published SHA is confirmed in actual Vercel records.
- Next maintainer must verify current main SHA, run the listed npm suite in a real checkout if available, and record actual device evidence. Do not silently treat source-level checks as visual acceptance, change Workflow A, or touch fitmacros-prod.

## Vercel failure recovery — 4 November
- SHA `81578085e20eec45213200b1daef81a1bd28ca39` published successfully to GitHub, but its associated Vercel production build `dpl_3d9VYwKoMtsvRGZ4vcC8BsFPj4ck` failed during TypeScript because `headerSideInset` was initialized before its `headerHeight` / `headerActionSize` dependencies. Error TS2448/TS2454 at `ModalPresentation.tsx:288`. Lint and web bundle were not reached.
- A new bounded direct-main fix reorders those declarations and adds a source regression gate. Verify the next deployment with the new commit SHA and check its actual Vercel state. Prior failed deploy cannot be described as READY; device/browser/visual/a11y remains NOT TESTED.

## 4 November — current visual regression follow-up
- User screenshots IMG_6677 / IMG_6678 (iPhone web) on READY build d629bd9b confirm the earlier 12pt FixedModal vs 20pt FloatingModal button-clearance disparity; user also reports that single floating buttons/header-pill feedback is no longer visible. The source exposed an immediate header handle(action), versus GlassControl's queued runAction, and a 1.05 header region scale cap (versus 1.13 for standalone glass). Source evidence alone cannot prove animated-frame parity.
- Current correction unifies visible clearance to 16pt on both fallback shells and 17pt on both native shells. The fixed header row remains 68pt fallback / 78pt native, with 8pt / 0pt internal top adjustment. The floating calendar header stays 60pt high and preserves its external 12pt top padding, with 8pt / 6pt internal bottom adjustment. The mathematically derived offsets match 16pt fallback / 17pt native control clearance without changing either modal's height or content position; measured cover top, safe-area clamp and 44pt hitboxes stay fixed. Fallback header uses runAction, full action-region pop and a single-capsule glass bloom for one-action mode; native SwiftUI remains untouched.
- **Next acceptance:** Compare real pressed, held, released, consecutive rapid-tap frames for the Logs multi pill, Insights single pill, Edit Goals X/Check, Go to Date X/Check in web light/dark and supported iOS. Inspect top/side clearance, clipped curves, touch success, motion settle, Dynamic Type and accessibility. Do not mark rendered/device/user gates PASS from Vercel READY alone. Confirm GitHub published SHA and linked Vercel per exact commit.

- **Interaction detail:** Shared 190ms fallback press dwell is sourced from interactionMotion and passed to GlassControl / fallback header. usePressPop keeps genuine native iOS system actions immediate, but applies fallback timing when native glass is unavailable or transparency is reduced. Header callbacks check their pressed route on delayed dispatch to preserve current-route recovery. Physical-device/a11y and motion recordings remain NOT TESTED.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.
