# Glass Rim, Minimum Touch and Scoped Meal Actions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:executing-plans with the explicit user Workflow A exception: exactly ONE guarded direct-main commit, no branches/PRs/worktrees.

**Goal:** Restore the approved sharp neutral glass rim; guarantee perceptible brief-tap feedback; coordinate entire header/nav growth with crisp icons; simplify food entry actions and smooth date widgets.

**Architecture:** Reuse existing shared GlassSurface and solid green rim paths; one `usePressPop` for glass and one `useMattePress` for matte. MealSection uses one shared menu for individual and bulk actions, with existing Copy sheet plus a new compact Move destination sheet. Keep nutrition snapshots and native glass authority intact.

**Tech Stack:** Expo Router, React Native Animated, Expo GlassView, React Native SVG, Node test, Playwright.
**Spec:** `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`.

## Global constraints
- Porcelain content/period fill #FBFCFD, canvas #EEF0F1. Do NOT recolor green solid accent, recompute nutrients, or touch fitmacros-prod.
- Neutral rim one narrow equally bright top/bottom line with halfway corner fade and subtle halo; never gray-blue gradient border.
- Entire header pill grows, selected icon background only shines; entire nav grows subtly, highlighted selection glides/stretches, green + independent.
- Minimum perceptible response for short taps; native iOS system material, native iOS device validation deferred.
- Food hold gives Copy/Move/Delete; meal ellipsis Copy All/Move All/Delete All, no row trash icon/spotlight/helper subtitles.
- Copy keeps original; Move keeps IDs/snapshots; Delete asks confirmation.
- Workflow A one guarded non-force main commit and current Vercel Lab auto-deploy; no precommitted claim of CI success.

## Tasks
### 1. Optical edges and touch clock
**Modify:** `src/ui/GlassSurface.tsx`, `src/ui/usePressPop.ts`; **test:** `tests/app/glassRimGeometry.test.ts`, `tests/app/interactionRefinementContract.test.ts`.
- [x] Reject neutral gray-blue edge gradients, assert protected green path.
- [x] Reuse accent rim geometry with white thin lines, fade corner gradient, preserve soft existing external shadow.
- [x] Put shine under icon/text and add a minimum press response cycle with `runAction()`.
- [ ] Confirm actual rendered small circle and wide pill reflect brightly, without blur.

### 2. Header, nav, period and date widgets
**Modify:** `src/ui/Shell.tsx`, `src/ui/PeriodNavPill.tsx`, `app/metric.tsx`, `src/ui/MetricTile.tsx`; **create:** `src/ui/useMattePress.ts`.
- [x] Header full-pill spring; touched action-localized shine behind icon.
- [x] Nav full-capsule subtle growth, at most 8px outward each side to within ~1px of separate +; keep 285ms glide and selected stretch.
- [x] Flat period controls get small visible press feedback; content tiles get animated dim-and-recover.
- [x] Selected date changes enter widget values via small transition, no data recalculation.
- [ ] Verify touch motion, reduced motion, and router data synchronization in actual mobile/desktop browsers.

### 3. Shared food actions and preserved nutrition
**Modify:** `src/ui/MealSection.tsx`, `app/today.tsx`, `src/domain/mealBulk.ts`; **create:** `src/ui/MealMoveSheet.tsx`; **tests:** `tests/app/mealBulk.test.ts`, `tests/browser/today-revision.spec.ts`, `tests/browser/food-log-five-issues.spec.ts`.
- [x] Remove entry trash icon; expand contained pressed geometry, disable Safari text selection, implement reliable hold gesture.
- [x] Share same animated anchored 3-action menu across food row and meal section.
- [x] Copy one/all via existing copy dates; move one/all to chosen date+meal retaining ID and nutrients; confirm delete.
- [x] Relocate weekly read-only goal modal period navigator above chart while remaining outside chart card to remain visible on mobile.
- [ ] Validate desktop/mobile press/copy/move/delete/date UI and modal placement in browser.

### 4. Governance and release
**Create:** latest binding spec and this plan; **update:** AGENTS, current decisions, handoff, quality gates and canonical 8 agents/17 skills with parity in .claude.
- [x] Prepare normative spec and synchronized policy source/mirrors.
- [ ] Verify exact changed-path manifest and staged source/static tests.
- [ ] One guarded direct-main commit with old SHA comparison.
- [ ] Verify foundation CI, browser, Android build, Vercel exact SHA and report any failures without automatically making an unauthorized second commit.
- [ ] User visual approval; iOS native testing deliberately deferred.

## Review focus
1. Very quick X/Back tap: glass grows/shines BEFORE dismissal instead of being interrupted.
2. Header icon remains crisp as the whole pill scales; only the touched action background brightens.
3. Bottom capsule expands just short of the independent green + and selected indicator continues synchronized glide.
4. Food long hold on Safari produces app Copy/Move/Delete instead of native text selection; Move preserves historical entry snapshots.
5. Small iPhone-sized modal and anchored menu remain accessible without overlapping bottom nav.

**Status:** source staging and static inspection do not prove rendered/native/browser QA. These require GitHub workflow and the user's device review.
