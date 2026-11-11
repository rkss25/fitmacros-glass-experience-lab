# Phase 2 — Native iOS system component implementation and device acceptance

**Authority:** [approved native-first master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), latest explicit user instruction to complete Phase 2 SOURCE implementation before their physical iPhone test.

**Baseline before full Phase 2 batch:** `ea31f1546e0ad36dd2fde9f4214b85c205307988`; after publication re-pin actual GitHub `main`. **Repository:** isolated `rkss25/fitmacros-glass-experience-lab` only. **Workflow A** direct guarded one-commit Git publication. Never use an older ZIP, production project, PR, branch or Actions job.

## Completion and evidence language

**Phase 2 SOURCE work: COMPLETED for scoped native adaptations, pending post-publication checks.**
**Phase 2 DEVICE ACCEPTANCE: PENDING.** Neither a TypeScript check nor a Vercel web export proves iOS Swift compilation, native List rendering, BottomSheet lifecycle, iPhone first taps, accessibility, Reduce Transparency behavior or visual approval. A physically tested corrective increment, if needed, is still part of Phase 2 acceptance; do not silently promote the implementation to accepted just because it compiles for web.

## Platform owners and actual source decisions

| Semantic role | iOS system owner / source | Other platforms, shared semantics and exceptions |
| --- | --- | --- |
| Five navigation destinations | `app/(main)/_layout.ios.tsx`: existing `expo-router/native-tabs`, Logs, Insights, centered Plus, Outlook, Library. Preserved exactly. | Existing `Shell` fallback and navigation destination meaning unchanged. |
| Primary header actions/menu | `NativeAdaptiveHeader.ios.tsx` SwiftUI `Host`, native interactive `glassEffect`, `Button` and `Menu`. `Shell.tsx` keeps supported iOS native even under Reduce Transparency, delegating adaptation to Apple. | Existing registered actions and page titles remain shared. Fallback capsule not modified; fake fallback glass explicitly Phase 4. A `Toolbar` inside a separate SwiftUI `NavigationStack` cannot be substituted into current Expo Router Stack with `headerShown:false` without risking duplicated headers, title scroll, route registration and safe-area placement. This is a **documented necessary native integration exception**, not approval to fabricate Liquid Glass. |
| Secondary page Create (+) | `PageHeader.tsx` -> `SystemGlassAction` -> SwiftUI `NativeLiquidButton.ios.tsx` (from prior approved Phase 2 increment). | Existing fallback and back-navigation hold preview retained; Back remains an RN control pending evidence rather than losing the approved long-hold semantics. |
| Contextual menus | Existing `NativeActionMenu.tsx` community native `MenuView`, `NativeMealActionMenu.ios.tsx` tap/hold modes, `NativeValueMenu.ios.tsx` SwiftUI `Menu` and checked `Toggle`. | Copy/Move/Delete callback semantics unchanged. Do not equate floating context menus with Settings/Library page lists. Fallback popups are corrected in Phase 4. |
| Grouped Settings hub | NEW `NativeGroupedList.ios.tsx` uses SwiftUI `Host` → `List` → `Section` → native `Button` + system typography and SF Symbols. `app/settings-hub.tsx` routes all seven original destinations from `moreNavigationSections` in `MoreSheetContent.tsx`. | No duplicate Settings menu model. `Shell.tsx` new opt-in `scrollContent={false}` gives SwiftUI List the ONLY scroll owner; fallback keeps its original grouped RN card/list. |
| Library category / recent lists | `app/(main)/library.tsx` and `app/library/[category].tsx` use one SwiftUI native List owner on iOS, including dynamic counts, recents and real item/edit callbacks. | Same underlying personal library data, editor modal state and create actions; original RN grouped fallback markup and empty-state CTA preserved. No domain/persistence changes. |
| System sheet for simple modal | NEW `NativeNotificationsSheet.ios.tsx` uses existing proven-in-source `@expo/ui` universal `BottomSheet`, SwiftUI-backed on iOS, one native dismissal lifecycle, system controls, 90% fraction, and same shared notification content from `Shell.tsx`. | Fallback still uses existing `FixedModal` exactly; shared notification data and content appear only once in source. The older `MoreSheet.ios.tsx` is not the active Settings route and is not forcibly wired back. |
| Complex task/validation modal | `ModalPresentation.tsx`: retain existing RN `FixedModal` and `FloatingModal` for measured over-header placement, retained multi-step forms, keyboard, drag, embedded anchored child, dirty state, copy/move/date, and X/Check geometric stability. Native iOS dirty confirmation uses system `Alert.alert` (prior Phase 2 corrective). Buttons still use real Apple `GlassView` material when supported. | **Deliberate integration exception.** Replacing these with generic `BottomSheet`, `Popover` or `ConfirmationDialog` would alter task scope, cover the original header, risk nested UIKit presentation or lose selected source/destination state; Apple has no one standard control that guarantees all the accepted geometry. Physical iPhone evidence may justify a later targeted adapter, not blind replacement now. |
| Calendar and value pickers | Existing `DateCalendar.ios.tsx`: real graphical SwiftUI `DatePicker`, local `FitmacrosCalendar` Swift native `MultiDatePicker` for multiple dates when linked. Existing `NativePeriodTabs.ios.tsx` segmented control. | Source calendars, meal selection semantics and timezone-safe date identity retained; only an actual Xcode build can prove local module linkage and display. Fallback native-like calendar remains untouched. |
| Editing forms and nutrient cards | Retain shared RN `SettingsPage.tsx`, `PersonalLibraryEditor.tsx`, `FoodDetailsSheet.tsx`, `WidgetManager.tsx`, `MetricTile.tsx`, charts. | Content-dense, domain-owned editable controls/complex dynamic layouts do not automatically belong in a SwiftUI `Form`; replacing whole forms would duplicate state and calculations. Native page-list anatomy is implemented for genuine selectable destination rows only. Shared ordinary motion remains for Phase 3. |
| Accessibility and theme | SwiftUI List/Buttons expose system accessibility, Dynamic Type and native material adaptation; existing React Native accessible names, 44pt actions and original blue/nutrient tokens preserved. | Full VoiceOver, Reduce Motion, Reduce Transparency, Dynamic Type, Safe Area and first-tap reliability need physical iPhone evidence; no build is a PASS substitute. |

