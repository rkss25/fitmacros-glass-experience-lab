---
name: liquid-glass
description: "Mandatory native-iOS Liquid Glass and shared UI ownership for tabs, menus, modals, calendars and interaction feedback."
---

> **14 NOV 2026 NATIVE ENGINEERING SOURCE CHECKPOINT:** Always re-pin and record the actual current GitHub main before each review. iOS-only `app.json` and missing calendar podspec are corrected at source; `ios:prepare` must prove CocoaPods linkage. Do not conflate CocoaPods syntax with Swift/Xcode compilation, or source inspection with iPhone UI. Shell, native toolbar, modals, GlassControl interaction ownership and device/a11y remain unresolved. Historical web/Android custom-control rules are not active. [Current classified issue register](../../../docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).


> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, shape, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheet behavior must be left to Apple. NO hand-crafted native glass capsule, custom day-highlighter/spring, forced blue selected day, custom picker wheel, hidden system indicators or native animation durations. Preserve the React Native/Expo + SwiftUI/UIKit hybrid and app-specific content, with iOS-only support, the existing three tabs + system-prominent Plus and shared native segmented controls. Older conflicting claims below are **HISTORICAL**. See [current owner map, code migration and P1 open shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); no Xcode/device PASS.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Liquid Glass: system-first platform ownership

> **HISTORICAL/SUPERSEDED 14 Nov intermediate date/period control rule (do not implement):** The shared native iOS date strip uses `DayCarousel.ios.tsx`: unselected today blue text without an individual fill, selected date blue fill/white text, system glass capsule and SwiftUI buttons. All metric/Goal period navigation consumes `PeriodNavPill.ios.tsx`, one smaller real SwiftUI glass capsule. Never rebuild these controls per screen or restyle them from the dormant RN fallback. Review [native integrated phases and open gates](../../../docs/IOS_NATIVE_INTEGRATED_PHASES_2026-11-14.md). Hardware swipe/native-button arbitration and visual acceptance remain pending.

**Governing authority:** current Apple-standard iOS policy -> `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md`; historical context -> `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) requires explicit user selection. Never automatically switch workflows.

> **HISTORICAL 13 November detached-Plus experiment — SUPERSEDED:** Four native system tabs (Logs, Insights, Library, Outlook) and a separate Apple glass Plus; fallback four-route capsule + detached Plus. A hidden native `/log` trigger only preserves legacy routing. Reuse `InsetPressHighlight` for Widget Manager and contextual-menu pill feedback; do not fork highlight visuals. Earlier five-slot/center-Plus prose below is historical and superseded. Maintain single shared state/action owners and reserve runtime/device/visual acceptance until real evidence. [Correction ledger](../../../docs/DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).


## Trigger and prerequisites
Use for native iOS navigation, controls, menus, modal sheets, visual materials, feedback, fallback adaptations or Liquid Glass. Read current real source/consumers at pinned main, the approved role, Apple HIG and Expo UI version-matched component APIs; review screenshots and actual supported native build.

## Rules and procedure
1. Native iOS system controls own their natural shapes, Liquid Glass materials, highlight, pressed/selected transitions, menus, context menus, sheets, pickers, native lists, gestures and dismissal. Prefer SwiftUI/UIKit, not custom React Native imitation.
2. Preserve THREE native destination tabs plus ONE trailing native system `prominent` Log trigger on iOS 27/Xcode 27. No fallback capsule or arbitrary Plus tint. Use SwiftUI-native segment control for content tabs. Never add an absolute-positioned native Plus overlay, custom glass physics, or a fifth inline fallback slot. Retain canonical SwiftUI day-grid/native wheel, supported menu controls and Copy/Move semantics.
3. Only native iOS is active. Maintain branded React Native product content while Apple SwiftUI/UIKit owns native glass, feedback, gesture, selection and system transitions. Non-iOS fallback development is suspended.
4. Never conflate contextual Menu with grouped Settings/Library page lists; two semantic roles can share action data without sharing renderer geometry.
5. Preserve accessibility, safe area, Reduce Motion and Reduce Transparency; avoid custom backgrounds that obstruct system material; document platform-specific exceptions.
6. Require real native visual/device QA for iOS changes; avoid test locks on unapproved geometry or animation. Retain functional/domain and engineering gates.

## Output and acceptance
Report exact source owners and consumers, system-native feasibility, justified exceptions and separately executed source, web, native/device and user visual gates. In Phase 0 only docs/test-governance are authorized; UI source migration belongs to master-plan Phases 1–6. Never call native screen PASS without real execution.

## Historical clarification
Nov 6/7 fallback whole-capsule 1.13x bloom and 190ms dwell were once accepted and are preserved in Git, but **SUPERSEDED on 11 Nov**. Do not restore them because a dated log or regression test still mentions them.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 5 interaction reliability integration — 12 November 2026
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its five transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

