# Glass Lab — Current Handoff (1 November 2026)

**Entry:** `AGENTS.md` → `ACTIVE_ENGINEERING_CONTRACT.md` → `SHARED_UI_EXPERIENCE_CONTRACT.md` → `CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md`. Only current explicit user approvals authorize more changes. Do not copy “CURRENT/LATEST” instructions from historical docs.

**1 November screenshot corrective:** Screenshots showed the old JS month/year chooser on iOS because the custom native module was unavailable, the redundant All Meals command, changing menu anchor while selecting, and oversized compact-task text. The native iOS calendar path now always uses an available system graphical picker: linked MultiDatePicker for multiple dates, Expo UI graphical DatePicker for one date and as the older-binary multi-select fallback with selected-date chips. The dropdown has only real meal categories. Fixed-width SwiftUI menu text keeps its trigger layout stable. Modal/field/Today typography was reduced within its role. Native visual QA is still pending.

**Approved seven-issue recovery:** native compact checked menu (no oversized Button icon); Apple graphical date/month-year selection; identical Copy/Move layout except one-vs-multiple; Total outlined field; fixed bottom-task frame with scroll-to-last-food on expansion; smaller food separator/name/quantity/macros layout; and repository governance cleanup with archived previous contradictory contracts.

**Protected:** one five-position native iOS `NativeTabs`, adaptive glass header, period selectors, FixedModal 90%, Clear Day confirmation, logging/copy/move domain snapshots, library/insights/outlook, existing SDK/dependencies, exact two workflows and zero GitHub Actions.

**QA:** Native `MultiDatePicker` in the custom local Swift module requires a newly compiled and installed iOS binary. The Expo UI graphical DatePicker path uses the already-linked `@expo/ui` native component, but it too requires iPhone verification. Vercel web status cannot prove either native path; device/browser/user acceptance is **NOT TESTED** until observed. Verify full source diff and all pending gates before claiming resolution.

Previous handoff: [historical archive](archive/HANDOFF_PRE_RECOVERY_2026-11-01.md).

## 2 November — Batch 1 corrective handoff (native device gate open)

Starting SHA: `13f67addb488a32822165c41e1d32a65f1b8c07d`. GitHub `main` and the separate release report identify the published SHA; a commit cannot contain its own hash. Only two source-level corrections were authorized/implemented in this increment: selected-state idempotence through the genuine SwiftUI native menu, and refreshing the existing Go to Date draft upon reopening. No glass/header/tab geometry, modal style, or production data was changed.

Physical iPhone QA remains required: single deliberate taps and repeated toggles on Copy Day Source Meals, Copy/Move Destination, menus, 44pt modal actions; reopen Go to Date after externally changing Logs date; navigate during animations, modal open/close, menu selection, scrolling, cancellation and error recovery. If a tap is missed, collect event/hit-test trace at the native host, Pressable, callback and state boundary before changing gesture architecture. Do not claim single-tap reliability fixed without that evidence. Batch 2 fallback polish and Batch 3 cleanup remain separate.

Evidence: isolated pure selection tests 4/4 red→green in the built-in execution container; full repo npm/typecheck/lint/browser/Swift/device tests **NOT TESTED**. Existing stale suite assertions are tracked for Batch 3.

## 2 November — Batch 1 header-lifecycle follow-up

Source baseline before follow-up: `c9e347f0cd97f5c735521ef239df7a86f59ea46b`. Confirmed scrolling re-registration defect is isolated to the shared `ScreenHeader` action subscription in `Shell.tsx`. New `headerRegistrationKey` and stable live callback forwarding prevent one unregister/register cycle per inline callback array identity change. Menu content or share payload changes still publish an updated registration. No native Host geometry, glass behavior or tab navigation is changed. Isolated red/green identity test: 3 expected red failures, then 4/4 green. Repository app tests/typecheck/lint/Swift/physical iPhone/browser and screen-reader evidence still **NOT TESTED**; validate all phases together as authorized. If a tap is missed then, collect native event, RN callback, gesture boundary, and navigation timing evidence before further alterations. Previous concern that `NativeTabs hidden` itself remounts the navigator was overbroad: SDK 58 supports top-level dynamic `NativeTabs hidden`; the warning concerns dynamic individual triggers.

## 2 November — Batch 2 fallback-only follow-up

Pinned source `120a5fa7b972bb5a579111cec6cb471d0de39094`. Repaired fallback UI in shared `Shell.tsx`: no glass-capsule distortion on press (only active glyph grows); manual anchored-in-header popup remains fixed in place while row composition now matches canonical floating token geometry, left-aligned icon/label columns and `MatteAction` dwell. Closing a menu on navigation prevents stale reopen on returning to a prior page. Added `tests/app/fallbackHeaderInteractionPolish.test.ts`. Native iOS `NativeAdaptiveHeader` / `NativeTabs` untouched; other typography roles, data semantics and routes untouched.

Open Batch 2 visual gates: actual narrow/wide web/PWA and Android screenshots, light/dark, pressed/released frames, keyboard/a11y, when the full campaign is authorized at end of phases. Browser/Android/iPhone runtime **NOT TESTED**. Batch 3 should independently assess whether header's manual menu owner can be consolidated with `FloatingModal` without introducing anchor-jump / nested-modal regressions; no speculative migration was made in this visual batch.
