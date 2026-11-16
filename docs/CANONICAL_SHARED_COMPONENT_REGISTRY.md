# Canonical shared component registry — active native iOS-only architecture

> **16 November 2026 eight-issue correction:** See [latest shared-native correction, owner map and explicit pending gates](IOS_NATIVE_EIGHT_ISSUE_CORRECTIVE_2026_11_16.md). Current source base is Codex install-fix `7fdc33768d8e0ef588cbb8c9e387e6ecd5d46197`; physical native results remain pending.

**16 November 2026 | recovery baseline:** `a7bae7a40aa0395d8d4e85666b66ba55ba6af11b`. **ONE CANONICAL COMPONENT PER SEMANTIC ROLE.** Audit source, not assumed runtime. All rows below are **NOT DEVICE-VERIFIED** unless separately evidenced.

The authoritative iOS-only decision supersedes earlier fallback rules in `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`. Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, `ACTIVE_ENGINEERING_CONTRACT.md`, `SHARED_UI_EXPERIENCE_CONTRACT.md`, `IMPLEMENTATION_PRESERVATION_REGISTER.md` and `QUALITY_GATES.md` before modifying any owner. Workflow A is the default; no partial commits or force pushes.

## Owner and consumer inventory

| Responsibility | Canonical source owner / adapter | Active consumers / integration points | Decision and evidence |
| --- | --- | --- | --- |
| Primary bottom navigation and Plus | `app/(main)/_layout.ios.tsx` / Expo Router `NativeTabs` | `app/(main)/today.tsx`, `insights.tsx`, `library.tsx`, `log.tsx`; `src/ui/Shell.tsx` supplies shared routing context | Exactly Logs, Insights, Library, one Apple system-prominent Plus; Xcode global AccentColor and dynamic native blue selected tint configured; resting system glass fill and long-hold visual QA OPEN |
| Logs seven-day navigation | `src/ui/DayCarousel.tsx`, `weekCalendar.ts`, `weekSwipe.ts` | Logs `app/(main)/today.tsx` only | Distinct from full calendar |
| General single/multi-date calendar | `src/ui/DateCalendar.ios.tsx`, `DateCalendar.types.ts`, native `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift`; `DateCalendar.tsx` is native-only export | `src/ui/GoToDateSheet.tsx`, `CopyDaySheet.tsx`, `MealDestinationSheet.tsx` (Copy Food, Copy Meal, Move), `FormDropdowns.tsx` (DatePickerField) | **ONE SOURCE iOS RENDERER**. Fixed six-row grid, blank outside-month slots and a single two-component native UIKit wheel with one indicator; no RN calendar fallback. Pod linking, build and visual QA OPEN |
| DOB date wheels | `src/ui/DateOfBirthPicker.ios.tsx`, `DateOfBirthField.tsx` | Onboarding and Profile consumers of `DateOfBirthField` | `datePickerStyle('wheel')`, same 19–100 year bounds, native leap/calendar handling; runtime OPEN |
| Contextual floating glass/modal | `FloatingModal` default/anchored in `src/ui/ModalPresentation.tsx`; `ContextualMenu.tsx`, `NativeActionMenu.tsx` as menu-semantic adapters | Clear Day, action menus, lightweight confirmations, anchored selectors, onboarding/date chooser entry | iOS uses UIKit modal presentation with Apple's fade and a native GlassView surface; native action menus remain SwiftUI; actual iPhone popup morph/position QA **OPEN** |
| Bottom floating glass/modal | `FloatingModal variant="calendar"` in `ModalPresentation.tsx`, `GlassSurface.tsx` | `GoToDateSheet.tsx`, `DateOfBirthField.tsx`, compact date chooser workflows | iOS bottom-floating calendar uses native interactive GlassView and fade presentation without a dark scrim; Go to Date commits immediately with no Check. Real whole-modal grow and exact device corners **OPEN for iPhone QA**. |
| Fixed non-glass task modal | `FixedModal`, `useFixedModalRetention`, `ModalActionGlyph` in `ModalPresentation.tsx` | `CopyDaySheet.tsx`, `MealDestinationSheet.tsx`, Food Details, Notifications, Widget Manager, other editing forms | iOS uses a native SwiftUI BottomSheet with RNHostView; Apple owns sheet edges and the header uses screen-aligned 44pt controls. Shared fixedModalCheckDisabled gates unchanged edits; old RN sheet is non-iOS-only; keyboard/nested editor/size QA **OPEN**. |
| Multi-action glass capsule + More menu | `src/ui/NativeAdaptiveHeader.ios.tsx`, `HeaderActionGlyph.tsx`, `Shell.tsx`, `headerMaterialMath.ts` | Main Logs Share + Settings grouped, More separate; Library Create and Insights Edit remain system glass. Notification controls moved to Settings rows (one NotificationSettingsSheet). | One SwiftUI grouped capsule for Share/Settings, isolated system-glass More and page actions. Optical/morph/first-tap QA OPEN |
| Single-action/colored-icon/solid glass pill | `GlassControl` + native `GlassSurface` in `src/ui/GlassSurface.tsx`, with `SystemGlassAction.tsx` as forwarding adapter (no separate renderer) | Modal X/Check/Share/Erase, Go to Date Today, `PageHeader.tsx`, camera/voice controls; nutrient totals uses ordinary full-width accent matte button | Accent Check and Today remain real glass. Long-press glyph substitution retired. ONE native UIKit GlassView-backed action family; SwiftUI header capsule is a distinct grouped role. Physical touch/optical iPhone verification **OPEN** |
| Ordinary flat icon action | `src/ui/FlatIconAction.tsx` and shared `useFlatIconMotion` | Anchored glyph and low-chrome controls | No painted pressed rectangle |
| Ordinary text, matte pill and semantic selection | `src/ui/MatteAction.tsx`, `kit.tsx`, `tokens.ts` | Form text/actions, content selection, regular matte controls | Explicit matte roles; never classify Today or accent Check as matte |
| Secondary headers | `PageHeader.tsx` + `HeaderActionGlyph.tsx` / 44pt action geometry | Profile, Settings, metric detail, Library category, other secondary pages | No page-local header copy |
| Segmented Tabs | `SegmentedTabs.tsx` + `NativePeriodTabs.ios.tsx` | `app/metric.tsx` and `app/(main)/insights.tsx` (Insights/Simulator) | One native system selector owner |
| Source/destination meal | `MealChoiceField.tsx`, `NativeValueMenu.ios.tsx`, `mealSelection.ts` | Copy Day Source, Copy Food/Meal and Move Destination | Preserve four meal categories, single/multi semantics |
| Generic value dropdown / date field | `FormDropdowns.tsx`, `SelectionField.tsx`, `NativeValueMenu.ios.tsx` | Food Details and other form fields | Native menu + native general calendar |
| Grouped lists | `NativeGroupedList.ios.tsx`, `NativeGroupedList.types.ts`, `SharedList.tsx` | Library and Settings | Contextual menu list is not page list |
| Confirmation content | `ConfirmationActions.tsx` + `submissionGate.ts` | Clear Day, Discard Changes, destructive actions | Single-submission guard remains authoritative |
| Typography, colors, sizes, glyphs | `tokens.ts`, `headerMaterialMath.ts`, `HeaderActionGlyph.tsx` | All active screens and shared components | Preserve native/simulator/metric colors; no screen-specific style clones |

