# fitmacros Lab — User-Approved Video-Grounded Motion & Goal-Detail Correction

**Date:** 23 October 2026; **scope:** only `rkss25/fitmacros-glass-experience-lab`. No production or native iOS runtime changes outside this Lab.  
**Authority:** This is the latest approved corrective scope and **amends** `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md`. It supersedes contrary earlier phrases about generic "no scaling", position-lift motion, fixed-modal Food Logs goal details and `#F6F7F8` period tracks. It does **not** supersede successful green-accent rim protection, native iOS materials or state/domain contracts.

## Actual motion reference and decisions

The user supplied two real Foodnoms screen recordings in the chat on 23 October (about 101.6 sec and 19.5 sec), and before them screenshots of native ChatGPT Back pressed/expanded states. The originals are **conversation attachments**, not repository files; a future engineer must not invent a video path or pretend to have played them. They are the visual/motion reference, NOT permission to copy Foodnoms' branding or functionality.

- **Fallback floating glass** (web/PWA/Android and native iOS without available native glass): the glass grows **around its center**, visibly gains shine/light-catching depth and rebounds gently to rest. **Never move the button vertically** as a stand-in for liquid feedback. A small physical scale increase is now explicitly approved FOR GLASS CONTROLS; prior rejection concerned blanket SHRINK-on-tap on every Pressable, not appropriate intentional glass expansion.
- **Supported native iOS:** use actual system `GlassView`, `GlassContainer` and native interaction optics; do not place extra SVG shine over it or claim Safari is native glass. Native runtime/device tests are **DEFERRED at user's explicit request** until source corrections are completed. Reduced motion/transparency respected.
- **Back held:** grow from circle into an informative pill showing an **accurate originating destination** where known. Normal tap navigates back; a hold reveals info before release. No fake route label when origin unknown. Close/X should bloom on touch before or alongside the modal transition, without arbitrary global delays.
- **Matte content cards:** remain #FBFCFD on #EEF0F1; on PRESS dim their OWN surface then restore, no glass rim, decorative squeeze or bounce. Apply to goal and Insights widget tiles and individual food rows.
- **Food entry long hold:** raise/focus a representation of the chosen logged snapshot, dim surrounding content only for the spotlight context, and offer actual existing Edit and Delete functionality; simple tap still opens the normal Food Details editor. This is a narrow explicitly approved exception to floating-modal non-dimming behavior. Ordinary ellipsis menus and delete confirmations still NEVER dim the screen.
- **Anchored More menu:** material grows out of the trigger with a restrained vertical spring and slight scale expansion/overshoot; only the MENU moves/settles, not the button being shoved upward. Its positioning still flips to avoid bottom nav.
- **Bottom nav:** existing 285 ms positional glide protected; silver-gray highlighter lightly stretches while traveling and recovers. Its FILL stays FLAT on web/PWA/Android all the time, and genuine native clear glass appears only while sliding on eligible iOS. Weekly/Monthly/Yearly selected indicator follows the same material rule.
- **Page/sheet navigation:** native-like coordinated transitions; retain route behavior and selected data, explicit FixedModal bottom-sheet transition, no unwanted animations on ordinary static content.
- **Period tab TRACK and date-range PeriodNavPill:** both are ordinary matte CARD material #FBFCFD, not glass and not the historical dull #F6F7F8. The flat silver-gray ACTIVE tab selection is a different material.
- **Food Logs daily-goal detailed view** (`src/ui/GoalWeekSheet.tsx`, opened by tapping daily goal tiles) MUST be **FixedModal**, not the formerly too-large `FloatingModal` overlapping the bottom nav. Preserve the seven-day data, nutrient snapshot semantics, four-part meal legend, target/goal line, chart, navigation pill outside chart, weekday selection, and read-only presentation with Close; no fake Save. `FoodDetailsSheet` already uses FixedModal and must remain separate.
- **Green solid-accent controls:** the existing successful luminous rim/fill/geometry remain unmodified and serve as optical quality reference. Their press may grow in a controlled way without repainting the approved green accent.

## Exact ownership

`GlassSurface.tsx` owns fallback edge material, shine and GlassControl; `usePressPop.ts` owns GLASS-ONLY growth/recovery and no `translateY`; `Shell.tsx` owns bottom-nav highlighter morph and grouped action pill; `PageHeader.tsx` owns optional real Back destination preview; `ModalPresentation.tsx` owns menu entrance spring and Fixed/Floating taxonomy with the context spotlight exception; `MealSection.tsx` owns food entry long-press actions; `MetricTile.tsx` owns matte pressed fill; `tokens.ts`, `app/metric.tsx`, `PeriodNavPill.tsx` own matte period controls; `GoalWeekSheet.tsx` owns fixed read-only weekly goal sheet; `DayCarousel.tsx` owns selected day authority and interrupted swipe handling.

## QA and completion rules

- Browser/desktop and mobile must validate real press/long hold, modal/tooltip, touch origin and nested scroll/placement, calendar swipe both directions, year/month/week selector, widget manager, food edit/delete/copy, reduced motion and accessibility, chart, USDA/data integrity.
- Test for bright specular rather than uniformly gray outlined glass at small and large geometry. Compare to untouched successful accent reference. Snapshots/video from rendered target platform are necessary to establish visual quality.
- Existing previously discovered browser issue: computed zero-shadow serializes differently, calendar return swipe may miss when animation still active, Widget Manager may suffer transient click interception; do not conceal failures or relabel failed cases.
- Workflow A: guard latest GitHub `main` SHA, one coherent direct-main commit only after source checks, existing Lab Vercel pipeline. If tests fail postpublish, report exact gate; do not fabricate a pass or make an unrelated emergency second commit.
- **Native iOS formal validation deferred by user**; preserve hooks and capability guards but mark it NOT TESTED. Android native rendering also requires separate evidence. Vercel READY is not user visual acceptance.
- No code, billing, Firebase rules, production `fitmacros-prod`, dataset, targets, logging semantics or new business logic outside approved scope.

**This document records the new implementation target, not proof of successful visual or device validation.**
