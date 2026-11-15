> **15 NOV 2026 FOLLOW-ON SOURCE MIGRATION — supersedes earlier ownership descriptions, not Apple behavior rules:** Actual native-tabs screen files now live under \u0060app/(main)/today/index.tsx\u0060, \u0060insights/index.tsx\u0060 and \u0060library/index.tsx\u0060, each with a nested native Stack. Main/secondary headers are SDK 58 Stack.Toolbar controls; RN Shell no longer places a second absolute title/action layer. UIKit page/form sheets supply modal presentation and drag physics while the retained React Native task content preserves dirty/confirm/dismiss callbacks. The weekly diary shortcut remains app-specific SwiftUI Buttons and full calendar selection remains DatePicker/MultiDatePicker. This is source integration only; Xcode, CocoaPods, iPhone, keyboard, VoiceOver and user visual acceptance remain **NOT TESTED**. [Remaining-phase ledger](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#remaining-phase-native-source-integration-15-november-2026).

> **15 NOV 2026 NEWER USER VISUAL REFERENCE EXCEPTION:** The Foodnoms-inspired Logs content layout restores an app-specific **SwiftUI seven-day diary shortcut**, with native SwiftUI Button feedback and the actual Apple DatePicker retained for full calendar selection via Go to Date. This narrowly supersedes the 14 Nov ban on a *week shortcut*, not the restrictions on custom OS picker wheels, fake glass, animated date lenses or synthetic native motion. Header actions use a single real SwiftUI glassEffect for the group and real Buttons/Menu inside. The RN-native toolbar, modal, calendar pod and device validation risks remain OPEN. See [Foodnoms recovery](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md).

> **CURRENT SOURCE CLEANUP INDEX:** [Repository health, explicit removals and validation limits](REPOSITORY_CLEANUP_2026-11-14.md) and [current handoff](HANDOFF.md). This Apple-default policy remains the design authority; retiring fallback code does not complete native header/modal/device acceptance.

> **14 NOV 2026 SOURCE-VERIFIED NATIVE ENGINEERING CHECKPOINT:** iOS-only platform config and the missing FitmacrosCalendar podspec have source-level corrections; `ios:prepare` now requires actual calendar CocoaPods linkage. The committed Podfile.lock still requires real macOS regeneration. Shell/headers, RN modal presentation, custom control feedback, keyboard/geometry and device accessibility remain **OPEN P1/P2**; no Swift/Xcode/iPhone/UI acceptance is implied. [Current issue register, ownership and honest gates](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md). Older contradictory fallback, custom glass/day, and premature PASS claims remain historical.

# Native iOS: Apple system defaults — current design contract
**Approved 14 November 2026. Supersedes all custom Liquid Glass/date/highlighter/motion directives.**
**Pinned base:** `cae8f841e5122fa7e9ceef9f60002bce42c0e87a`.

## User decision
fitmacros Glass Experience Lab is now an **Apple-native-controls-first iOS experience**, not a React Native imitation of iOS. Keep React Native/Expo SDK 58 plus SwiftUI/UIKit. Apple decides system control appearance, selected-day/today indicators, Liquid Glass, animation, gesture/press feedback, sheet detents, menu style, fonts and platform accessibility. Never hand-author native-looking glass containers, blue filled date cells, sliding selection lenses, springs or hardcoded navigation timing. The former seven-day date strip and its bouncy highlighter are **retired** by the user's more recent decision. Product-specific charts, data cards, nutrient/food content and branding remain legitimate custom content.

## Protected navigation and features
Retain **Logs | Insights | Library** with the one separate native system-prominent Plus; maintain full-page Log Food, legacy links, **Insights | Simulator** using the one shared system segment, 37 nutrients, saved diary, meals, Copy/Move/Copy Day, camera/voice, filters, settings, accessibility, goal widgets, scenario engine, projections and PDF export. No web/Android/PWA/Vercel development or testing now. No production repository/entitlement/remote data changes.

## Current source ownership and changes
| Surface | Canonical owner | Current delivery |
|---|---|---|
| Bottom tabs and Plus | `app/(main)/_layout.ios.tsx` | Existing real Apple NativeTabs retained |
| Insights/metric segmented controls | `SegmentedTabs.tsx` / `NativePeriodTabs.ios.tsx` | Existing Apple segmented owner retained |
| Logs date | `DayCarousel.ios.tsx` | System SwiftUI compact DatePicker instead of custom seven-day pill/physics; same diary date callback |
| Other date selection | `DateCalendar.ios.tsx` and `FitmacrosCalendarModule.swift` | System graphical DatePicker and MultiDatePicker; same ISO dates, bounds and multi-choice callback |
| Period navigation | `PeriodNavPill.ios.tsx` | Standard native arrow buttons and plain content label, shared by metric and Goals |
| Main-screen header actions | `NativeAdaptiveHeader.ios.tsx` | Apple native system Buttons/Menu and SF Symbols; removes hand-drawn four-action glass capsule and spring |
| Page lists | `NativeGroupedList.ios.tsx` | Apple List/Section layout, separators, fonts and feedback; retains fitmacros row content/icons |
| Form choice menu | `NativeValueMenu.ios.tsx` | Apple Picker/Menu/Toggle and native menu indicators; one shared selection callback |
| Navigation transitions | `app/_layout.tsx` / `interactionMotion.ts` | Removes explicit iOS animation none and 290ms forced push, restores system default |
| DOB | `DateOfBirthPicker.ios.tsx` | Already uses native graphical DatePicker within age bounds |
| Action menus / selected tabs | `NativeActionMenu.tsx`, `NativePeriodTabs.ios.tsx` | Already system-owned; retained |
| Content cards and charts | `MetricTile.tsx`, `TrendChart.tsx`, `ProjectionPathChart.tsx` | Appropriate custom product content, not disguised OS controls |

## Remaining P1 native-experience blockers — **NOT COMPLETE**
1. `Shell.tsx`, `PageHeader.tsx`, `HeaderChrome.tsx` still own a custom React Native title/scroll/header placement system. True native UINavigationBar/SwiftUI toolbar, native scroll cooperation and safe-area behavior need a coordinated replacement across all routes without losing action registration. The header buttons are SwiftUI but the main layout is still not a native toolbar.
2. `ModalPresentation.tsx` still owns custom RN animated FloatingModal/FixedModal, on-scroll and dismiss gestures. Notifications, confirmation, Go to Date, Copy/Move, Copy Day, task editors and keyboard/dirty state must be mapped before migrating to Apple's standard sheet/alert/confirmation primitives. Never clone modal state or silently remove workflows.
3. `GlassSurface.tsx` / `GlassControl`, `MatteAction`, generic forms and some settings/profile/food editors remain custom RN controls. Native Button, Form, TextField, Toggle, Stepper, Picker or system alert migration requires exact per-consumer preservation review, not a blanket syntax rewrite.
4. An older installed iOS dev client may not include the local calendar module; single-date fallback stays an Apple DatePicker, while multi-date requires a **fresh linked iOS build** rather than presenting an obsolete custom RN calendar. Test real hardware.
5. Other old unused fallback adapters and historical docs may stay for provenance; do not claim they are active or bulk-delete source without a proven import graph.

## Validation and acceptance
- **Source audit and diff:** review extension-resolution, one owner per role, untouched domain logic, docs precedence, no new dependencies or generated artifacts. This is not a native test.
- **Engineering:** run `npm run typecheck`, `npm run lint`, `npm run test:ios:core` and `npm run ios:bundle` on a Node/Expo runner; Xcode compile and link local calendar module on macOS.
- **Physical iPhone:** review native date picker and multi-select with bounds, Plus, system segmented controls, headers, Lists, menus, stack gestures, content clearance, dark/light, keyboard, VoiceOver, Reduce Motion/Transparency, nested modals, logging and Simulator export.
- **Honest states:** SOURCE CHECK, EXECUTED TEST, JS BUNDLE, SWIFT/XCODE, DEVICE, ACCESSIBILITY and USER VISUAL ACCEPTANCE are separate. Not executed = NOT TESTED. This reset is **not** a claim that all native ownership gates are passed.
- **Workflow A:** pin GitHub `main`, create complete blobs/tree/one detached candidate, compare and re-read `main`, then one guarded non-force publish. No Vercel activity.

## Precedence
This policy and the user's most recent instruction supersede older copies of custom date/selection styles, Foodnoms-exact mimicry, custom glass spring/glow, forced blue date states, platform parity or five-slot navigation requirements. Historical files remain evidence, not active commands.