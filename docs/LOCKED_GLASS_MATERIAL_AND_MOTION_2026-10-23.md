> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

**LATEST USER-APPROVED GLASS/MOTION/MEAL ACTION CONTRACT — 2026-10-23:** Read `LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md` FIRST. It overrides all earlier conflicting "latest"/"pending"/"no-scale" claims. Neutral glass rim: same crisp equal-bright top/bottom hairlines and corner fade as protected solid green accent (NO neutral blue-gray edge gradients), slight symmetric shadow; keep green accent optical rendering unchanged. Quick taps must show minimum PERCEPTIBLE grow/shine BEFORE dismiss/navigate. Header FULL pill grows, tapped icon background ONLY shines, icons scale with material but never blur. Bottom-nav WHOLE capsule gently grows maximum nearly + button, highlighter glides/stretches; separate green + remains independently animated. Matte widgets/rows smoothly dim then recover, goal values slide/fade when date changes; More triggers and anchored menus grow/spring; no global generic shrink. Remove per-food trash, use SAME anchored simple Copy/Move/Delete on food HOLD and Copy All/Move All/Delete All on section ellipsis (no helper text). Move preserves IDs and all nutrient snapshots; Copy preserves originals; destructive confirmation remains. Fixed read-only weekly goal sheet and matte period controls preserved. Native iOS validation deferred; no production writes; Workflow A guarded ONE main commit. Previous historical instructions below are not authority for these changed decisions.

# ACTIVE 23 OCT 2026 — VIDEO-VERIFIED MOTION & FIXED FOOD LOG GOAL DETAIL UPDATE

**Read `VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` FIRST** for the current explicitly approved follow-up correction. It amends (not replaces) `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md`. Floating fallback GLASS controls **GROW and SHINE** around their center, spring elastically to rest, and **never translate vertically** as fake feedback; native eligible iOS uses its own system effect. A held Back can expand to a true destination-preview pill; matte #FBFCFD cards and meal rows DIM on press; meal long-press spotlights its snapshot and actual actions; anchored menus spring and settle. Bottom nav has protected 285ms glide and subtle highlight stretch; web/PWA/Android highlight remains FLAT throughout while native eligible iOS turns temporarily into genuine clear glass only during motion. **Both metric-period tab track and date-range navigation use ordinary matte #FBFCFD CARD fill**, not historic #F6F7F8. Food Logs GOAL DETAIL `GoalWeekSheet` MUST use existing FixedModal (read-only Close, no big floating overlay or nav overlap). Existing solid GREEN reflective rim source/appearance untouched. **Native iOS validation explicitly deferred by user** pending corrections; source/CI/Vercel/user visual gates remain separate. Previous contradictory "LATEST"/"no scaling"/"docs only" wording is historical; explicit present user ticket authorized this bounded Lab implementation. **Workflow A direct guarded main ONLY**, no fitmacros-prod writes.

# fitmacros Glass Lab — Locked Material and Motion Recovery Contract

**Locked on:** 23 October 2026 by explicit user direction. **Implementation:** expressly authorized in the user's subsequent Superpowers corrective ticket; delivery is NOT acceptance until the user reviews the deployed result.
**Scope:** `rkss25/fitmacros-glass-experience-lab` only. `fitmacros-prod` strictly READ-ONLY.
**Authority:** This is the ONLY current normative material/color/motion contract. It supersedes older contradictory "latest approved", "active", "pending HEX", "quiet #F6F7F8 card", persistent period-glass, stacked SVG rim and generic press-shrink paragraphs, which remain historical evidence only. Preserve independent modal, USDA/data, authentication, date/chart and Workflow A contracts. Future user approval overrides this document only when explicitly stated.

## Locked material system

| Role | Material and behavior | Do not do |
| --- | --- | --- |
| Page canvas | Keep `#EEF0F1` | Repaint canvas to improve card contrast |
| Ordinary content cards | `#FBFCFD`, luminous yet MATTE soft porcelain white, no glass/halo/decorative rim, consistent across platforms | Dull `#F6F7F8` content cards, gloss, fake translucency, heavy borders/shadows |
| Flat navigation tracks and date-range PeriodNavPill | Ordinary flat neutral material, distinct token from cards | Recolor via global card token change; add Liquid Glass |
| Flat selected controls | Silver-gray at rest on every platform | Permanent glass on metric tabs |
| Supported native iOS glass | Genuine Apple interactive Liquid Glass via supported native APIs, with capability and Reduce Transparency guards; native material/motion not overwritten | Custom overlaid SVG rims or web fakes on top of actual GlassView |
| Web/PWA/Android neutral glass | One shared translucent/frosted family with crisp, thin, **luminous specular reflective rim**, convincing depth and smooth continuous corners; sharp rather than dull, visually consistent on floating modal, nav shell, header action pill, X, Back, Share and future floating glass controls | Uniform gray border masquerading as shine, stacked opposing dark/white strokes, long streaks, clipped corners, plastic ring/halo, separate duplicated material systems |
| Solid green accent glass | **Preserve existing approved sharp/shiny green rim and fill exactly**. It is the quality benchmark for TRANSLUCENT fallback, but accent and neutral rendering paths remain distinct | Rewrite accent material as a side effect, copy its solid opacity to translucent glass |
| FloatingModal / FixedModal | Existing two-type architecture plus dedicated FullscreenCamera exception; floating shell is shared glass; FixedModal full-width sheet is a separate presentation | Convert FixedModal entire sheet to floating glass; change dismiss/dirty/keyboard behavior |
| Cancel/Delete/Discard | Flat matching neutral treatments; destructive RED text | Glass rims around confirmation action surfaces |
| Solid green Check / + / selected calendar date | Preserve established accent material and selection semantics | Treat solid green calendar date as a flat period selection or make it neutral |

