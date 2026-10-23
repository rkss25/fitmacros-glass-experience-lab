---
name: liquid-glass
description: "Mandatory native-iOS-first Liquid Glass, fluid motion and appropriate browser/PWA/Android fallback skill for fitmacros interactive controls."
---

23 OCT 2026 — CURRENT FITMACROS RAW-FOOD / DEFAULT MEASUREMENT OVERRIDE:
Canonical curated RAW food records rank highest for generic name searches: Egg is first for egg/eggs. This ticket curates ONLY raw Egg as the initial pilot using VERIFIED existing USDA raw Egg per-100g nutrients. Define ONE fitmacros-owned defaultLogAmount (50 g for pilot Egg); weight(g) primary input, mL primary for liquids only when density or compatible nutrient basis is verified; optional quantityGrams shortcut only for countable curated foods. Nutrient source basis is NOT a serving size. No bias/uncertainty toggle, automatic S/M/L variants, bulk generated curated profiles or OFF/AI connections. New logging and Food Details must use the same conversion, preserve saved nutrient/gram/id snapshots and show an accurate 37-nutrient breakdown. Existing servingGrams remains deprecated compatibility. Do not disrupt native Liquid Glass, scroll concealment, modal taxonomy, date/nav/CRUD. Canonical docs/CURATED_RAW_INGREDIENT_PILOT_2026-10-23.md; Workflow A strict guarded direct-main only. Next phase is independent verified raw-ingredient curation AFTER this pilot.


23 OCT 2026 — ACTIVE AUTHORITATIVE MATERIAL + SERVING CONTRACT:
Previous scroll-gated blur under-concealed readable text. At real scroll overlap, enable fast progressive neutral concealment using masked 21px optical blur AND a strong neutral readability veil behind the title, continuously tapering before the content boundary; none at rest, never a sharp colored stripe. Fixed sheet confines the fade to its 68px header controls. Floating glass fallback gets short crisp upper/side specular reflections and extraordinarily subtle exterior popup shadow, not a full ring or solid-white card; native iOS system GlassView remains native. User approved compact Food Details: one numeric amount input, Quantity default / Weight (g) alternative; food documented servingGrams when actually present, otherwise explicit 100 g fallback (per100 nutrition does NOT equal documented serving), immutable snapshot basis saved with LogEntry; on mode switch preserve grams, on save preserve id/createdAt/nutrient provenance and date/meal. AI/OFF library integrations are NOT connected in this Lab; future use the same rule if implemented. See docs/GLASS_HEADER_FOOD_DETAILS_CORRECTIVE_2026-10-23.md. Preserve two-modal taxonomy, 285ms nav, week data, nutrition nulls, and WORKFLOW_A_STRICT_DIRECT_MAIN; report CI/device evidence honestly.


23 OCT 2026 — ACTIVE MATERIAL HIERARCHY, OVERRIDING OLDER BRIGHT-CARD / PERMANENT-BLUR TEXT:
Interactive Liquid Glass is the dominant luminous layer. Standard content cards use the one shared #F6F7F8 fill. Web floating glass uses brighter, restrained translucent material; popup material must not become opaque. Render NO screen-header blur at rest; when contents actually scroll behind chrome, progressively enable one masked 11px web optical blur and .055 neutral veil (no stacked strong filter bands or color flooding). The fixed-sheet diffusion is confined to its 68px header row, centered 44px buttons, 12px above/below; never 114px. Preserve native iOS GlassView, motion/accessibility, chart/day/navigation ownership and existing two-modal taxonomy. Source guide: docs/SCROLL_GATED_MATERIAL_HIERARCHY_2026-10-23.md. Verify changed surface/scroll semantics; report native/browser/user acceptance separately. WORKFLOW_A_STRICT_DIRECT_MAIN ONLY, no sandbox/branch/PR.


22 OCT 2026 — NEWEST PROTECTED GLASS LAB CORRECTIVE RULE (supersedes older conflicting text): FloatingModal never dims or globally blurs the screen; anchored menus reserve bottom navigation. FixedModal background dims immediately and ONLY the sheet slides; shared top fade/shrinking title and action slot Check/Share/none. Food Details is editable FixedModal preserving diary ID, food snapshot, servings/weight, meal dropdown, editable date and Check. Nutrient Totals is read-only FixedModal with Share, dropdown, 37 truthful nutrients and same white collapsible category cards. Shared animated disclosure with Reduce Motion; hide chevron for empty meals. Left-aligned floating confirmations with identical neutral selection material and red destructive text. Food Logs popup compact floating; Insights top selected interval/target and top-five Others one-decimal. Preserve Apple native Liquid Glass, 285ms nav glide, USDA/data/target semantics, current architecture/tests. No new features, broad refactor, speculative dead-file removal or fitmacros-prod modification. Workflow A one guarded main commit only after validation; actual user/native/CI/deploy acceptance separate. .claude mirrors .agents exactly.

