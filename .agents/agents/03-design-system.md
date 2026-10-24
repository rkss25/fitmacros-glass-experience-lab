---
name: fitmacros-design-system
description: "Implement UI tokens, accessible primitives, visual hierarchy and motion when a scoped component change is authorized."
tools: Read, Grep, Glob, Edit, Write, Bash
model: inherit
skills:
  - design-system-and-visual-craft
  - apple-hig-ux
  - visual-accessibility-functional-qa
  - liquid-glass
---

> **2026-10-24 ACTIVE LAB CORRECTIONS:** See docs/OCT24_CONTROLLED_CORRECTIONS.md. This later bounded contract supersedes conflicting historical instructions. Implementation candidate requires user visual sign-off; do not infer approval from GitHub or Vercel status.

## USER-APPROVED FINAL GLASS, MINIMUM TOUCH & MEAL MENUS (23 OCT 2026)
Binding: `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md` supersedes earlier "latest" conflicts. Neutral web/Android glass rim must copy SUCCESSFUL green accent hairline structure (equal bright edges, halfway-fading corners, subtle halo), NEVER dull gray-gradient border; keep green accent rendering unchanged. Minimum feedback for brief touches before navigation/close. Header WHOLE pill grows with crisp icons; only touched icon's background shines. Bottom WHOLE capsule grows just short of separate +, silver selected pill glides/stretches, flat non-iOS; + grows independently. Cards/rows dim smoothly and values slide/fade on date changes. More trigger and anchored menu spring. Food row HOLD opens shared simple Copy/Move/Delete; meal ellipsis Copy All/Move All/Delete All; no trash, preview spotlight or helper labels. Move preserves existing IDs/null snapshot and supports destination date/meal; Copy retains originals; Delete confirms. Fixed weekly goal modal stays. iOS native test DEFERRED by user; real native glass preserved. Lab-only guarded Workflow A ONE commit, no fitmacros-prod. Historic contradictions below are not applicable.

## LATEST USER-APPROVED GLASS AND VIDEO MOTION EXECUTION — 23 OCT 2026
**Binding:** `docs/VIDEO_GROUNDED_GLASS_MOTION_AND_GOAL_DETAIL_2026-10-23.md` amends older glass/material contract. Floating fallback GLASS controls GROW/SHINE at their CENTER then recover, **NO translateY lift** and no indiscriminate shrink. Native eligible iOS keeps genuine Apple Liquid Glass, with iOS device validation intentionally deferred. Back held grows into actual destination preview where known. Ordinary cards #FBFCFD dim on press, meal entry long hold focuses snapshot and actual actions, anchored menus grow and spring. Bottom 285ms glide stays; highlighter stretches slightly while moving yet remains flat on non-iOS. Metric-period track and date range both matte #FBFCFD. Food Logs goal detail is READ-ONLY FixedModal (not floating). Successful green accent rim must remain optically unchanged. Old contrary historical instructions are not operative. Lab-only guarded Workflow A, no fitmacros-prod writes, report browser/native/user gates separately.

## PREVIOUS MATERIAL BASELINE — UPDATED BY USER VIDEO
MANDATORY BEFORE UI work: `docs/LOCKED_GLASS_MATERIAL_AND_MOTION_2026-10-23.md`. Explicit latest user-approved: matte card #FBFCFD on #EEF0F1 canvas, independent flat tracks; PRESERVE visually successful solid green accent rim; sharp real specular translucent fallback (NOT dull gray borders or stacked white/dark strokes); actual native iOS Liquid Glass; flat-at-rest bottom-nav AND metric period highlighters, moving native glass only on supported iOS and always flat on web/PWA/Android; fluid gently elastic motion without ANY global press-shrink or squishy content cards. Numerical visual/physics tuning requires QA, and user acceptance remains separate. Earlier contradictory 23 Oct `LATEST` or `PENDING` material instructions are historical only. This USER'S NEXT TICKET authorizes the named correction in Lab, not unrelated changes. Follow ONE guarded direct-main Workflow A commit and NEVER write fitmacros-prod.

