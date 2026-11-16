---
name: adaptive-cross-platform-ui
description: "Use for any destination on desktop, mobile browser, PWA, iOS or Android."
---

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


> **14 NOV 2026 LATEST EXPLICIT USER NAVIGATION:** Exactly three regular destinations **Logs, Insights, Library** plus one visually separate, untinted native system `prominent` Plus (iOS 27; no overlapping overlay). Fallback is a three-route capsule plus separate neutral Plus. **Outlook is not a main tab**; the existing Simulator is under Insights as `Insights | Simulator` section tabs (one shared `SegmentedTabs` for metric detail and Insights, using real native `NativePeriodTabs` on iOS and the original sliding selector on web/Android). Preserve one projection/scenario/chart/PDF owner, full-page Plus logging, old `/outlook` redirect and existing `/simulator` route. All earlier four-main-tab or five-in-one source instructions below are **HISTORICAL / SUPERSEDED FOR NAVIGATION**. Do not change unrelated UI, domain, motion or claim device visual PASS. [Current decision](../../../docs/INSIGHTS_SIMULATOR_NAVIGATION_2026-11-14.md).
> **SHARED FIRST — segmented controls:** Both metric detail and Insights must consume the SAME `SegmentedTabs` renderer. Native iOS uses the genuine system `NativePeriodTabs`; web/Android/PWA retain the original detailed-metric sliding selector. Do not introduce another per-screen `MatteAction` row, animation or material. Verify both consumers together.



> **HISTORICAL 14 NOV SNAPSHOT — SUPERSEDED:** The former four-regular-tab plan predates the current three regular destinations plus separate Plus. See [historical checkpoint](../../../docs/NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md).



> **HISTORICAL 13 NOV 2026 PHASES 1–6 SOURCE CHECKPOINT (NAV SUPERSEDED):** This Lab's latest corrective plan has one Apple-owned five-position `NativeTabs` bar (Logs, Insights, center Log, Library, Outlook) with no mounted detached Plus; real SwiftUI headers/native Menu, one shared `FixedModal`, date calendar, confirmation, list and text-action semantics; premium non-glass fallback shares functionality/structure and normal motion. Phase 4 date constraints/42-cell calendar/wheel, Phase 5 list-arrow/text feedback and Phase 6 audit/governance are tracked in [the current combined corrective record](../../../docs/IOS_NATIVE_CORRECTIVE_PHASES4_TO6_2026-11-13.md) and [the 36-finding acceptance matrix](../../../docs/IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md). Historical four+detached Plus rules below are SUPERSEDED, not instructions. Do not claim Swift compilation, native rendering, device gestures, accessibility or user approval from source/web builds.

> **13 Nov 2026 Phase 3 shared native-modal authority:** [Phase 3 implementation and pending iPhone checks](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE3_2026-11-13.md). `ModalPresentation.FixedModal` is the only Notifications/tasks fixed-sheet renderer; compact bodies measure intrinsic content under a viewport cap while full-height task forms still scroll. Fixed and Go to Date calendar floating headers reuse `ModalActionGlyph` and `HEADER_ACTION_SIZE` without changing native `GlassControl` material/feedback. One native `NativeValueMenu` within `MealChoiceField` owns Source/Destination trigger dimensions and selection; shared `ConfirmationActions` owns gated destructive actions with pending button behavior. Do not introduce per-screen modal/confirmation clones or treat web builds as Swift/UI visual PASS.
> **HISTORICAL 13 NOV native correction (superseded by 14 Nov prominent Plus decision):** The latest source target is one authentic Apple-owned five-position `NativeTabs` bar (Logs / Insights / center Log action / Library / Outlook), with no overlapping floating Plus. Fallback shares five structural slots but not Apple glass imitation. Native menu SF icons are only semantic adapters, not glyph-identical Lucide assets; verify and seek explicit visual acceptance. Swift calendar day states, wheels/range, shared FixedModal Notifications, and NativeValueMenu/MealChoiceField require new iPhone build/evidence. See [Phase 1 corrective contract](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md). Do not infer device PASS from web source/build.


# Adaptive cross-platform UI: one premium experience

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `AGENTS.md`, active engineering/shared UX. Workflow A is the default; Workflow B requires explicit user selection.

> **13 November 2026 latest user authorization:** Four native system tabs (Logs, Insights, Library, Outlook) and a separate Apple glass Plus; fallback four-route capsule + detached Plus. A hidden native `/log` trigger only preserves legacy routing. Reuse `InsetPressHighlight` for Widget Manager and contextual-menu pill feedback; do not fork highlight visuals. Earlier five-slot/center-Plus prose below is historical and superseded. Maintain single shared state/action owners and reserve runtime/device/visual acceptance until real evidence. [Correction ledger](../../../docs/DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).


## Trigger
Any desktop web, mobile browser, PWA, Android or native iOS surface.

## Procedure
1. Pin actual source and map screen structure, action/data callbacks, typography/color/spacing semantics and platform consumers.
2. Preserve SAME premium fitmacros identity and four native iOS destinations (Logs/Insights/Library/Outlook) plus one detached Plus with equivalent reachable destinations on fallback.
3. Share useful ordinary screen/data transitions, chart motion, expand/collapse, regular tap feedback and selection/reorder behavior; keep functional state identical.
4. Let iOS-native components own native menus/lists/sheets/pickers/system Liquid Glass and interactions. Use polished fallback components appropriate to pointer/touch/platform; never fake Apple glass optics or lock glass timing.
5. Treat floating contextual menus and grouped page lists as different semantic roles. Do not force identical pixels or bad component sharing.
6. Check responsive layout, keyboard, focus, safe areas and controls in real viewports/devices where available. Report NOT TESTED otherwise.

## Output
Role/consumer/platform map, purposeful differences and genuine rendered evidence. No permanent experimental visual style tests before user acceptance.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 5 interaction reliability integration — 12 November 2026
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its four transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

## 13 November shared design consistency correction
Read [latest 12-finding source/acceptance report](../../../docs/POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), then check **all consumers** rather than a single screenshot. A contextual popup menu is not a grouped Settings/Library page list: no row dividers unless genuine sections, while page lists keep separators. Every text-only action uses `MatteAction kind="text"` for an opacity-only foreground response, no gray/colored rectangular press fill; filled buttons/chips/selectable options stay their own roles. Do not introduce another action wrapper, tiny button role or one-off pressed color. List chevrons must remain visible under the shared pressed row in both palettes. Use `sharedMenuEstimatedHeight` for anchored popup geometry. Fallback month/year navigation uses `MonthYearWheelPicker` with two independent vertical snapping wheels and no year keyboard, whereas linked iOS uses its genuine UIKit calendar. Native iOS Library creation menu MUST reuse the exact same Lucide `Icon` definitions as its category rows; the action stays a SwiftUI `Menu` and native hosted custom content requires real iPhone testing. Always preserve original menu/actions/data and platform-native interactions. Source passing does **not** mean cross-platform visual parity or approval.

## 13 November NF corrective — shared owner, every consumer
See `docs/NATIVE_FIRST_NF_CORRECTIVE_LEDGER_2026-11-13.md`. Before any visual fix, enumerate equivalent native and fallback consumers and distinguish native system vs ordinary fallback feedback. Use the shared confirmations, shared DOB field/bounded date, shared weekly pace presets, native exclusive Picker vs multi-select Menu/Toggle, and 44pt control hit bounds. Do not restore a row-shaped contextual highlight, divergent Delete/Reset buttons, typed DOB, or obsolete source-shape style tests. Treat physical native menu icon and header-motion feasibility as PENDING until device evidence, not an invitation to swap icons arbitrarily.
