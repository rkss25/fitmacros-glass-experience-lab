# 22 October 2026 — Native-iOS-first material and motion corrective implementation

**HISTORICAL SOURCE CHECKPOINT — `TWO_MODAL_TYPES_PLUS_CAMERA` decision is LATER:** The code state documented below predates the user's new [two-type modal contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md). It is not evidence that the new modal taxonomy is already implemented. [Next migration plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md); docs-only update.

**Authority:** [NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md) (binding).  
**Workflow:** WORKFLOW_A_STRICT_DIRECT_MAIN; only `rkss25/fitmacros-glass-experience-lab` `main`; `fitmacros-prod` remains read-only.  
**Stage:** SOURCE IMPLEMENTATION CANDIDATE, not user-accepted visual design or native device verification.

## Corrected material hierarchy

- `src/ui/GlassSurface.tsx` remains the **only canonical shared material renderer**. Runtime checks gate native iOS 26+ GlassView. Its `isInteractive` uses genuine native touch material; accessibility Reduce Transparency substitutes a quiet solid fallback. Mobile Safari, installed web PWA, Android, and desktop get an understated translucent approximation with backdrop filtering where supported, one delicate top reflection, **zero perimeter borders, inset rings, box shadows or glow**. Web and Android Pressable controls use a slight press scale.
- In `src/ui/Shell.tsx`, native iOS's grouped Share/Notifications/Settings use `GlassContainer` of three interactive `GlassView` elements, so compatible iOS can supply native glass motion/grouping; other platforms preserve the one continuous action pill. Navigation retains its one mounted `Animated.Value` and route handler, while the outer shell is genuine iOS glass with web/native fallbacks. The moving selected tab uses the same quiet neutral silver-gray background on fallbacks; labels/icons remain crisp fitmacros green. The always-green Plus button is unchanged.
- `src/ui/NutritionFacts.tsx` gives compact confirmation dialogs a frosted glass background. `src/ui/MealSection.tsx` uses the frosted popup surface for its anchored ellipsis menu. `app/today.tsx` keeps destructive actions inside the glass dialog **solid calm semantic buttons**, not a second pair of ringed glass controls. X/back/check controls retain interactive glass. `src/ui/PeriodNavPill.tsx` and Insights' segmented period selector use quiet material roles.
- `src/ui/DayCarousel.tsx` retains a solid green selected date and gains one restrained upper-edge catchlight. No additional border, custom glow, or redesign.
- Goal cards, food-entry cards, chart cards, and four compact meal mini-cards continue to use `flatCardSurface`, not glass.

## Scrolling and motion

- **REMOVE THE SEPARATE BOTTOM BLUR-FADE**: `Shell` no longer mounts `EdgeBlur edge="bottom"`. Retain floating navigation, content scroll clearance, Plus and safe area.
- **TOP ONLY:** `HeaderChrome` keeps progressive web masks but adjusts calibrated 12/23/38px blur bands and lower-opacity neutral tint, extending blur ~25px below the title/action pill for graceful fade without readable overlap or a hard opaque boundary. Compatible native iOS uses native glass behind a gradual SVG neutral veil; Android uses the graceful veil fallback. This is not a claim of pixel-perfect native/web matching.
- Retain bottom nav's 285ms translation, weekly swipe and authoritative selected date, chart axes and dashed goals, diary entry CRUD, multi-date Copy, scoped Delete All, widget and nutrition logic. Interactive native glass supports the OS's touch material response, while route and gesture animations remain explicit app code.
- Respect reduced transparency in the native material renderer; native motion/reduced-motion/a11y settings still require actual iOS device testing.

## QA / acceptance

Updated browser regression assertions for **no separate bottom blur**, neutral borderless nav selection, gradual top-only masks, compact frosted confirmation, calm action fills, white content cards, Copy/Delete All, and sharp no-glow icons. Added `tests/app/nativeGlassContract.test.ts` to guard the key structural constraints.

Run available source/TS/lint/build/CI and report actual results. **Vercel READY is not user visual acceptance.** Actual native iOS 26+ glass merging/interactive motion, iOS Reduce Motion/Transparency, Android device, PWA and real iPhone Safari screenshot parity remain NOT TESTED unless directly observed. This candidate should be judged visually by the user after the automatic Lab deployment.

No Firebase, billing, live providers or production repository changes are in this iteration.

## First build corrective
Initial source delivery `050d690` compiled far enough for Vercel's TypeScript gate but failed at ESLint's zero-warning gate. GitHub Actions confirmed two unused declarations after the material change: `GlassControl` imported but not referenced by `app/today.tsx`, and `logging` destructured but unused in `Shell` after removal of bottom fade. The corrective follow-up removes **only these two declarations**. Neither design nor functionality was changed by that clean-up. Subsequent web/CI/native status must be verified separately.
