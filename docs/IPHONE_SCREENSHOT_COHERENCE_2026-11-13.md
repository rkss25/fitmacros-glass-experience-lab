# 13 November 2026 — iPhone screenshot coherence and source-root audit

## Evidence and authority
Actual user screenshots of the running native iOS Glass Experience Lab, captured on 13 Nov 2026, supersede prior SOURCE-only conclusions and incorrect assertions that the detached navigation experiment was accepted. Source base: `817272217d9445b6978650ad58cce4e948872e43`; isolated repository `rkss25/fitmacros-glass-experience-lab`. No production application edits authorized.

## Findings and shared ownership

| ID | Observed defect | Root cause / canonical owner | Source action | Native acceptance |
| --- | --- | --- | --- | --- |
| IOS-SS-01 | Notifications differs from other fixed modals in shape, header, positioning and blank-space behavior | `Shell.tsx` branched into a separate `NativeNotificationsSheet.ios.tsx` Expo BottomSheet; `ModalPresentation.tsx` already owns canonical `FixedModal` | Route iOS and fallback through ONE `FixedModal`; retire unused native duplicate | PENDING |
| IOS-SS-02 | Notifications multi-line title/time alignment drifts | `Shell.tsx` grouped notification header row used baseline alignment | Top-align title and time with fixed time shrink behavior; preserve grouped list and one callback | PENDING |
| IOS-SS-03 | Native Go to Date: today 13 has blue fill; selected 28 has white fill and black numeral, exactly opposite required | Public UICalendarView API controls default today/selected styling but provides no public independent day-cell background/foreground configuration | Replace only native date renderer with one SwiftUI calendar grid, blue-text/no-fill today, blue-circle/white-text selected, native wheel month/year; native date selection remains shared and source-only until Xcode | PENDING fresh native binary |
| IOS-SS-04 | Library Foods header Plus looks visibly smaller than Back despite both code sizes 44 | `PageHeader.tsx` mixed RN `GlassControl` with native `SystemGlassAction` and SwiftUI Host metrics | Use one `GlassControl` for both at 44x44; other camera/voice SystemGlassAction consumers unchanged | PENDING |
| IOS-SS-05 | Detached bright-blue native Plus overlaps Outlook tab and OS tab bar | `NativeDetachedLogAction.ios.tsx` absolute right/bottom overlay; `NativeTabs` owns full-width bar with no reserved slot | **OPEN:** do not claim accepted; navigation layout/ownership needs coherent correction, not offsets | FAIL (user screenshot) |
| IOS-SS-06 | Logs selector is translucent while Library selector looks near-solid black | OS-owned `NativeTabs` rendering and selection backgrounds not validated across destinations | **OPEN:** inspect and compare native selected-state consistently, actual app states, not code regex | FAIL (user screenshots) |
| IOS-SS-07 | Bottom Logs screen content shows fragments under native bar; scrolling/clearance needs review | Native tabs and overlaid Plus outside shared layout measurement | **OPEN:** audit page bottom inset, scroll content, touches/VoiceOver and overlay | FAIL visually / runtime touch untested |
| IOS-SS-09 | Native Library New Food/New Recipe/New Meal menu actions render without category icons | `NativeAdaptiveHeader.ios.tsx` embeds RNHostView as the body of native SwiftUI Menu Button; Expo UIKit menu rendering drops that custom RN label content | **OPEN:** requires genuinely native supported icon rendering with same approved semantic/category glyphs; do not silently replace category artwork with unrelated SF symbols | FAIL (user screenshot) |
| IOS-SS-08 | Native header contextual menu appearance and proportions inconsistent with compact header role | `NativeAdaptiveHeader.ios.tsx` native SwiftUI Menu and header/popup own system presentation | **OPEN:** test actual system menu anchoring/row size and tap feedback on iPhone; preserve native defaults where appropriate | PENDING |

## Preserved architecture
- Only one shared notification-content model and action callbacks in `Shell.tsx`. No parallel native/fallback confirmation grammar.
- One fixed-modal presentation owner `ModalPresentation.tsx` for all supported platforms. Menus and date selection remain different roles.
- One date-only selection API `DateCalendar`; native SwiftUI grid and native wheel control when linked, existing accessible month/year wheel fallback when not. No typed year and no API private-view introspection.
- Secondary page header buttons share exact same outer surface/control owner. No special small Create Plus variant.
- Preserve actual Logs/Copy Day date selection, single/multi-select behavior, navigation state, settings, domain logs, camera/voice and user data.

## Validation and quality status
| Gate | Status |
| --- | --- |
| User screenshot findings | Confirmed observed |
| Source code and owner repair | Candidate after guarded commit |
| TypeScript/lint/web export | NOT YET VERIFIED on candidate |
| Swift/Xcode compile of local calendar module | NOT RUN (requires Mac/Xcode) |
| Real iPhone Notifications/Calendar/Library/Navigation recheck | PENDING; nav overlap currently FAIL |
| Android/web/PWA functional parity | NOT RUN |
| VoiceOver, reduced motion, reduced transparency, keyboard, rotation | NOT RUN |
| User visual acceptance | NOT RECEIVED |

Do not mark IOS-SS-05–09 resolved merely because IOS-SS-01–04 received source changes. Screen consistency requires both shared ownership and actual device evidence. No new premature color/geometry snapshot tests; preserve valid date/domain behavior tests.
