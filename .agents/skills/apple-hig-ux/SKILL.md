---
name: apple-hig-ux
description: "Use for screen flows, labels, hierarchy, navigation, content density and interaction states."
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md` first. Work only on native iOS presentation, while preserving RN/Expo domain/data/routing and required Metro/pod/autolinking dependencies. The Android/web/PWA visual fallback and design parity workflow in historical `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is superseded. Keep distinct calendar, Logs week, DOB wheel; three modal variants; grouped glass header, single glass Check/Today variants; three native tabs plus prominent Plus. No screen clones, parallel native feedback, detached Plus or silent iOS calendar fallback. Source-only work is not native build/device PASS; follow Workflow A guard and record outstanding gates.

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


> **14 NOV 2026 LATEST EXPLICIT USER NAVIGATION:** Exactly three regular destinations **Logs, Insights, Library** plus one visually separate, untinted native system `prominent` Plus (iOS 27; no overlapping overlay). Fallback is a three-route capsule plus separate neutral Plus. **Outlook is not a main tab**; the existing Simulator is under Insights as `Insights | Simulator` section tabs (one shared `SegmentedTabs` for metric detail and Insights, using real native `NativePeriodTabs` on iOS and the original sliding selector on web/Android). Preserve one projection/scenario/chart/PDF owner, full-page Plus logging, old `/outlook` redirect and existing `/simulator` route. All earlier four-main-tab or five-in-one source instructions below are **HISTORICAL / SUPERSEDED FOR NAVIGATION**. Do not change unrelated UI, domain, motion or claim device visual PASS. [Current decision](../../../docs/INSIGHTS_SIMULATOR_NAVIGATION_2026-11-14.md).
> **SHARED FIRST — segmented controls:** Both metric detail and Insights must consume the SAME `SegmentedTabs` renderer. Native iOS uses the genuine system `NativePeriodTabs`; web/Android/PWA retain the original detailed-metric sliding selector. Do not introduce another per-screen `MatteAction` row, animation or material. Verify both consumers together.



> **HISTORICAL 14 NOV SNAPSHOT — SUPERSEDED:** The former four-regular-tab plan predates the current three regular destinations plus separate Plus. See [historical checkpoint](../../../docs/NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md).



> **HISTORICAL 13 NOV 2026 PHASES 1–6 SOURCE CHECKPOINT (NAV SUPERSEDED):** This Lab's latest corrective plan has one Apple-owned five-position `NativeTabs` bar (Logs, Insights, center Log, Library, Outlook) with no mounted detached Plus; real SwiftUI headers/native Menu, one shared `FixedModal`, date calendar, confirmation, list and text-action semantics; premium non-glass fallback shares functionality/structure and normal motion. Phase 4 date constraints/42-cell calendar/wheel, Phase 5 list-arrow/text feedback and Phase 6 audit/governance are tracked in [the current combined corrective record](../../../docs/IOS_NATIVE_CORRECTIVE_PHASES4_TO6_2026-11-13.md) and [the 36-finding acceptance matrix](../../../docs/IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md). Historical four+detached Plus rules below are SUPERSEDED, not instructions. Do not claim Swift compilation, native rendering, device gestures, accessibility or user approval from source/web builds.

> **13 Nov 2026 Phase 3 shared native-modal authority:** [Phase 3 implementation and pending iPhone checks](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE3_2026-11-13.md). `ModalPresentation.FixedModal` is the only notifications/tasks fixed-sheet renderer; compact bodies measure intrinsic content under a viewport cap while full-height task forms still scroll. Fixed and Go to Date calendar floating headers reuse `ModalActionGlyph` and `HEADER_ACTION_SIZE` without changing genuine native `GlassControl` material/feedback. One native `NativeValueMenu` within `MealChoiceField` owns Source/Destination trigger dimensions and selection; shared `ConfirmationActions` owns the gated destructive action including pending button behavior. Do not introduce per-screen modal/confirmation clones or treat web builds as Swift/UI visual PASS.