## Selected indicator platform contract

**Bottom navigation and Weekly/Monthly/Yearly tab selected indicator have identical material rules:**
- ALL platforms while settled: flat silver-gray fill.
- SUPPORTED NATIVE iOS ONLY during sliding: genuine clear system Liquid Glass.
- NATIVE iOS after settling: flat again.
- Web / PWA / Android throughout idle **and movement**: remain flat. The platform fallback glass treatment belongs to navigation EXTERIOR and floating controls, not to these selected highlight interiors.
- Weekly/Monthly/Yearly tab TRACK and PeriodNavPill remain flat. Preserve the existing **285ms bottom-navigation positional glide**, selected-state syncing and route behavior. The current permanently-glass `tabHighlight` in metric detail must be corrected.

## Locked motion philosophy

Native-iOS-first material **AND** user-approved glass growth-and-shine around center with natural spring-like interaction language. Other platforms should mimic the **visual and kinetic quality** of iOS Liquid Glass: fluid, responsive, gently bouncy, coherent and precisely controlled. This is a quality target, not an invented exact physics specification.

- Native iOS: use real supported system-native glass and native interaction; don't add a second custom spring over system feedback. GlassView itself does not animate app navigation position, date logic or modal transitions.
- Fallback: implement restrained **purposeful** elastic settling for moving functional glass, menu/modal entrances and appropriate floating button feedback. Preserve original functional transitions and usability.
- Reject global `pressFeedback` scale presets `icon:.95, control:.975, row:.99, card:.982, selection:.97`, and `usePressPop` scale `.978`. **NO generic shrink-on-tap**, no wobble everywhere, no decorative glass motion on matte content cards, no arbitrary delays.
- Reduce Motion and Reduce Transparency preferences are binding. Exact spring parameters and precise rim gradient/geometry remain *engineering tuning*, requiring rendered/user validation rather than falsely claiming the user individually approved values.
- Native, web, PWA, Android and desktop should share source of truth for app data/actions even when motion/material rendering differs.

## Canonical owners and protected behavior

`src/ui/tokens.ts` owns ordinary cards vs flat tracks; audit hardcoded fills without changing form/input/semantic exceptions. `src/ui/GlassSurface.tsx` and `glassRimGeometry.ts` own the material; avoid another overlay stack and preserve green accent path. `interactionMotion.ts` / `usePressPop.ts` and real callers own touch response; remove indiscriminate shrink. `Shell.tsx` owns top/nav glass and its 285ms glide. `app/metric.tsx` owns metric tab and chart state. `PeriodNavPill.tsx` flat. `DayCarousel.tsx` green accent calendar date and selected-date source of truth. `ModalPresentation.tsx` owns two modal types and existing safety behaviors. Preserve functioning food logs, 12,682 authentic USDA records, 37 nutrients/null-versus-zero, entry snapshots, historical targets, charts, data, widget lifecycle, routes and desktop layout.

## Independent quality / no-drift gates

1. **Exact unaffected green accent reference:** compare an unchanged approved solid-green action/date rim before/after, including its reflections and touch behavior; do not use green source edits to repair translucent rendering.
2. Inspect side-by-side **actual rendered** floating modal, X, Back, Share, header pill, nav shell, pale porcelain cards on `#EEF0F1`, varied backdrops, small circles and wide capsules at realistic 1×/2× DPR. Bright optical rim is NOT an ordinary stroke; reject streaks/double outlines/clipping.
3. Verify selected indicator in settled/moving/settled states, platform-gated properly, along with exact data/ARIA/date/route state; don't assume moving GlassView requires no app animation.
4. Verify motion press and release (no shrink), modal opening, anchored menu, accessibility/reduced motion, desktop and mobile. Native iOS/Android tests are separate from browser.
5. Existing baseline browser evidence: **80 passed, 4 failed, 17 skipped**, and a Widget Manager click failure that passed on retry; three fails are CSS zero-shadow serialization assertions; one is mobile weekly selected-date swipe. Investigate; do not paper over actual defects or report omitted gates PASS.
6. Gate labels must remain separate: source/static, browser interactive/rendered, Android native, iOS native, GitHub SHA, Vercel deployment, **explicit user visual acceptance**.

## Delivery authorization / workflow

The later user instruction naming the complete corrective scope **does authorize that implementation**, superseding the former *discussion-only* restrictions for this named ticket. It does **not** authorize unrelated code, backend, production, deployment protection, new branches/PRs/worktrees or Workflow B. Workflow A: verify live SHA, inspect full touched sources, prepare and validate a complete coherent candidate, ONE guarded non-force direct-`main` commit, existing Vercel Lab auto-deploy. No separate incremental commits; if build/write is blocked, leave `main` intact, report the blocker; never bypass a denial. User independently visually accepts the live result.

**Current user decision:** THIS is a design lock, not a claim that any new code/render/device passed. Report actual evidence.
