---
name: visual-accessibility-functional-qa
description: "Use after UI work or before release, independently from the maker."
---

# Canonical visual-accessibility-functional-qa skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use after UI work or before release, independently from the maker.

## Prerequisites
Get the current working-copy source and approved scope; use Playwright, real browser or devices only **if already available**. Follow the user-selected canonical Workflow A (default) or Workflow B (explicit selection) without changing it for QA. Do not install/provision additional browser sandboxes or require a second branch/commit as an optional QA prerequisite.

## Lab two-stage acceptance (20 October 2026)
Before the single direct-main Lab commit, review changed code and use existing desktop/mobile screenshot, functionality, focus, keyboard and console checks where available. Fix **known** serious defects. When runtime tools are unavailable, mark them **NOT TESTED**; do not create branches, detached rehearsal commits or extra browser/sandbox environments. After Vercel, let the user promptly evaluate the actual Lab. Only explicit user feedback can mark **VISUAL ACCEPTED**. Do not confuse BUILDING or READY with user acceptance.

## Procedure
0. Check `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` and the ticket's role/consumer/platform matrix. Require positive and negative visual-parity assertions for selection colors, typography roles, straight list separators, widget/chart dimensions, date labels and intentional glass exceptions. Compare identical fixture state and comparable viewport; never conflate green chart point or calendar day with neutral period tab text. Static checks are not a substitute for rendered native/browser QA.
1. Use existing desktop/mobile viewport or device tooling when available to test navigation, keyboard, focus, touch and scrolling; otherwise record NOT TESTED.
2. Review labels, contrast, dynamic text, reduced motion and safe areas in code; use VoiceOver/TalkBack only with real supported devices.
3. Verify food/target data content, empty/loading/error/pending states and no new console/a11y warnings.
4. Label each platform PASS/FAIL/BLOCKED/NOT TESTED with reproduction/screenshots; return critical fails to maker.

## Output
Independent finding matrix and evidence references, not unverified approval.

## Acceptance
Every critical task functions and no introduced touched-scope visual/accessibility/console regression.

## Recovery
Create concise repro and minimal regression spec; re-run same evidence after correction.

## Anti-pattern
Do not approve actual device/visual quality from source review alone, invent a second agent's signature or delay the selected workflow for an unavailable optional runtime.

## Example
Mobile keyboard opens on food search without covering results or bottom actions.

## Targeted interactive QA hardening — 26 October
A passing snapshot or a matching source regex cannot verify an optical pressed state. For corrections to MatteAction, useMattePress, FlatIconAction, WidgetManager or GlassSurface, manually sample the pressed frame and release frame in light/dark and mobile/desktop viewports where a real browser is available. Verify selected + unselected dropdown options, action menu duplicate planes, widget move/displaced row/rounded clipping/repeated reorder, >= visible restrained centered flat icon growth without pressed fill, glass illumination including solid-accent Continue, reduced motion, focus/disabled, header-action specialization, modal entrance and untouched bottom nav. Run dedicated Playwright pointer-state specs when executable. Report SOURCE VERIFIED, EXECUTED TEST PASSED, BROWSER VERIFIED, NATIVE VERIFIED, DEPLOYMENT READY and USER VISUAL APPROVED separately. Never mark an unrun suite passed.

## Reproduction-first QA instruction — user video 26 October
When a user reports flickering/fluctuation, inspect their real recording at multi-frame (not just still screenshots) and identify distinct pressed, selected, reordered, and modal states. Add a regression reproducing the exact user's screen, not merely a component-presence test. Test Copy Breakfast > Select Meals repeated toggles (stable selected check and no gray retained row after pointer release), More menu interaction, and Widget Manager row crossing (moving row completely opaque, no ghosted labels). Preserve the unmodified bottom nav. No BROWSER VERIFIED claim without actually running the browser tests.

## Ownership parity regression gate — 26 October
Source-level shared component use does not prove shared feedback. Test that a fast widget tap and a fast More/menu/dropdown tap have the SAME perceptible matte dwell and return owner, with no selection/pressed background conflict. Test that navigation or submenu dismissal cannot happen before this canonical dwell. Test header pill optical return independently while More or Notifications remains open, interrupted gesture, Share fast success/cancel/error, sequential taps across icons, and both light/dark and Reduce Motion. Protect no-extra-matte-fill negative cases. Document actual browser/native observations separately from source-level invariants. Acknowledge inspected-but-unmigrated legacy opacity controls without expanding scope. See `docs/FEEDBACK_OWNERSHIP_AUDIT_2026-10-26.md`.

## Final two-mode matte acceptance gate — 26 October
Test opt-in matte controls with the canonical **tap vs selection** distinction: tap command remains visible for minimum 150ms before closing, then releases; selection uses exactly the same material but **persists** while selected and clears immediately on deselect, independent of timers. Copy multi-select rows and Move single-select rows differ by mode, NOT by material. Repeat interactions to detect browser-native tap flash, dual highlights, dark-theme paint mismatch, rapid tap and post-dismiss ghost; preserve keyboard focus. Test More/Copy/Move, neutral confirmations, widgets and exact protected no-feedback cases. Source match, Vercel READY, browser visual execution, native and user signoff are independent.
