---
name: visual-accessibility-functional-qa
description: "Use after UI work or before release, independently from the maker."
---

During motion acceptance compare browser animation frames navigating to Insights vs other tabs and repeat header presses after closing Share/Notifications. Verify Copy/Move 320–430px: no normal phone scrolling, anchored meal picker overlays without closing the parent, selected dates and meals legible, and stable two-row Selected context on Insights.

> **2026-10-24 ACTIVE LAB CORRECTIONS:** See docs/OCT24_CONTROLLED_CORRECTIONS.md. This later bounded contract supersedes conflicting historical instructions. Implementation candidate requires user visual sign-off; do not infer approval from GitHub or Vercel status.

## MOST RECENT USER LOCK (23 OCT 2026) — SINGLE AUTHORITY
Before any UI, glass or meal-menu work read `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md`. Replaces conflicting old shrink/vertical lift, neutral edge gradient and food spotlight/trash rules. Neutral fallback hairline is bright like approved solid-green reference, fading halfway around curved corners, with subtle halo; do not change GREEN accent drawing. Any quick touch must show minimum motion; whole header pill grows, ONLY tapped icon's background shines, icons scale and remain SHARP; entire bottom-nav capsule grows subtly until nearly touching independent + button, indicator glides/stretches. Matte cards/food entries softly dim, goal values enter smoothly on date change. Food entry hold uses one compact anchored Copy / Move / Delete menu; meal ellipsis uses Copy All / Move All / Delete All; no preview spotlight, row trash, or helper text. Move retains original IDs and nutrient snapshot, Copy leaves originals, Delete confirms. Period tracks and nav pill #FBFCFD; weekly goal detail FixedModal. Native iOS testing deferred, real system glass preserved. Workflow A guarded main in Lab only, no production writes. Older contradictory paragraphs below are HISTORICAL.

