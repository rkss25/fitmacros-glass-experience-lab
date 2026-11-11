# Glass Lab - decision-to-implementation preservation register

**Authority:** latest explicit user direction (11 Nov) -> [master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) -> active [engineering](ACTIVE_ENGINEERING_CONTRACT.md) / [shared experience](SHARED_UI_EXPERIENCE_CONTRACT.md) -> actual GitHub code at pinned revision. **Pre-cleanup baseline:** `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d` (recoverable in Git).

| Role | Latest decision | Existing source / migration status | Guard |
| --- | --- | --- | --- |
| Native tabs | One real five-position native tabs Logs / Insights / + / Outlook / Library | `app/(main)/_layout.ios.tsx`; source-present; real-device NOT TESTED | Preserve navigation and functional routes |
| Native header | System SwiftUI / Apple-owned appearance/motion where feasible | `NativeAdaptiveHeader.ios.tsx`; source-present; system standardization review pending | Do not layer JS glass over iOS |
| Fallback header | Same premium app and actions, no simulated Apple Liquid Glass | `Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts` STILL have glass imitation | **PENDING Phase 4**; older 1.13/190ms rule superseded |
| Contextual menus | Distinct from page lists; native system Menu/ContextMenu, polished native-to-platform fallback | `NativeActionMenu.tsx`, `NativeValueMenu.ios.tsx`, `SharedList.tsx`, `MealSection.tsx`, `Shell.tsx` | **PENDING Phases 2/4** |
| Settings/Library rows | One semantic structure; SwiftUI List/Section owns appropriate iOS grouped pages | `NativeGroupedList.ios.tsx`, active Settings/Library routes; fallback `SharedList.tsx` unchanged | Phase 2 source DONE; device acceptance PENDING |
| Sheets/controls | Native BottomSheet for Notifications; preserve complex task modal exception, real graphical dates, native Toggle | `NativeNotificationsSheet.ios.tsx`, `ModalPresentation.tsx`, `DateCalendar.ios.tsx`, `NativeValueMenu.ios.tsx`; inactive legacy `MoreSheet.ios.tsx` preserved | Phase 2 source DONE; physical native QA PENDING |
| Shared motion | Retain purposeful non-glass screen/data/chart/selection/reorder/tap feedback | `interactionMotion.ts`, `MetricTile.tsx`, `WidgetManager.tsx`, regular shared components | **PENDING Phase 3** |
| Theme | fitmacros blue, neutral FoodNoms-inspired background separations, nutrient colors | `tokens.ts`; source-present | No accent override/blanket bold |
| Domain | Nutrition, logging, data snapshots/IDs, simulator, persistence, voice capabilities | `src/domain/`, `src/data/`, routes | Protect; no UI cleanup data rewrites |
| UI testing | No premature lock tests for unapproved fallback appearance/motion; preserve functional/safety gates | Legacy test suite/verifier retiring in Phase 0 | Architecture check is not visual proof |

**Approval and evidence chronology:** Earlier November 7 acceptance of whole fallback glass capsule is genuine historical evidence; later user instruction of November 11 intentionally changes that design direction. Do not label source migrated or physical device verified until actual implementation and evidence. If newer source/user direction differs from this file, record the mismatch and revise this file; do not blindly roll back code.

## Approved Phase 2 native-system source increment (11 November 2026)
- `src/ui/PageHeader.tsx` secondary-page **Plus/Create** routes through `SystemGlassAction` (native SwiftUI Button on supported iOS, existing fallback on other platforms). `PageHeader` Back keeps its preview and is not silently replaced.
- `src/ui/ModalPresentation.tsx` dirty-dismiss confirmation uses native `Alert.alert` only on iOS with an effect-driven one-alert presentation guard; fallback retains current inline confirmation. The protected task sheet geometry and fixed modal action controls are unchanged.
- The active Settings hub is `app/settings-hub.tsx` -> `MoreSheetContent`, **not** the existing inactive `MoreSheet.ios.tsx`. Native List/toolbar replacement remains a device-gated feasibility task. These source changes are **not** user visual acceptance.
See [Phase 2 source checkpoint](PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md); phases 2C–2E and device evidence remain pending.

## Phase 2 full source ownership completion, user device acceptance pending (11 November 2026)
- Real SwiftUI `List`/`Section` and system Button own Settings and Library grouped page rows on iOS. `Shell scrollContent={false}` prevents nesting two scroll containers. Dynamic recents, category counts, edit callbacks and all seven Settings destinations come from existing shared data and actions. Fallback uses original RN grouped pages.
- Simple Notifications now uses genuine `@expo/ui` iOS BottomSheet with system X/Erase; identical shared RN notification content is rendered inside native or fallback container, not duplicated.
- Supported native iOS retains Apple-owned header/press under Reduce Transparency rather than reverting to synthetic RN glass. The prior reduced-transparency fake-glass test requirement is retired, not replaced by a new unapproved visual assertion.
- Header's custom RN sticky-title structure remains because the Expo Router root hides UINavigation headers and native Toolbar is scoped to a SwiftUI NavigationStack. Complex FixedModal/FloatingModal retain geometry and task-state contracts, with genuine Apple material where present, and are explicit documented exceptions—not a general license for custom native-glass imitation.
- Existing `PageHeader` native Create and dirty-dismiss `Alert.alert` from first increment preserved. No new dependencies, source business rules, simulated glass on iOS or fallback appearance redesign.
- Consult [Phase 2 implementation matrix](PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md) and [iPhone QA checklist](PHASE2_IPHONE_DEVICE_TEST_MATRIX_2026-11-11.md) before claiming acceptance. The newest GitHub SHA still controls over this dated note.

## Latest screenshot-driven corrections — 11 November 2026
User explicitly rejects clipped/inset dividers that feel incomplete, artificial pressed fill on Widget Manager/Logs disclosure buttons, native Library/quick-menu SF symbol substitutions, first-open collapsed widget categories and excessive text emphasis. Canonical section disclosure behavior is **no painted press fill**, only rotation/expand/collapse. All Widget Manager categories including Active Metrics start expanded and remain independently collapsible. Reuse prior existing `Apple`, `CookingPot`, `UtensilsCrossed` and Settings Lucide icon sources across native List and fallback, and match Create menu icons semantically; do not invent a new approval of exact imagery. Native system Lists may align inner separators edge-to-edge without abandoning genuine scrolling or accessibility. Preserve regular text hierarchy, not a global weight override. See [corrective evidence](PHASE2_SCREENSHOT_CORRECTIVE_2026-11-11.md). Native custom menu item icon rendering and menu feedback still pending physical-device acceptance.
