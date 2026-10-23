# Video-Grounded Glass Motion and Food Logs Fixed Detail — Implementation Plan

> **For agentic workers:** Scope is the user's explicitly approved Lab correction, not a new architecture. Workflow A requires ONE reviewed guarded nonforce `main` commit. No worktrees/PRs/Codex/fitmacros-prod.

**Goal:** Correct non-native glass optics and tactile motion using user's two recorded Foodnoms interactions; make Food Logs weekly goal detail a FixedModal; keep existing functions and native iOS intact.

**Architecture:** Reuse `GlassSurface` / `ReflectiveRim`, `usePressPop` as fallback glass growth, `Shell` indicator authority, `FloatingModal` and `FixedModal`, `MealSection` entry actions, and one matte card token. Preserve all nutrition data and state.

**Tech stack:** React Native 0.86, Expo 57, Expo Router, react-native-svg, native Expo GlassView, React Native Animated, Playwright, Node test.

**Spec:** `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md`; existing `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` for unchanged material protection.

## Ordered work / verifications
- [x] Verify latest live Lab SHA and contracts, audit existing source and test failures (old CI: 59/61 application tests; 2 stale selectors/card assertions).
- [x] RED design-contract assertions recorded for glass growth/shine, card pressed fill, period same-card token, fixed weekly modal, context long-press and anchored popup spring.
- [x] Implement neutral specular rim using separate *neutral* SVG gradients, unchanged solid-accent paths and existing native glass capability guards.
- [x] Replace `translateY` fake glass press lift with centered spring growth and shine; keep exact protected accent resting material.
- [x] Add known-destination Back held pill and purposeful native-stack detail route transition; no hardcoded fake history labels.
- [x] Add matte card pressed fill, food entry spotlight context actions and anchored popup scale/translation spring; preserve original tap and menu semantics.
- [x] Change Food Logs GoalWeekSheet from floating to read-only FixedModal; keep existing graph/period/time truth.
- [x] Make metric period track and PeriodNavPill both matte #FBFCFD, with flat selected indicator material and nav 285ms glide plus subtle moving stretch.
- [x] Update stale app/browser expectations and new user-facing browser interaction tests; safe interrupted swipe handling.
- [x] Synchronize normative docs and eight canonical agents / seventeen skills with byte-identical Claude adapters.
- [ ] Run source tests, lint, TypeScript, browser desktop/mobile, export checks in GitHub CI and inspect Vercel SHA after guarded commit. Record failures truthfully; do not claim precommit runtime tests where tooling cannot run them.
- [ ] User visual review of rendered rim/motion/card/tab/fixed detail. Native iOS validation explicitly deferred to later session.

## Review focus
1. Even a 44px X/Back must grow and shine, not translate; exact native iOS GlassView unpainted by fallback overlay.
2. Long-press on entry suppresses normal edit and shows focused snapshot with functional Edit/Delete and reversible context.
3. Weekly Goal detail read-only FixedModal scroll area and top Close never obscure bottom nav; chart/dates remain truthful.
4. Consecutive fast left/right week swipes preserve one selected ISO day and update totals.
5. Selected nav/period material remains flat while moving on web/Android, native eligible iOS clear glass only while moving.

**Release gate:** exact commit SHA, CI source/app/browser outcomes, linked Vercel deployment status, native platform NOT TESTED and USER APPROVAL PENDING reported separately.
