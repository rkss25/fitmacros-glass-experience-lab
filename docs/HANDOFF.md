# Glass Lab — Recovery implementation handoff

**Date:** 2 November 2026. **Repo:** `rkss25/fitmacros-glass-experience-lab`, `main`. **Workflow A** is default and **Workflow B** only on explicit request. Pin latest live `main` at the next session: never substitute a historical ZIP or remembered SHA.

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

User-directed override supersedes the old four-task FloatingModal rule: Copy Food/Meal, Move Food/Meal and Copy Day move into existing `FixedModal` at 90% viewport height. Go to Date alone remains in a large floating `calendar` variant; it fits its X/title/Check + graphical calendar + Today content without a vertical scroll or arbitrary 76%-viewport height. FixedModal owns Total disclosure auto-scroll. Native calendar, selection, original nutrition, idempotent Toggle and submission gate remain unchanged.

The screenshots suggest a FoodNoms-referenced light/dark palette (pale cool-gray/white, near-black/charcoal, warm orange) but **actual colors remain pending separate palette approval**; no `tokens.ts` or `appearance.tsx` changes occur here. Validate iPhone date/month-year, Copy/Move selections, calendar/modal height/dismissal, expandable food details and nested menu anchors, and browser/PWA/Android equivalents separately.

## Open risks and recovery rule

SwiftUI hit-testing, UIKit interruptions/overlay ownership and any remaining first-tap failures **require physical-device tracing** before gesture implementation is changed. The fallback header popup remains a deliberate persistent-overlay role rather than an unsafe forced migration into `FloatingModal`; test its anchoring before consolidation. Other historically unused owners are inventoried but not deleted without import/test evidence.

If a final gate fails: reproduce on the same platform, identify the concrete owner, fix with a bounded regression test, publish via the selected safe workflow and repeat the failed gate. No unapproved visual drift, no changes to `fitmacros-prod`.

Historical sequence remains in Git history and [archived handoff](archive/HANDOFF_PRE_RECOVERY_2026-11-01.md), not this active handoff.

## Consolidated campaign build recovery finding

Vercel `dpl_ASSqrqRJAR16Swho2gwhQuCtMf1p` (Batch 3 `89fa1c8`) failed TypeScript compilation because a historical-source-test correction used undeclared `src`; Batch 2 deployment `dpl_6PeGfMp3pnCCmyHBqMv4cjdbUfsd` (`1a4f8c4`) failed ESLint's `react-hooks/set-state-in-effect` in persistent fallback popup route cleanup. Both error lines were verified in actual Vercel logs, and both are corrected in the current validation follow-up. Check the next exact SHA's build separately; do not relabel native/device/browser/actual test suite PASS without evidence.
