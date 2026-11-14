> **ACTIVE 14 NOV 2026 APPLE-STANDARD iOS OVERRIDE:** Apple system controls, default iOS colors, calendar selection, motion, buttons, menus, lists and sheets are the UI authority; do not customize Liquid Glass or restore former custom date/bouncy lens. Previous iOS-only custom-style and fallback instructions below are historical. Keep native tabs + prominent Plus, shared segments, React Native/Expo+SwiftUI/UIKit and feature/domain logic. Source migration is partial: native RN Shell/modal/form architecture still OPEN; no Xcode/device/user acceptance. [Current native policy and owner register](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md).

# Native iOS-only integrated source and acceptance ledger — 14 November 2026

**Authority:** latest user decision, AGENTS.md, IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md and Workflow A. **Pinned starting main:** ad790ac0e0a6fa90ba964e64f8fb84427cbcb57f. Earlier cross-platform and four/five-tab mandates are historical.

## Phase 1 — native dates
- New `src/ui/DayCarousel.ios.tsx` is the shared active iOS Logs seven-day capsule. SwiftUI renders one interactive Liquid Glass HStack with native Buttons and day labels. Unselected current date has blue text and no individual filled background; selected date has accent-blue fill and white weekday/numeral. Existing state/callbacks are preserved. A React Native outer gesture adapter preserves week swipes, requiring real-device arbitration QA.
- New `src/ui/PeriodNavPill.ios.tsx` is a compact native Liquid Glass period capsule, reused by both `app/metric.tsx` and `src/ui/GoalWeekSheet.tsx`, retaining 44pt arrows, disabled-next behavior and accessibility labels. No screen-specific pill variation.
- Existing `DateCalendar.ios.tsx` and local `FitmacrosCalendarModule.swift` remain the canonical native Go to Date/Copy/Move calendar: SwiftUI selected/today states, native month/year wheels. A fresh linked iOS build is necessary; older unlinked dev client RN fallback is not the approved visual target.

## Phase 2 — modal, header and actions (existing owners preserved)
- `app/(main)/_layout.ios.tsx`: native system tabs **Logs | Insights | Library**, plus one trailing neutral `prominent` Log Food action; no absolute Plus overlay. Full-page logging and return semantics use the existing `log` route.
- `NativeAdaptiveHeader.ios.tsx` owns main header SwiftUI glass/actions and native Menu; `PageHeader.tsx` shares the secondary 44pt glyph/control convention. Its GlassControl still uses RN press ownership, so **not every header button is purely SwiftUI**.
- `ModalPresentation.tsx` + `ConfirmationActions.tsx` remain single owners for Notifications, task sheets, confirmations and shared dismissal semantics. Complex RN task-modal shells are documented exceptions: do **not** replace them speculatively and lose scroll, dirty-state, task or keyboard behavior. Native-sheet ownership for simpler sheets and physical rendering QA remain OPEN, not falsely marked complete.

## Phase 3 — native lists, forms and segmented controls (existing owners preserved)
- `NativeGroupedList.ios.tsx`: real native SwiftUI List/Section with original shared Lucide semantic icons via RNHostView.
- `NativeValueMenu.ios.tsx`: native SwiftUI Picker for exclusive single choices and Menu/Toggle for multiple choices, reused by MealChoiceField and FormDropdowns.
- `SegmentedTabs.tsx` delegates to `NativePeriodTabs.ios.tsx` for both Insights | Simulator and metric Weekly | Monthly | Yearly. No second screen-specific native tab visual. Shared simulator/scenario/chart/export owners remain unchanged.
- Expo/React Native diary, food details, charts and task state are legitimate shared feature content in this intentionally hybrid app. Never equate “native controls” with rewriting all business logic in SwiftUI.

## Phase 4 — iOS-only cleanup and evidence
- The starting main already disables supported web/Android/PWA routing, fallback deployment, and platform gates. Dormant adapters/transitive dependencies may still exist but must not be activated or treated as visual authority; do not delete blindly without import-graph proof.
- This bounded correction changes only two new canonical iOS date/period files and active instruction/handoff docs. It does not change native module build configuration, database, logging, nutrition, simulator or chart calculations.
- **Actually executed:** scoped source-owner review against pinned GitHub, TypeScript/TSX syntax-only transpilation of the two new files, presence/absence and changed-path inspection, detached candidate diff and guarded publication checks.
- **Unexecuted / not passed:** full `npm run typecheck`, `npm run lint`, `npm run ios:bundle`, app/domain tests, Xcode/Swift compilation, real iPhone/VoiceOver/safe-area/appearance/Reduce Transparency/Reduce Motion/gesture QA and user visual approval. Source checks and GitHub commit do not count as those gates.

## Required native acceptance (all still OPEN)
1. Logs date capsule: selected blue fill + white text, unselected today blue without day fill; weekdays, seven-day taps, swipe both directions and week rollover, dark/light and Reduce Motion/Transparency.
2. Both period-pill consumers: same native glass, long labels, arrow targets, disabled future direction, no gesture interference.
3. Native Tabs/Plus and full-page Log Food return; Insets/keyboard; both Insights/Simulator and metric native segments.
4. Shared native main/secondary headers; Library menu icon fidelity; Notifications height, confirmations, Copy/Move/Copy Day, calendar wheels, grouped Lists, Picker/Toggle, VoiceOver and dynamic text.
5. Full dependency-bound suite, iOS JS bundle, fresh Xcode build, physical device screenshots/interactions and explicit user design acceptance on **the published commit**.

**Status:** targeted date/period SOURCE migration implemented as one Workflow A candidate. Broad native iOS acceptance and remaining modal/native-interaction review are OPEN. There is no Swift/device/full-app visual PASS.
