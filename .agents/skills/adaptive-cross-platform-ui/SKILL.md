---
name: adaptive-cross-platform-ui
description: "Use for any destination on desktop, mobile browser, PWA, iOS or Android."
---

> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Native iOS adaptive UI — web/Android deferred

**Governing authority:** current Apple-standard native policy, `AGENTS.md`, active engineering/shared UX; the earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is historical. Workflow A is the default; Workflow B requires explicit user selection.

> **HISTORICAL/SUPERSEDED 13 November 2026 navigation authorization:** Four native system tabs (Logs, Insights, Library, Outlook) and a separate Apple glass Plus; fallback four-route capsule + detached Plus. A hidden native `/log` trigger only preserves legacy routing. Reuse `InsetPressHighlight` for Widget Manager and contextual-menu pill feedback; do not fork highlight visuals. Earlier five-slot/center-Plus prose below is historical and superseded. Maintain single shared state/action owners and reserve runtime/device/visual acceptance until real evidence. [Correction ledger](../../../docs/DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).


## Trigger
Any native iOS screen, SwiftUI host, system-control boundary or shared React Native iPhone layout.

## Procedure
1. Pin actual source and map screen structure, action/data callbacks, typography/color/spacing semantics and platform consumers.
2. Preserve fitmacros identity and the exact current native system navigation: Logs, Insights, Library, plus one separate system-prominent Plus. Simulator remains within Insights.
3. Preserve app-owned content/data motion where needed; let Apple system controls exclusively own native press, selection, gestures and animation.
4. Use supported Apple native menus, lists, sheets, pickers and Liquid Glass; do not add a non-iOS fallback or handmade Apple glass implementation.
5. Treat floating contextual menus and grouped page lists as different semantic roles. Do not force identical pixels or bad component sharing.
6. Check iPhone sizes, keyboard, focus, safe areas, Dynamic Type, Reduce Motion/Transparency and VoiceOver on real native builds; report NOT TESTED otherwise.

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