## Full-batch changed file ownership

- `src/ui/NativeGroupedList.types.ts`, `NativeGroupedList.ios.tsx`, `NativeGroupedList.tsx`: iOS real List and typed inert fallback; existing fallback rows are rendered by existing components.
- `src/ui/MoreSheetContent.tsx`: one shared Settings section model and SF Symbol mappings; exact routes and original RN fallback list remain.
- `src/ui/Shell.tsx`: opt-in unwrapped native List placement, native Reduce Transparency ownership, simple notification presentation swap; original non-iOS feedback optics and regular scroll paths remain untouched.
- `app/settings-hub.tsx`, `app/(main)/library.tsx`, `app/library/[category].tsx`: active iOS native page-list consumers; no destination/editor/data rewrites.
- `src/ui/NativeNotificationsSheet.ios.tsx`, `NativeNotificationsSheet.tsx`: simple Apple-native sheet and isolated fallback stub.
- `tests/app/nativeHeaderMenuContract.test.ts`: retire the specifically superseded *reduced-transparency iOS must use fake RN glass* contract assertion; the meaningful native-menu/feature assertions remain. No new visual or geometry tests were created.
- Documentation: this file, master plan checkpoint, current state, handoff, preservation register, durable decisions, and [physical device QA matrix](PHASE2_IPHONE_DEVICE_TEST_MATRIX_2026-11-11.md).

## Dependencies and deliberate non-changes

NO changes to `package.json`, lockfile, `ios/`, `modules/`, `app.json`, routes outside Settings/Library, `src/data/`, `src/domain/`, navigation tab definitions, `ModalPresentation.tsx` in this batch, camera/speech permissions, simulator logic, nutrient metrics, saved data IDs, Copy/Move/Copy Day actions, fallback glass styling or visual test lock-in.

The SDK 58 docs support `List`/`Section`, SwiftUI `Button`/`Menu`, `Toolbar`, `BottomSheet`, `DatePicker` and `ConfirmationDialog`; documentation is evidence of API availability, NOT evidence of this exact native binary working:
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/list/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/button/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/menu/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/toolbar/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/bottomsheet/
- https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/confirmationdialog/

## Exit acceptance and next phases

Before describing Phase 2 as **DEVICE ACCEPTED**, collect the exact `main` SHA plus Xcode/Swift compile logs, actual iOS Settings/Library/Notifications/Copy/Move/Date first-tap recordings, dark/light, Reduce Transparency/Motion, VoiceOver and dynamic text, and the user's visual sign-off. Use [iPhone matrix](PHASE2_IPHONE_DEVICE_TEST_MATRIX_2026-11-11.md) to record observations. Any defect is part of Phase 2 native acceptance correction.

Phase 3: shared valuable non-glass transition/feedback preservation. Phase 4: deliberate removal of fake Liquid Glass in web/PWA/Android **without flattening the experience**. Phase 5: interaction/performance reliability. Phase 6: final multi-platform acceptance and dependency-safe cleanup.

## Historical corrective provenance

The first Phase 2 commit `b5b790317aa014527c38a6db3e116e0e6d7bb371` failed Vercel ESLint `react-hooks/refs`. Corrected in `ea31f1546e0ad36dd2fde9f4214b85c205307988` by moving native `Alert.alert` presentation into effect ownership, after which TypeScript, lint and web export passed on Vercel. Neither web build proved iPhone native behavior. Do not restore ref-reading into render-time `PanResponder` creation.

## Phase 2 actual screenshot feedback — corrective scope (11 November 2026)
User rejected multiple aspects of the initial web/native appearance. Later source corrective work is documented in [screenshot corrective register](PHASE2_SCREENSHOT_CORRECTIVE_2026-11-11.md): user-approved original Lucide icon semantics shared into native List/Create menu; full-width separators; correct disclosure feedback without gray overlay; all widget categories initially open; restrained typography adjustments. **This supersedes any prior status implying iPhone visual acceptance.** Native SwiftUI custom Menu label rendering and real tap feedback must be checked on hardware. Source and Vercel only prove build, not native appearance.

## 12 November — implementation follow-on to user screenshots
Phase 2 source was NOT visually accepted. [12 November shared-control corrective](PHASE2_SHARED_CONTROL_CORRECTIVE_2026-11-12.md) describes the actual fixes and limitations: native Menu quick action images restored using supported SwiftUI Button systemImage, shared ConfirmationActions/FloatingModal anatomy, native UICalendarView single/multi calendar source, one native Copy Day HStack value field, dynamic Notifications detent and shared grouped content, role-specific Today CTA. Swift module changed and must be built/tested on iPhone; Vercel validation is separate.