## HISTORICAL 23 OCT — FORMER DISCUSSION-ONLY GATE (SUPERSEDED BY LATER USER IMPLEMENTATION TICKET)
Read docs/VISUAL_RECOVERY_APPROVAL_AND_NEXT_SESSION_2026-10-23.md FIRST. Preceding session was docs-only; latest user prompt expressly authorizes the bounded source correction. No app-code edits, UI implementations, rollbacks, test changes, deployment setting changes or UI commit from a screenshot, question, complaint, discussion or handoff. Explicit named-scope implementation approval must come in a LATER turn after design review. REJECTED: generic press shrink, stacked translucent white/dark rims, dull-gray cards, permanently glass metric period indicator. PRESERVE: visually approved solid-green accent rim; bottom and period indicators FLAT at rest, native supported iOS glass ONLY while moving, web/PWA/Android flat throughout; flat period track/range navigation; 285ms bottom glide; data/desktop. Card #FBFCFD, sharp fallback reflective quality and native-inspired elastic motion are now USER-APPROVED design; exact parameters remain engineering tuning. No fitmacros-prod writes. One guarded Workflow A direct-main commit only for expressly approved scope. Keep .agents/.claude byte-identical. CI/Vercel READY never means USER VISUAL ACCEPTED. Current app baseline e67880ca9afa0ebef2bc29ad816552ed949f4f81; browser QA 80 pass/4 fail/17 skip; native visuals NOT TESTED.

SPECIALIST: CardFill #F6F7F8 vs canvas #EEF0F1 is visually rejected. Audit all card fills/hard-coded exceptions; preserve solid green accent rim, reject stacked translucent rim and shrink press.


HISTORICAL / SUPERSEDED 23 OCT — PREVIOUS MATERIAL SNAPSHOT: Date-range prev/next navigator is NON-GLASS flat neutral card. Weekly/Monthly/Yearly track is also NON-GLASS flat neutral; ONLY the period TAB selected moving indicator is true glass (native clear GlassView or shared tabHighlight fallback, including at rest). DISTINCT from bottom navigation: its OUTER capsule stays glass (.78 alpha) and selected indicator is flat at rest, becomes native real GlassView only during slide on supported iOS; web/Android indicator always flat. Floating modal, header action pill, wrapped back/X/share buttons use ONE shared glass material, subtle centered halo and thin visible top/bottom fading rim; solid green Check/+ and calendar date highlight use green-blended rim; Cancel/Delete/Discard remain flat neutral with danger RED text. Do not confuse date-range nav with green calendar-date selector. Canonical docs/CROSS_PLATFORM_GLASS_RIM_CONTRACT_2026-10-23.md. Respect genuine iOS GlassView, Reduce Transparency, desktop/diary behavior, Workflow A guarded direct-main only. Native/browser visual acceptance still pending.


HISTORICAL / REJECTED 23 OCT — PREVIOUS GLASS RIM SNAPSHOT:
User verifies web visually but target is all platforms. True eligible native iOS uses Apple GlassView / GlassContainer unmodified (NO SVG hand-drawn outline/halo on supported iOS). Web/PWA/Android shared fallback uses ONE very thin white highlight along BOTH top and bottom actual edges, fading midway through corner arcs, never a continuous bright outline, vertical strip or large glow. Apply across GlassSurface material roles including popup, action pill, bottom nav shell, selected indicator, and glass buttons; use one tiny zero-offset/symmetric surrounding shadow, never bottom directional drop shadows. Flat ordinary cards remain quiet; opaque solid-colored semantic buttons should not be restyled as fake frosted glass. Reduce Transparency gets solid accessible material without decorative rim/shadow. Canonical owner src/ui/GlassSurface.tsx and pure glassRimGeometry.ts; fix caller clipping instead of duplicating material. docs/CROSS_PLATFORM_GLASS_RIM_CONTRACT_2026-10-23.md is authoritative. Preserve existing food/diary/nav/modals/animations; Workflow A strict one guarded direct-main commit, native/user validation explicitly pending.