## NEWEST USER-AUTHORIZED VIDEO-REFERENCE UPDATE — 23 OCT 2026
ACTIVE: `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends previous glass lock. Fallback floating GLASS controls GROW, SHINE and spring back around CENTER; no vertical position lift, no global shrink. Genuine native iOS glass stays system-native; native iOS device validation deferred. Back hold reveals truthful known destination. Matte #FBFCFD cards dim on press; food entry long-hold focuses its snapshot with Edit/Delete; anchored menus expand and settle elastically. Metric period TRACK and date-range PeriodNavPill use same matte #FBFCFD card surface. Bottom nav 285ms glide is protected, highlighter subtly stretches while moving, but fill is FLAT except genuine iOS glass in motion. Solid GREEN rim is protected. Food Logs GoalWeekSheet is a read-only FixedModal, not floating over bottom nav. Older contrary "no scale" or "LATEST" instructions are historical. Workflow A guarded main in LAB only; native/user QA separate.

## PREVIOUS MATERIAL BASELINE — AMENDED BY VIDEO MOTION UPDATE
Read `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md` BEFORE any UI/design/motion task. Latest USER-APPROVED card is matte #FBFCFD on canvas #EEF0F1; flat navigation tracks use a DIFFERENT token. Current solid-green sharp shiny accent rim MUST stay visually untouched; use its optical character as the reference for a sharp, light-catching translucent web/PWA/Android fallback (not a dull gray border, stacked double rims or streaks). Supported native iOS uses genuine system Liquid Glass without SVG overdraw. Both bottom-nav and metric selectors are FLAT at rest everywhere and only genuinely native glass WHILE MOVING on supported iOS; non-iOS remain flat throughout. Native-like fluid, gently elastic spring movement is approved for appropriate moving glass; generic shrink-on-tap and bouncy ordinary cards are REJECTED. Numeric tuning awaits runtime/user review. The later explicit Superpowers execution ticket authorizes ONLY the named correction; Workflow A one guarded main commit, production read-only, native/device and user visual acceptance separate. Conflicting older material paragraphs below are HISTORICAL, not instructions.

## HISTORICAL 23 OCT — EARLIER APPROVAL GATE (SUBSEQUENT NAMED TICKET AUTHORIZED)
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md before any older guidance. User requests DOCS/SKILLS/HANDOFF ONLY at present. No UI edits, tests, deployments, rollbacks, motion changes or implementation unless user later gives EXPLICIT named-scope approval following design discussion. REJECTED: cheap shrink press, stacked ugly neutral-glass rims, gray-on-gray dull content cards, permanent glass metric tab. LOCKED: solid-green accent rim visually approved; flat metric track/date-range; bottom and metric indicators flat at rest on ALL platforms, only moving TRUE native Liquid Glass on supported native iOS, web/PWA/Android always flat. Native Apple press bouncy; web/Android spring values NOT YET APPROVED. Card #FBFCFD and sharp specular fallback direction are approved; exact gradient is a future validation decision. Protected: desktop responsive UI, date/nutrients/USDA, 285ms nav glide, fitmacros-prod. Baseline e67880ca9afa0ebef2bc29ad816552ed949f4f81: Vercel READY but user rejects visuals, browser QA 80 PASS 4 FAIL 17 SKIP, actual native UI NOT TESTED. .agents/.claude mirrors EXACT; Workflow A one guarded main commit after authorization.

SPECIALIST: Use real side-by-side screenshots, realistic scale/DPR, in-motion frames, clipping/card opacity and actual touch behavior. Separate appearance vs source, QA vs Vercel. 4 failures to classify: 2 desktop/mobile shadow 'none' assertions, mobile weekly day selected attr, desktop widget-manager timeout. Do not silently skip.


HISTORICAL / SUPERSEDED 23 OCTOBER — PRIOR PERIOD MATERIAL RULE: Date-range prev/next navigator is NON-GLASS flat neutral card. Weekly/Monthly/Yearly track is also NON-GLASS flat neutral; ONLY the period TAB selected moving indicator is true glass (native clear GlassView or shared tabHighlight fallback, including at rest). DISTINCT from bottom navigation: its OUTER capsule stays glass (.78 alpha) and selected indicator is flat at rest, becomes native real GlassView only during slide on supported iOS; web/Android indicator always flat. Floating modal, header action pill, wrapped back/X/share buttons use ONE shared glass material, subtle centered halo and thin visible top/bottom fading rim; solid green Check/+ and calendar date highlight use green-blended rim; Cancel/Delete/Discard remain flat neutral with danger RED text. Do not confuse date-range nav with green calendar-date selector. Canonical docs/CROSS_PLATFORM_GLASS_RIM_CONTRACT_2026-10-23.md. Respect genuine iOS GlassView, Reduce Transparency, desktop/diary behavior, Workflow A guarded direct-main only. Native/browser visual acceptance still pending.


HISTORICAL / REJECTED 23 OCT — STACKED RIM/HALO CONTRACT:
User verifies web visually but target is all platforms. True eligible native iOS uses Apple GlassView / GlassContainer unmodified (NO SVG hand-drawn outline/halo on supported iOS). Web/PWA/Android shared fallback uses ONE very thin white highlight along BOTH top and bottom actual edges, fading midway through corner arcs, never a continuous bright outline, vertical strip or large glow. Apply across GlassSurface material roles including popup, action pill, bottom nav shell, selected indicator, and glass buttons; use one tiny zero-offset/symmetric surrounding shadow, never bottom directional drop shadows. Flat ordinary cards remain quiet; opaque solid-colored semantic buttons should not be restyled as fake frosted glass. Reduce Transparency gets solid accessible material without decorative rim/shadow. Canonical owner src/ui/GlassSurface.tsx and pure glassRimGeometry.ts; fix caller clipping instead of duplicating material. docs/CROSS_PLATFORM_GLASS_RIM_CONTRACT_2026-10-23.md is authoritative. Preserve existing food/diary/nav/modals/animations; Workflow A strict one guarded direct-main commit, native/user validation explicitly pending.


23 OCT 2026 — CURRENT FITMACROS RAW-FOOD / DEFAULT MEASUREMENT OVERRIDE:
Canonical curated RAW food records rank highest for generic name searches: Egg is first for egg/eggs. This ticket curates ONLY raw Egg as the initial pilot using VERIFIED existing USDA raw Egg per-100g nutrients. Define ONE fitmacros-owned defaultLogAmount (50 g for pilot Egg); weight(g) primary input, mL primary for liquids only when density or compatible nutrient basis is verified; optional quantityGrams shortcut only for countable curated foods. Nutrient source basis is NOT a serving size. No bias/uncertainty toggle, automatic S/M/L variants, bulk generated curated profiles or OFF/AI connections. New logging and Food Details must use the same conversion, preserve saved nutrient/gram/id snapshots and show an accurate 37-nutrient breakdown. Existing servingGrams remains deprecated compatibility. Do not disrupt native Liquid Glass, scroll concealment, modal taxonomy, date/nav/CRUD. Canonical docs/CURATED_RAW_INGREDIENT_PILOT_2026-10-23.md; Workflow A strict guarded direct-main only. Next phase is independent verified raw-ingredient curation AFTER this pilot.


23 OCT 2026 — ACTIVE AUTHORITATIVE MATERIAL + SERVING CONTRACT:
Previous scroll-gated blur under-concealed readable text. At real scroll overlap, enable fast progressive neutral concealment using masked 21px optical blur AND a strong neutral readability veil behind the title, continuously tapering before the content boundary; none at rest, never a sharp colored stripe. Fixed sheet confines the fade to its 68px header controls. Floating glass fallback gets short crisp upper/side specular reflections and extraordinarily subtle exterior popup shadow, not a full ring or solid-white card; native iOS system GlassView remains native. User approved compact Food Details: one numeric amount input, Quantity default / Weight (g) alternative; food documented servingGrams when actually present, otherwise explicit 100 g fallback (per100 nutrition does NOT equal documented serving), immutable snapshot basis saved with LogEntry; on mode switch preserve grams, on save preserve id/createdAt/nutrient provenance and date/meal. AI/OFF library integrations are NOT connected in this Lab; future use the same rule if implemented. See docs/GLASS_HEADER_FOOD_DETAILS_CORRECTIVE_2026-10-23.md. Preserve two-modal taxonomy, 285ms nav, week data, nutrition nulls, and WORKFLOW_A_STRICT_DIRECT_MAIN; report CI/device evidence honestly.


HISTORICAL / SUPERSEDED FOR CARD FILL 23 OCT — MATERIAL SNAPSHOT:
Interactive Liquid Glass is the dominant luminous layer. Historical #F6F7F8 content cards superseded by approved matte #FBFCFD.. Web floating glass uses brighter, restrained translucent material; popup material must not become opaque. Render NO screen-header blur at rest; when contents actually scroll behind chrome, progressively enable one masked 11px web optical blur and .055 neutral veil (no stacked strong filter bands or color flooding). The fixed-sheet diffusion is confined to its 68px header row, centered 44px buttons, 12px above/below; never 114px. Preserve native iOS GlassView, motion/accessibility, chart/day/navigation ownership and existing two-modal taxonomy. Source guide: docs/SCROLL_GATED_MATERIAL_HIERARCHY_2026-10-23.md. Verify changed surface/scroll semantics; report native/browser/user acceptance separately. WORKFLOW_A_STRICT_DIRECT_MAIN ONLY, no sandbox/branch/PR.


22 OCT 2026 — NEWEST PROTECTED GLASS LAB CORRECTIVE RULE (supersedes older conflicting text): FloatingModal never dims or globally blurs the screen; anchored menus reserve bottom navigation. FixedModal background dims immediately and ONLY the sheet slides; shared top fade/shrinking title and action slot Check/Share/none. Food Details is editable FixedModal preserving diary ID, food snapshot, servings/weight, meal dropdown, editable date and Check. Nutrient Totals is read-only FixedModal with Share, dropdown, 37 truthful nutrients and same white collapsible category cards. Shared animated disclosure with Reduce Motion; hide chevron for empty meals. Left-aligned floating confirmations with identical neutral selection material and red destructive text. Food Logs popup compact floating; Insights top selected interval/target and top-five Others one-decimal. Preserve Apple native Liquid Glass, 285ms nav glide, USDA/data/target semantics, current architecture/tests. No new features, broad refactor, speculative dead-file removal or fitmacros-prod modification. Workflow A one guarded main commit only after validation; actual user/native/CI/deploy acceptance separate. .claude mirrors .agents exactly.

# visual-accessibility-functional-qa

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Assert just two modal types plus camera; Floating no X/center margins or anchor auto-flip/outside-button-drag close; Fixed full-width 90% bottom edge, X + solid green white Check, dirty-state protection; popup rim without shadow/outline, safe dismissal, focus restore and no gesture/scroll conflicts. Test date blur/date label/confirmation/Insights and preserve functionality; native/user evidence separate. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. Source migration candidate implemented 22 October (validation and visual review still pending); `WORKFLOW_A_STRICT_DIRECT_MAIN` stays in effect.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion task. Verify actual native Apple glass/motion separately from web/PWA, no bottom fade, calibrated top fade, preserved nav glide, clear silver-gray tab selected state and no icon glow. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays active; this documentation change does not modify or verify native running UI.

## Trigger
Use after UI work or before release, independently from the maker.

## Prerequisites
Get the current working-copy source and approved scope; use Playwright, real browser or devices only **if already available**. Follow **WORKFLOW_A_STRICT_DIRECT_MAIN**: do not install/provision additional browser sandboxes or require a second branch/commit as an optional QA prerequisite.

## Lab two-stage acceptance (20 October 2026)
Before the single direct-main Lab commit, review changed code and use existing desktop/mobile screenshot, functionality, focus, keyboard and console checks where available. Fix **known** serious defects. When runtime tools are unavailable, mark them **NOT TESTED**; do not create branches, detached rehearsal commits or extra browser/sandbox environments. After Vercel, let the user promptly evaluate the actual Lab. Only explicit user feedback can mark **VISUAL ACCEPTED**. Do not confuse BUILDING or READY with user acceptance.

## Procedure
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
Do not approve actual device/visual quality from source review alone, invent a second agent's signature or delay Workflow A for an unavailable optional runtime.

## Example
Mobile keyboard opens on food search without covering results or bottom actions.

## 22 October 2026 — Deterministic CI and native acceptance
Every browser failure must be classified against the current *approved* product contract: real app defect, obsolete assumption, fixture, or environment. Pin the browser fixture's date, timezone, locale, and isolate storage per context. A desktop-sidebar test must not expect the mobile bottom capsule, and tests must exercise the real current UI rather than skipping flows. Use exact role names, scoped test IDs, and assert visible material properties instead of serialization spelling. Run full browser suite after focused repair; preserve meaningful coverage and report real totals. No native device PASS from GitHub, Expo export, EAS build, or simulator assumptions. See `docs/INTERACTION_TEST_NATIVE_INSTALL_MILESTONE_2026-10-22.md`.

## 2026-10-24 Dark and detail visual correction
See docs/GLASS_VISUAL_CORRECTIVE_2026-10-24.md for the scoped neutral Dark palette, shared header action lifecycle, no Share toast, and refined detail-card hierarchy. This is the active corrective contract pending user visual acceptance.

## 2026-10-24 FixedModal / Dark semantic refinement
See docs/FIXED_MODAL_ELEVATION_AND_DARK_SEMANTICS_2026-10-24.md for the active scoped material, dismissal and brighter semantic-color contract. User visual sign-off remains pending; prior dark-surface work is preserved.

## 2026-10-24 — Dark material hierarchy corrective checkpoint
See docs/DARK_MODAL_SURFACE_ROLLBACK_2026-10-24.md for the latest approved semantic FixedModal/card roles and exact color rollback; this supersedes earlier broad sheet illumination and bright semantic-color suggestions. Preserve dismissal recovery and all approved motion. User visual sign-off remains pending.

## 2026-10-24: Canonical interaction/theme consistency
The current source of truth is docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. It supersedes conflicting previous guidance: one general accent green, dark neutral navigation selectors, shared pressed feedback, Dark matte-card dimming, no FixedModal top rim, neutral glass halo, direct share with final recovery, theme-aware inputs. Protect navigation motion, Light Mode and app scope. Visual sign-off remains pending.