# liquid-glass

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA** is binding. Implement genuine native iOS interactive material and motion first, web/PWA/Android fallbacks second. Exactly FloatingModal (short, centered or anchored/auto-flipped, glass container with reflective rim, NO X, tap outside/explicit action/intentional down-drag dismissal) and FixedModal (sustained full-width ~90% bottom-attached sheet with X and SOLID fitmacros-green WHITE Check, safe drafts), plus FullscreenCamera exception. One material owner; subtle directional rim also on SOLID date/check fills. No shadow stacks or visible white ring contours. Follow all six outstanding date/header/confirmation/More Actions/Insights corrections in the modal plan. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md`. **Source migration candidate implemented 22 October; browser/native/user acceptance remains pending;** `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Trigger
**Mandatory** whenever implementing, reviewing, or planning fitmacros UI material, motion, navigation glass, compact popups, interactive floating icon controls, or their fallbacks. The user's chosen Liquid Glass aesthetic is a locked direction; do not argue it away.

## Prerequisites
Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` (**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**), current `docs/DEVELOPMENT_WORKFLOWS.md` (**WORKFLOW_A_STRICT_DIRECT_MAIN**), current `AGENTS.md`, Expo SDK version, Apple HIG Materials and Expo SDK-matched GlassEffect API. Inspect existing source owners before adding primitives. No unsupported iOS runtime claims.

## Procedure
1. **Specify genuine iOS first:** identify native interactive GlassView/system control/popup behavior, Apple motion, press response, potential GlassContainer grouping/morphing, status changes, shape, tint and accessibility. GlassView does not automatically supply the app's gliding selected tab or modal transition.
2. **Implement supported native iOS** via runtime support guards. Current SDK 57 uses `expo-glass-effect` on supported iOS 26+; use `GlassView`, `isInteractive`, `GlassContainer` and documented `glassEffectStyle` animations when appropriate, not imaginary automatic morphing. Avoid animating glass/ancestor opacity to 0 (documented native rendering issue).
3. **Design fallbacks after native:** iPhone Safari and installed PWA use web renderer (not Apple's UIKit glass), with web backdrop filtering and subtle directional glints, virtually no decorative shadows, no uniform visible perimeters or nested rings. Android uses safe platform-compatible equivalent. Desktop keeps distinct adaptive layout. Respect Reduce Motion, Reduce Transparency, contrast, VoiceOver/TalkBack and keyboard/focus.
4. **Apply precise roles:** circular X/back/check and top action group expressive genuine glass; compact confirmation and anchored menu frosted glass *containers* with calm semantic actions; bottom nav restrained glass; active tab soft silver-gray fill and SHARP accent-green icon/label; date pill mostly solid accent with selective shiny edge; period navigation calm translucent; charts, goal cards, food cards and mini cards solid ordinary surfaces.
5. **Honor blur/nav decisions:** REMOVE separate bottom blur-fade at next authorized UI implementation; KEEP and balance strong gradual top blur without hard opaque cutoff or readable overlap; preserve selected-date authority and existing animated bottom highlight glide.
6. **Verify honestly:** iOS native device/simulator material/motion and accessibility need real runtime evidence; Vercel/browser checks cannot be relabeled native PASS. Preserve user visual approval as separate gate. Workflow A remains one guarded direct-main Lab commit; Workflow B/native signing only if user explicitly selects it.

## Output
One canonical material/motion component ownership map, platform adaptations, reduced-effect behavior, affected source/test changes when authorized, and separate source/web/native/user evidence. For docs-only tasks, record pending code corrections, not fictitious UI implementation.

## Acceptance
Native-first visual/interaction spec implemented on supported runtime when access exists; faithful fallback quality; clear crisp foreground; no shadow glow/extra concentric rings; no bottom blur overlay; calibrated progressive top fade; preserved navigation and date behavior. Never claim native motion tested without device evidence.

## Recovery
Inspect actual native platform and screenshot/gesture evidence; correct the smallest shared material primitive, not add more borders/shadows. Guard unsupported iOS APIs and fall back gracefully; keep domain/actions and original animations.

## Anti-pattern
No web-first fake glass treated as source of truth, no applying glass to every ordinary card, no opaque default web substitute for user-required glass fallback, no stacking custom rims over Apple native glass, no glowy nav text/icons, no decorative heavy shadow, no unsupported claims about Expo motion or automatic glass popups, no Work/branch/preview/sandbox drift.

## Example
For bottom navigation: support native iOS system glass with interactive material where valid; preserve animated indicator glide; selected state uses subtle silver-gray background with crisp green label/icon. Browser/PWA/Android mimic calmly. Remove the independent bottom fade; keep the stronger gradual top fade. Label signed-iOS tests NOT TESTED until actually executed.
