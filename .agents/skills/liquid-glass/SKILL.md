---
name: liquid-glass
description: "Mandatory native-iOS Liquid Glass and shared UI ownership for tabs, menus, modals, calendars and interaction feedback."
---

> **13 Nov 2026 Phase 3 shared native-modal authority:** [Phase 3 implementation and pending iPhone checks](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE3_2026-11-13.md). `ModalPresentation.FixedModal` is the only notifications/tasks fixed-sheet renderer; compact bodies measure intrinsic content under a viewport cap while full-height task forms still scroll. Fixed and Go to Date calendar floating headers reuse `ModalActionGlyph` and `HEADER_ACTION_SIZE` without changing genuine native `GlassControl` material/feedback. One native `NativeValueMenu` within `MealChoiceField` owns Source/Destination trigger dimensions and selection; shared `ConfirmationActions` owns the gated destructive action including pending button behavior. Do not introduce per-screen modal/confirmation clones or treat web builds as Swift/UI visual PASS.

> **13 Nov 2026 Phase 2 native-header ownership:** Read [current Phase 2 corrective](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE2_2026-11-13.md). Canonical 44pt action slot/capsule width and glyph geometry live in `headerMaterialMath.ts` + `HeaderActionGlyph.tsx`. The native SwiftUI Host occupies only the visible capsule width; its maximum-width reservation does not capture touches. Retain Apple's native glass, native Menu and system motion rather than adding artificial icon glow, dwell or glass physics. Secondary Back/Create reuse one glyph owner. Exact Library icon fidelity in supported native Menu rows still needs physical iPhone review; SF Symbol adaptation does not prove glyph identity. No device PASS from source or web builds.

> **13 Nov 2026 native correction (supersedes historical four+detached approval):** The latest source target is one authentic Apple-owned five-position `NativeTabs` bar (Logs / Insights / center Log action / Library / Outlook), with no overlapping floating Plus. Fallback shares five structural slots but not Apple glass imitation. Native menu SF icons are only semantic adapters, not glyph-identical Lucide assets; verify and seek explicit visual acceptance. Swift calendar day states, wheels/range, shared FixedModal Notifications, and NativeValueMenu/MealChoiceField require new iPhone build/evidence. See [Phase 1 corrective contract](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md). Do not infer device PASS from web source/build.

> **13 Nov screenshot override (higher priority than earlier dated notes):** Native Notifications must use the same canonical `FixedModal` owner/geometry as other sustained sheets, not `NativeNotificationsSheet`. `PageHeader` Back/Create circles share 44pt `GlassControl`. The explicit today-versus-selected blue requirement is not achievable through UICalendarView's public styling alone: use the single SwiftUI day-grid module with native month/year wheel Pickers, and the graphical fallback on unlinked iOS builds; both preserve the same date callback and feature semantics. Detached blue Plus overlapping native Outlook is NOT ACCEPTED; earlier text calling it locked approval is historical and inaccurate. Require genuine iOS rebuild/screenshot evidence.

# Liquid Glass: system-first platform ownership

**Governing authority:** current user decision -> `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) requires explicit user selection. Never automatically switch workflows.

> **13 November 2026 latest user authorization:** Four native system tabs (Logs, Insights, Library, Outlook) and a separate Apple glass Plus; fallback four-route capsule + detached Plus. A hidden native `/log` trigger only preserves legacy routing. Reuse `InsetPressHighlight` for Widget Manager and contextual-menu pill feedback; do not fork highlight visuals. Earlier five-slot/center-Plus prose below is historical and superseded. Maintain single shared state/action owners and reserve runtime/device/visual acceptance until real evidence. [Correction ledger](../../../docs/DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).


## Trigger and prerequisites
Use for native iOS navigation, controls, menus, modal sheets, visual materials, feedback, fallback adaptations or Liquid Glass. Read current real source/consumers at pinned main, the approved role, Apple HIG and Expo UI version-matched component APIs; review screenshots and actual supported native build.

## Rules and procedure
1. Native iOS system controls own their natural shapes, Liquid Glass materials, highlight, pressed/selected transitions, menus, context menus, sheets, pickers, native lists, gestures and dismissal. Prefer SwiftUI/UIKit, not custom React Native imitation.
2. Preserve one genuine four-destination native bottom bar (Logs/Insights/Library/Outlook) with separate native-glass Plus, current functional routes, system graphical dates, compact checked Toggle menus and meaningful Copy/Move actions. Assess system toolbar/control group alternatives before custom header motion.
3. On fallback, DO NOT recreate Liquid Glass blur/refraction/halo/bloom/rim dynamics or mandate 1.13x/190ms feedback. Present the **same premium fitmacros application**, keeping branded visuals, same functional structure and PURPOSEFUL ordinary shared screen/data/selection/reorder/press motion.
4. Never conflate contextual Menu with grouped Settings/Library page lists; two semantic roles can share action data without sharing renderer geometry.
5. Preserve accessibility, safe area, Reduce Motion and Reduce Transparency; avoid custom backgrounds that obstruct system material; document platform-specific exceptions.
6. During exploratory UI iterations, use evidence-based visual/device QA; do not generate tests locking unapproved fallback pixels/timing. Retain actual functional/domain tests and engineering gates.

## Output and acceptance
Report exact source owners and consumers, system-native feasibility, justified exceptions and separately executed source, web, native/device and user visual gates. In Phase 0 only docs/test-governance are authorized; UI source migration belongs to master-plan Phases 1–6. Never call native screen PASS without real execution.

## Historical clarification
Nov 6/7 fallback whole-capsule 1.13x bloom and 190ms dwell were once accepted and are preserved in Git, but **SUPERSEDED on 11 Nov**. Do not restore them because a dated log or regression test still mentions them.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 5 interaction reliability integration — 12 November 2026
Inspect [Phase 5 findings and proof limits](../../../docs/PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md). Reuse the shared `interactionLifecycle.ts` AppState/blur recovery and `transparencyPreference.ts` accessibility store; do not reinstall listeners per control. The fallback tab capsule can animate, but its five transparent 44pt Pressables must remain fixed outside the transformed visual and keep semantic labels/selected state. Floating popups use title-only drag; anchored menus must be positioned before reveal; modals must recover translation and ignore stale closes. Log commits use the existing submission gate, preserving data semantics. These are SOURCE correctness improvements; do not claim real tap success, FPS or native accessibility before executing the final campaign. Preserve Apple's genuine SwiftUI/GlassView, all domain tests, ordinary shared screen transitions and the user's chosen development-first sequencing.

