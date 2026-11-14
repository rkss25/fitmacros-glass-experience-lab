---
name: repo-audit-and-cleanup
description: "Use for whole-repository health checks, source-to-decision preservation audits, governance/instruction conflict cleanup, dependency or file removal, and safe restoration."
---

> **14 NOV 2026 NATIVE ENGINEERING SOURCE CHECKPOINT:** Always re-pin and record the actual current GitHub main before each review. iOS-only `app.json` and missing calendar podspec are corrected at source; `ios:prepare` must prove CocoaPods linkage. Do not conflate CocoaPods syntax with Swift/Xcode compilation, or source inspection with iPhone UI. Shell, native toolbar, modals, GlassControl interaction ownership and device/a11y remain unresolved. Historical web/Android custom-control rules are not active. [Current classified issue register](../../../docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).


> **CURRENT APPLE-STANDARD iOS POLICY — 14 NOV 2026:** Apple's OS-standard native controls, system Liquid Glass, animations, day selection, menu indicator, list dividers, navigation and sheets are authoritative. No app-authored native glass capsule/spring, day-highlighter, bespoke calendar, forced menu indicator state or native animation durations. Preserve the React Native/Expo+SwiftUI/UIKit hybrid, fitmacros functionality/content, native iOS-only target, native tabs+prominent Plus and one shared segmented owner. Older conflicting visual/parity requirements below are **HISTORICAL**. See [current policy, source owner migration and OPEN P1 Shell/modal/form gates](../../../docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md); never infer iPhone PASS from source.


> **CURRENT iOS-ONLY DIRECTIVE — 14 NOVEMBER 2026:** This Lab supports **native iOS ONLY** using React Native/Expo SDK 58 with genuine SwiftUI/UIKit system controls and Apple Liquid Glass. Web/Android/PWA fallback rendering, platform parity, web export, browser screenshot approval and Vercel preview are retired as active work. Native iOS is design authority, NEVER the fallback. Use existing shared React Native/domain/state logic; do not remove features or accessibility behavior. Three native tabs Logs | Insights | Library plus the untinted system-prominent Plus, and one real SwiftUI segmented owner for Insights/Simulator and metric details. Older cross-platform/tint/5-tab directives in this skill are historical, not implementation requirements. Read [active iOS-only contract](../../../docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md) and AGENTS.md. No native/device PASS without evidence.

# Repository audit and cleanup: exact source with preserved provenance

**Governing authority:** latest explicit user approval -> `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md`, `AGENTS.md`, active engineering/shared UX, `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`. Older native-first plans are historical. Workflow A is default; Workflow B only explicit user selection. Preserve upstream workflow skills byte-for-byte; no production writes.

## Trigger
Whole-repo architecture audit, source ownership review, test retirement, governance/skill conflict, historical document cleanup.

## Steps
1. Pin actual main SHA/tree; list roles, 20 skills, current docs, code, tests and source owners; do not trust dated LATEST claims. Compare per-feature newer approvals against existing code and screenshots.
2. Separate SOURCE FINDING vs observed RUNTIME defect vs hypothesis vs user-approved target. A doc update doesn't prove app source migrated; old Git commits are recoverable rollback.
3. Classify KEEP / CORRECT DOC / HISTORICAL / DELETE PREMATURE UI TEST / FUTURE SOURCE PHASE. Protect domain, nutrition, data snapshots, permission/security, business tests and existing feature behavior.
4. Reconcile current native-iOS-only Apple default ownership, retained premium product content, and distinct menu versus page-list roles. Historical fallback guidance is not active.
5. Enumerate exact deleted test files, assess combined specs for real functional assertions before deleting, update package/test runner and governance checks to avoid stale references. **Do not replace deleted experimental fallback tests with new regex style locks.**
6. Preserve current workflow rules: one guarded non-force direct-main commit in Workflow A; Workflow B requires opt-in. Do not create extra hosted CI/branches/Vercel Sandbox.
7. Execute real local scripts only when available; classify unrun tests NOT TESTED. Keep iOS JavaScript, Xcode, physical iPhone, VoiceOver and user visual approval separate.

## Output
Pinned source, findings/severity, active-vs-historical conflict ledger, file deletion inventory, exact Git rollback revision, diff and separate validation status. No bulk source deletion or claim of visually complete UI during Phase 0.

## Phase 4 source guard — 12 November 2026
Use `src/ui/GlassSurface.tsx` as the single semantic native/fallback chrome surface, not another fallback glass effect. On web/PWA/Android it is opaque, role-aware and uses conventional offset depth, without handmade specular rims, centered halo, animated shine, CSS backdrop blur or glass-only spring timings. `HeaderChrome.tsx` owns scroll legibility through a neutral SVG veil on fallback and real native glass when iOS supports it. The obsolete `glassRimGeometry.ts` and its unapproved optical appearance tests were retired. Preserve shared callbacks/state, content, text, button hit targets, semantic roles, ordinary motion, iOS native controls and data. Do not restore old 7 November glass tests or demand native/device PASS before continuing Phase 5. [Phase 4 ledger](../../../docs/PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

## Phase 6 exact-dependency cleanup — 13 November 2026
Read [Phase 6 source audit and 41-ID acceptance matrix](../../../docs/PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md). Inspect the current app entrypoints before deleting old implementations. The old MoreSheet.ios.tsx/MoreSheet.tsx were inactive presentation duplicates: active Settings is app/settings-hub.tsx with shared MoreSheetContent, NativeGroupedList.ios and SharedList. Remove only demonstrably dead branches and superseded source-visual test assertions; retain original Git history, domain/math/permission tests and meaningful functional contracts. Do not invent a new visual geometry lock. No claim that source audit proves user acceptance.

## 13 November shared design consistency correction
Read [latest 12-finding source/acceptance report](../../../docs/POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), then check **all consumers** rather than a single screenshot. A contextual popup menu is not a grouped Settings/Library page list: no row dividers unless genuine sections, while page lists keep separators. Every text-only action uses `MatteAction kind="text"` for an opacity-only foreground response, no gray/colored rectangular press fill; filled buttons/chips/selectable options stay their own roles. Do not introduce another action wrapper, tiny button role or one-off pressed color. List chevrons must remain visible under the shared pressed row in both palettes. Use `sharedMenuEstimatedHeight` for anchored popup geometry. Fallback month/year navigation uses `MonthYearWheelPicker` with two independent vertical snapping wheels and no year keyboard, whereas linked iOS uses its genuine UIKit calendar. Native iOS Library creation menu MUST reuse the exact same Lucide `Icon` definitions as its category rows; the action stays a SwiftUI `Menu` and native hosted custom content requires real iPhone testing. Always preserve original menu/actions/data and platform-native interactions. Source passing does **not** mean cross-platform visual parity or approval.

## Historical authority note (14 November 2026)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is preserved for provenance only where it conflicts with the active Apple-standard native iOS decision. See `docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md` before interpreting older platform or feedback guidance.