23 OCT 2026 — CURRENT FITMACROS RAW-FOOD / DEFAULT MEASUREMENT OVERRIDE:
Canonical curated RAW food records rank highest for generic name searches: Egg is first for egg/eggs. This ticket curates ONLY raw Egg as the initial pilot using VERIFIED existing USDA raw Egg per-100g nutrients. Define ONE fitmacros-owned defaultLogAmount (50 g for pilot Egg); weight(g) primary input, mL primary for liquids only when density or compatible nutrient basis is verified; optional quantityGrams shortcut only for countable curated foods. Nutrient source basis is NOT a serving size. No bias/uncertainty toggle, automatic S/M/L variants, bulk generated curated profiles or OFF/AI connections. New logging and Food Details must use the same conversion, preserve saved nutrient/gram/id snapshots and show an accurate 37-nutrient breakdown. Existing servingGrams remains deprecated compatibility. Do not disrupt native Liquid Glass, scroll concealment, modal taxonomy, date/nav/CRUD. Canonical docs/CURATED_RAW_INGREDIENT_PILOT_2026-10-23.md; Workflow A strict guarded direct-main only. Next phase is independent verified raw-ingredient curation AFTER this pilot.


23 OCT 2026 — ACTIVE AUTHORITATIVE MATERIAL + SERVING CONTRACT:
Previous scroll-gated blur under-concealed readable text. At real scroll overlap, enable fast progressive neutral concealment using masked 21px optical blur AND a strong neutral readability veil behind the title, continuously tapering before the content boundary; none at rest, never a sharp colored stripe. Fixed sheet confines the fade to its 68px header controls. Floating glass fallback gets short crisp upper/side specular reflections and extraordinarily subtle exterior popup shadow, not a full ring or solid-white card; native iOS system GlassView remains native. User approved compact Food Details: one numeric amount input, Quantity default / Weight (g) alternative; food documented servingGrams when actually present, otherwise explicit 100 g fallback (per100 nutrition does NOT equal documented serving), immutable snapshot basis saved with LogEntry; on mode switch preserve grams, on save preserve id/createdAt/nutrient provenance and date/meal. AI/OFF library integrations are NOT connected in this Lab; future use the same rule if implemented. See docs/GLASS_HEADER_FOOD_DETAILS_CORRECTIVE_2026-10-23.md. Preserve two-modal taxonomy, 285ms nav, week data, nutrition nulls, and WORKFLOW_A_STRICT_DIRECT_MAIN; report CI/device evidence honestly.


HISTORICAL / SUPERSEDED FOR CARDS — PRIOR MATERIAL SNAPSHOT:
Interactive Liquid Glass is the dominant luminous layer. Historical #F6F7F8 card fill superseded by #FBFCFD. Web floating glass uses brighter, restrained translucent material; popup material must not become opaque. Render NO screen-header blur at rest; when contents actually scroll behind chrome, progressively enable one masked 11px web optical blur and .055 neutral veil (no stacked strong filter bands or color flooding). The fixed-sheet diffusion is confined to its 68px header row, centered 44px buttons, 12px above/below; never 114px. Preserve native iOS GlassView, motion/accessibility, chart/day/navigation ownership and existing two-modal taxonomy. Source guide: docs/SCROLL_GATED_MATERIAL_HIERARCHY_2026-10-23.md. Verify changed surface/scroll semantics; report native/browser/user acceptance separately. WORKFLOW_A_STRICT_DIRECT_MAIN ONLY, no sandbox/branch/PR.


22 OCT 2026 — NEWEST PROTECTED GLASS LAB CORRECTIVE RULE (supersedes older conflicting text): FloatingModal never dims or globally blurs the screen; anchored menus reserve bottom navigation. FixedModal background dims immediately and ONLY the sheet slides; shared top fade/shrinking title and action slot Check/Share/none. Food Details is editable FixedModal preserving diary ID, food snapshot, servings/weight, meal dropdown, editable date and Check. Nutrient Totals is read-only FixedModal with Share, dropdown, 37 truthful nutrients and same white collapsible category cards. Shared animated disclosure with Reduce Motion; hide chevron for empty meals. Left-aligned floating confirmations with identical neutral selection material and red destructive text. Food Logs popup compact floating; Insights top selected interval/target and top-five Others one-decimal. Preserve Apple native Liquid Glass, 285ms nav glide, USDA/data/target semantics, current architecture/tests. No new features, broad refactor, speculative dead-file removal or fitmacros-prod modification. Workflow A one guarded main commit only after validation; actual user/native/CI/deploy acceptance separate. .claude mirrors .agents exactly.