> **13 Nov 2026 Phase 2 native-header ownership:** Read [current Phase 2 corrective](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE2_2026-11-13.md). Canonical 44pt action slot/capsule width and glyph geometry live in `headerMaterialMath.ts` + `HeaderActionGlyph.tsx`. The native SwiftUI Host occupies only the visible capsule width; its maximum-width reservation does not capture touches. Retain Apple's native glass, native Menu and system motion rather than adding artificial icon glow, dwell or glass physics. Secondary Back/Create reuse one glyph owner. Exact Library icon fidelity in supported native Menu rows still needs physical iPhone review; SF Symbol adaptation does not prove glyph identity. No device PASS from source or web builds.
> **HISTORICAL 13 NOV native correction (superseded by 14 Nov prominent Plus decision):** The latest source target is one authentic Apple-owned five-position `NativeTabs` bar (Logs / Insights / center Log action / Library / Outlook), with no overlapping floating Plus. Fallback shares five structural slots but not Apple glass imitation. Native menu SF icons are only semantic adapters, not glyph-identical Lucide assets; verify and seek explicit visual acceptance. Swift calendar day states, wheels/range, shared FixedModal Notifications, and NativeValueMenu/MealChoiceField require new iPhone build/evidence. See [Phase 1 corrective contract](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md). Do not infer device PASS from web source/build.


# Apple HIG and UX: native defaults first

**Governing authority:** `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` and latest explicit user decision. Workflow A is default; Workflow B requires explicit selection.

## Trigger
Native Apple interface hierarchy, menus/lists/controls, navigation, modals, interaction flow.

## Procedure
1. Read the current Apple HIG and Expo UI SDK-version documentation. Prefer SwiftUI/UIKit standard components and system-provided material, animation, feedback, gestures, focus and dismissal. Build custom native controls only when genuinely required.
2. Protect functional structure and user-approved fitmacros branding. Use standard menus for tap actions, context menus for long press, proper lists/sections for page content, native date selection and sheets where available. Avoid superficial home-built Liquid Glass.
3. Maintain the same premium information hierarchy/regular product motion and feature outcomes on non-iOS platforms without demanding iOS glass pixels or physics.
4. Check native keyboard, VoiceOver, dynamic type, safe areas, Reduce Motion/Transparency and first-tap reliability on actual hardware or label unverified.

## Output
Source-backed native API owner/limitation matrix and actual device evidence; no experimental fallback visual lock tests.

## Fitmacros-specific iPhone feedback (11 Nov 2026)
The native List default label-indented separator is an Apple convention, not an immutable fitmacros requirement: use supported SwiftUI `alignmentGuide('listRowSeparatorLeading',0)` where the reviewed grouped-list contour needs full-width internal separators, while keeping Apple List semantics. Reuse approved existing Lucide icons via supported `RNHostView` rather than inventing unrelated SF Symbols for Library; confirm actual Menu-item rendering on hardware because system menus constrain custom content. A native Menu retains Apple's native feedback—do not simulate an RN delayed/glass press layer inside it. Disclosure headers have no painted pressed fill, and Widget Manager categories open expanded by default. Verify against actual iPhone screenshots and interaction recordings, not an appeal to the HIG alone.

## 12 November native shared-control corrective
Always check native SDK-specific menu APIs before customising Menu items. Expo SwiftUI `Menu` supports a React Native view as the *trigger* but does not reliably render custom RNHostView as an action `Button` label; provide `label` + `systemImage` per native action while reusing shared menu semantics/callbacks. Calendar user requirement: unselected current day accent glyph without fill, selected day accent fill/white foreground; UIKit `UICalendarView` is now the Apple native source implementation. Exact special-today styling is not fully configurable; actual device acceptance is mandatory. Confirmations share one body/control grammar across native/fallback even where platform presentation is different. Avoid stacking native alerts over task Modals.

## 13 November native-specific validation boundary
Use a genuine `DatePicker` with `range` for birthday selection, and native `Picker` for exclusive choices; `Menu`/`Toggle` remains for multi-choice. Keep one native system header capsule and correct platform-driven interaction. On SDK58, hosted RNHostView is not guaranteed to appear in a SwiftUI menu action label: preserve the exact approved Library icon identities and report a reproducible iPhone failure before requesting a supported asset-backed native alternative. Do not claim icon rendering fixed from TypeScript or a web build. Complex RN task sheets are documented exceptions rather than proof of fully native system sheets.
