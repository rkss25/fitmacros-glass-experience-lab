---
name: design-system-and-visual-craft
description: "Use when adding tokens, components, typography, icons, motion or reviewing consistency."
---

> **LATEST USER-APPROVED iOS DEFAULTS — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Design system: one premium fitmacros identity

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, active engineering/shared UX and latest user approval. Workflow A is the default; Workflow B requires explicit selection.

> **13 November 2026 latest user authorization:** Four native system tabs (Logs, Insights, Library, Outlook) and a separate Apple glass Plus; fallback four-route capsule + detached Plus. A hidden native `/log` trigger only preserves legacy routing. Reuse `InsetPressHighlight` for Widget Manager and contextual-menu pill feedback; do not fork highlight visuals. Earlier five-slot/center-Plus prose below is historical and superseded. Maintain single shared state/action owners and reserve runtime/device/visual acceptance until real evidence. [Correction ledger](../../../docs/DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).


## Trigger
Tokens, typography, spacing, buttons, menus, list rows, motion, touch/focus and visual consistency.

## Procedure
1. Share semantic accent, neutral surface, meal/nutrient colors, typography ROLES, meaningful spacing, layout hierarchy and accessible behavior across all platforms.
2. Preserve restrained FoodNoms-inspired hierarchy: a color difference is not permission to bold all labels. Avoid global font, radius and press changes.
3. Keep polished ordinary motion and tap feedback shared when appropriate. Do not flatten all interactions or downgrade fallback just to eliminate glass.
4. Native system components and Liquid Glass are owned by Apple. Do not manually recreate an iOS menu, sheet, toolbar, selected state or glass physics. Fallback uses premium non-glass alternatives without imitation bloom/halo/rim/refraction.
5. Distinguish page grouped rows with outer contour/inner separators from contextual floating action menus. Different semantic roles need not share anatomy.
6. Audit all consumers before changing shared primitives. During iteration review actual screenshots/taps instead of adding new permanent visual-contract tests. Only user-approved durable behavior may later justify screenshot automation.
7. Preserve fitmacros blue #007AFF light / #0A84FF dark and nutrient palette; respect safe area, text scaling, Reduce Motion, accessibility and no new console noise.

## Output
Owner map, role semantics, rendering evidence and explicitly pending user acceptance. Prior Nov 6/7 fallback full-glass capsule bloom/190ms spec is **SUPERSEDED** by the 11 Nov decision; historic Git preserves it.

## Screenshot-corrective guard (11 Nov 2026)
Native List and fallback Library/Settings must use the **same existing source icon roles**, not substitute arbitrary SF images. Keep context menu and page list separate roles while giving inner dividers a deliberate complete visual span. Disclosure headers and chevrons receive **no background-fill press feedback**; only menu action/result rows and expressly approved roles receive their own single feedback plane. All Widget Manager sections initially expanded; independent toggling still works. Typography has restrained, role-based weights and muted support labels; Foodnoms references are qualitative, NOT a license to set all text bold or hardcode an unauthorised numerical typography grid. Check [user screenshot evidence](../../../docs/PHASE2_SCREENSHOT_CORRECTIVE_2026-11-11.md). Real device menu/icon rendering must be inspected before claiming closure; no new premature pixel/regex tests.

## 12 November component reuse and anatomy gate
Do not let native-only presentation adapters create separate definitions of confirmation actions, menu commands, field label/value state, or notification content. Native SwiftUI menu actions use supported icon props; keep shared semantic icon mapping/callbacks rather than disappearing icons. All confirmations (Clear Day/Delete/Discard) derive from the shared ConfirmationActions. Copy Day selection label/value/chevron must share one baseline in a single field. Notifications have one grouped content list and content-aware sheet height, not 90% blank surface. Do not introduce arbitrary small CTAs; size by action role and preserve 44pt header actions. Match calendar today/selected distinctions where native APIs permit and explicitly report unachievable native cell styling rather than faking Apple glass. See `docs/PHASE2_SHARED_CONTROL_CORRECTIVE_2026-11-12.md` and verify on actual device.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## 13 November shared design consistency correction
Read [latest 12-finding source/acceptance report](../../../docs/POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), then check **all consumers** rather than a single screenshot. A contextual popup menu is not a grouped Settings/Library page list: no row dividers unless genuine sections, while page lists keep separators. Every text-only action uses `MatteAction kind="text"` for an opacity-only foreground response, no gray/colored rectangular press fill; filled buttons/chips/selectable options stay their own roles. Do not introduce another action wrapper, tiny button role or one-off pressed color. List chevrons must remain visible under the shared pressed row in both palettes. Use `sharedMenuEstimatedHeight` for anchored popup geometry. Fallback month/year navigation uses `MonthYearWheelPicker` with two independent vertical snapping wheels and no year keyboard, whereas linked iOS uses its genuine UIKit calendar. Native iOS Library creation menu MUST reuse the exact same Lucide `Icon` definitions as its category rows; the action stays a SwiftUI `Menu` and native hosted custom content requires real iPhone testing. Always preserve original menu/actions/data and platform-native interactions. Source passing does **not** mean cross-platform visual parity or approval.

## 13 November NF corrective — shared owner, every consumer
See `docs/NATIVE_FIRST_NF_CORRECTIVE_LEDGER_2026-11-13.md`. Before any visual fix, enumerate equivalent native and fallback consumers and distinguish native system vs ordinary fallback feedback. Use the shared confirmations, shared DOB field/bounded date, shared weekly pace presets, native exclusive Picker vs multi-select Menu/Toggle, and 44pt control hit bounds. Do not restore a row-shaped contextual highlight, divergent Delete/Reset buttons, typed DOB, or obsolete source-shape style tests. Treat physical native menu icon and header-motion feasibility as PENDING until device evidence, not an invitation to swap icons arbitrarily.