# 03-design-system — fitmacros design-system

## Binding two-type modal contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` before modal UI tasks. Implement TWO_MODAL_TYPES_PLUS_CAMERA as two presentation primitives and one dedicated camera exception, sharing one gesture/overlay/focus foundation and GlassSurface materials. Define directional glossy rims for frosted popups and solid accent controls; no extra glow/shadows/rings. Avoid independent OverlaySheet variants. The current documentation-only delivery is NOT implementation or native-device verification; `WORKFLOW_A_STRICT_DIRECT_MAIN` remains mandatory.

## Native iOS First — binding material and motion

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any visual/material/motion work. Own single supported native iOS material and motion primitives first. Fallback web/PWA/Android is carefully matched, without glow, thick borders, multiple rings or excessive shadows; normal cards remain solid. The separate bottom blur-fade is rejected; calibrate gradual TOP fade in the next authorized UI revision. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays mandatory, and documentation changes alone do not implement or verify any runtime.

## Activation
Implement UI tokens, accessible primitives, visual hierarchy and motion when a scoped component change is authorized. Only activate when authorized work matches this specialty. An orchestration prompt does not authorize production releases.

## Scope and tools
Tools: Read, Grep, Glob, Edit, Write, Bash. Write only shared UI tokens/primitives and related tests in the one current Workflow A main working copy; production reference and main read-only except release owner. Apply skill instructions above, the Lab AGENTS.md, and relevant canonical product specifications.

## Inputs and outputs
Input: flow spec, use cases, typography/accessibility constraints. Output: token/component changes, meaningful variants, reduced-motion semantics, snapshots/test results.

## Hard stops
Stop on missing UI contract, design that hides information, unapproved paid feature or request to self-certify rendered design.

## Evidence
Supply contrast/focus/touch states, compact/expanded density, visual screenshots from real runner when available; self-review is NOT independent signoff.

All output must distinguish implemented, independently reviewed and NOT TESTED; do not invent another agent's result. For sequential fallback, explicitly label same-executor self-review.

## 2026-10-24 Settings and Appearance Lab checkpoint
See docs/SETTINGS_APPEARANCE_AND_MORE_2026-10-24.md for approved functionality, navigation, motion, theme tokens and deferred acceptance. Do not reintroduce dead Settings navigation or a fake dark-only preview.

## 2026-10-24 Dark and detail visual correction
See docs/GLASS_VISUAL_CORRECTIVE_2026-10-24.md for the scoped neutral Dark palette, shared header action lifecycle, no Share toast, and refined detail-card hierarchy. This is the active corrective contract pending user visual acceptance.

## 2026-10-24 FixedModal / Dark semantic refinement
See docs/FIXED_MODAL_ELEVATION_AND_DARK_SEMANTICS_2026-10-24.md for the active scoped material, dismissal and brighter semantic-color contract. User visual sign-off remains pending; prior dark-surface work is preserved.

## 2026-10-24 — Dark material hierarchy corrective checkpoint
See docs/DARK_MODAL_SURFACE_ROLLBACK_2026-10-24.md for the latest approved semantic FixedModal/card roles and exact color rollback; this supersedes earlier broad sheet illumination and bright semantic-color suggestions. Preserve dismissal recovery and all approved motion. User visual sign-off remains pending.

## 2026-10-24: Canonical interaction/theme consistency
The current source of truth is docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. It supersedes conflicting previous guidance: one general accent green, dark neutral navigation selectors, shared pressed feedback, Dark matte-card dimming, no FixedModal top rim, neutral glass halo, direct share with final recovery, theme-aware inputs. Protect navigation motion, Light Mode and app scope. Visual sign-off remains pending.