## Retired competition / intentional separation

- The detached-Plus pilots `NativeDetachedLogAction.*`, `LiquidPlusAction.*`, `LiquidAccentAction.*` are retired. Native Plus is a `NativeTabs.Trigger`, never a floating overlay.
- `DateCalendarFallback.tsx` and `MonthYearWheelPicker.tsx` are retired; the general iOS calendar has no silent React Native implementation.
- Shell's mobile fallback bottom navigation renderer is retired; the web-only DesktopSidebar was retired; NativeTabs remains the iOS owner.
- Web, Android and PWA tests/tooling are retired from the active Lab, not from recoverable Git history. Metro/Expo shared infrastructure, nonvisual data/state code and original capability packages remain until native build safety evidence permits dependency pruning.
- Two different semantic date controls are **correct**: Logs-only seven-day strip versus general calendar. DOB wheel is a third intentional role.

## Delivery gates (distinct)

**Source candidate:** native fixed sheet and shared glass-action ownership migrated; old non-iOS renderer retained outside the iOS execution path for build safety. **Automated lint/types/functional tests:** NOT TESTED until executed against checked-out dependencies. **Expo autolinking/CocoaPods:** NOT TESTED; stale `ios/Podfile.lock` does not contain `FitmacrosCalendar`. **Swift/Xcode build:** NOT TESTED. **Install/launch:** NOT TESTED. **iPhone long press/corners/wheels/voice/camera:** NOT TESTED. **User visual acceptance:** PENDING. Never infer a device PASS from a successful commit or source inspection.
