---
name: repo-audit-and-cleanup
description: "Use for whole-repository health checks, source-to-decision preservation audits, governance/instruction conflict cleanup, dependency or file removal, and safe restoration."
---

> **16 NOV 2026 — MANDATORY OWNER-FIRST RULE:** Read [Shared Component Ownership](../../../docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before changing any UI. On the current native iOS-first Expo/RN + SwiftUI/UIKit hybrid, one canonical iOS component per semantic role must serve all consumers. Inventory owner/callers/duplicates first; fix once and migrate all callers. No screen-local clones or silent React Native fallback on iOS; preserve other platforms without actively redesigning them. Source checks are not device/user acceptance. Historical contradictory text in this skill is superseded.


> **14 NOV 2026 LATEST EXPLICIT USER NAVIGATION:** Exactly three regular destinations **Logs, Insights, Library** plus one visually separate, untinted native system `prominent` Plus (iOS 27; no overlapping overlay). Fallback is a three-route capsule plus separate neutral Plus. **Outlook is not a main tab**; the existing Simulator is under Insights as `Insights | Simulator` section tabs (one shared `SegmentedTabs` for metric detail and Insights, using real native `NativePeriodTabs` on iOS and the original sliding selector on web/Android). Preserve one projection/scenario/chart/PDF owner, full-page Plus logging, old `/outlook` redirect and existing `/simulator` route. All earlier four-main-tab or five-in-one source instructions below are **HISTORICAL / SUPERSEDED FOR NAVIGATION**. Do not change unrelated UI, domain, motion or claim device visual PASS. [Current decision](../../../docs/INSIGHTS_SIMULATOR_NAVIGATION_2026-11-14.md).
> **SHARED FIRST — segmented controls:** Both metric detail and Insights must consume the SAME `SegmentedTabs` renderer. Native iOS uses the genuine system `NativePeriodTabs`; web/Android/PWA retain the original detailed-metric sliding selector. Do not introduce another per-screen `MatteAction` row, animation or material. Verify both consumers together.



> **HISTORICAL 14 NOV SNAPSHOT — SUPERSEDED:** The former four-regular-tab plan predates the current three regular destinations plus separate Plus. See [historical checkpoint](../../../docs/NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md).



> **HISTORICAL 13 NOV 2026 PHASES 1–6 SOURCE CHECKPOINT (NAV SUPERSEDED):** This Lab's latest corrective plan has one Apple-owned five-position `NativeTabs` bar (Logs, Insights, center Log, Library, Outlook) with no mounted detached Plus; real SwiftUI headers/native Menu, one shared `FixedModal`, date calendar, confirmation, list and text-action semantics; premium non-glass fallback shares functionality/structure and normal motion. Phase 4 date constraints/42-cell calendar/wheel, Phase 5 list-arrow/text feedback and Phase 6 audit/governance are tracked in [the current combined corrective record](../../../docs/IOS_NATIVE_CORRECTIVE_PHASES4_TO6_2026-11-13.md) and [the 36-finding acceptance matrix](../../../docs/IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md). Historical four+detached Plus rules below are SUPERSEDED, not instructions. Do not claim Swift compilation, native rendering, device gestures, accessibility or user approval from source/web builds.
> **HISTORICAL 13 NOV native correction (superseded by 14 Nov prominent Plus decision):** The latest source target is one authentic Apple-owned five-position `NativeTabs` bar (Logs / Insights / center Log action / Library / Outlook), with no overlapping floating Plus. Fallback shares five structural slots but not Apple glass imitation. Native menu SF icons are only semantic adapters, not glyph-identical Lucide assets; verify and seek explicit visual acceptance. Swift calendar day states, wheels/range, shared FixedModal Notifications, and NativeValueMenu/MealChoiceField require new iPhone build/evidence. See [Phase 1 corrective contract](../../../docs/IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md). Do not infer device PASS from web source/build.


# Repository audit and cleanup: exact source with preserved provenance

**Governing authority:** latest explicit user approval -> `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `AGENTS.md`, active engineering/shared UX, `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`. Workflow A is default; Workflow B only explicit user selection. Preserve upstream workflow skills byte-for-byte; no production writes.

## Trigger
Whole-repo architecture audit, source ownership review, test retirement, governance/skill conflict, historical document cleanup.

## Steps
1. Pin actual main SHA/tree; list roles, 20 skills, current docs, code, tests and source owners; do not trust dated LATEST claims. Compare per-feature newer approvals against existing code and screenshots.
2. Separate SOURCE FINDING vs observed RUNTIME defect vs hypothesis vs user-approved target. A doc update doesn't prove app source migrated; old Git commits are recoverable rollback.
3. Classify KEEP / CORRECT DOC / HISTORICAL / DELETE PREMATURE UI TEST / FUTURE SOURCE PHASE. Protect domain, nutrition, data snapshots, permission/security, business tests and existing feature behavior.
4. Reconcile native-first Apple default ownership, premium shared structural/ordinary motion, fallback without fake glass, distinct menu versus page-list roles.
5. Enumerate exact deleted test files, assess combined specs for real functional assertions before deleting, update package/test runner and governance checks to avoid stale references. **Do not replace deleted experimental fallback tests with new regex style locks.**
6. Preserve current workflow rules: one guarded non-force direct-main commit in Workflow A; Workflow B requires opt-in. Do not create extra hosted CI/branches/Vercel Sandbox.
7. Execute real local scripts only when environment exists; classify unrun tests NOT TESTED. Inspect Vercel same SHA separately from physical iPhone/Android/user visual approval.

## Output
Pinned source, findings/severity, active-vs-historical conflict ledger, file deletion inventory, exact Git rollback revision, diff and separate validation status. No bulk source deletion or claim of visually complete UI during Phase 0.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 6 exact-dependency cleanup — 13 November 2026
Read [Phase 6 source audit and 41-ID acceptance matrix](../../../docs/PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md). Inspect the current app entrypoints before deleting old implementations. The old MoreSheet.ios.tsx/MoreSheet.tsx were inactive presentation duplicates: active Settings is app/settings-hub.tsx with shared MoreSheetContent, NativeGroupedList.ios and SharedList. Remove only demonstrably dead branches and superseded source-visual test assertions; retain original Git history, domain/math/permission tests and meaningful functional contracts. Do not invent a new visual geometry lock. No claim that source audit proves user acceptance.

## 13 November shared design consistency correction
Read [latest 12-finding source/acceptance report](../../../docs/POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), then check **all consumers** rather than a single screenshot. A contextual popup menu is not a grouped Settings/Library page list: no row dividers unless genuine sections, while page lists keep separators. Every text-only action uses `MatteAction kind="text"` for an opacity-only foreground response, no gray/colored rectangular press fill; filled buttons/chips/selectable options stay their own roles. Do not introduce another action wrapper, tiny button role or one-off pressed color. List chevrons must remain visible under the shared pressed row in both palettes. Use `sharedMenuEstimatedHeight` for anchored popup geometry. Fallback month/year navigation uses `MonthYearWheelPicker` with two independent vertical snapping wheels and no year keyboard, whereas linked iOS uses its genuine UIKit calendar. Native iOS Library creation menu MUST reuse the exact same Lucide `Icon` definitions as its category rows; the action stays a SwiftUI `Menu` and native hosted custom content requires real iPhone testing. Always preserve original menu/actions/data and platform-native interactions. Source passing does **not** mean cross-platform visual parity or approval.
