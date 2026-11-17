# Native calendar and prominent Plus — screenshot follow-up (17 November 2026)

## Evidence and scope
- Baseline: `e3aa8a90934910280fc96a7aec3bbbad54703906` on `rkss25/fitmacros-glass-experience-lab` `main`.
- User screenshots: Go to Date expanded month/year wheel and Copy Breakfast expanded month/year wheel; additional user report of mismatched pressed/held Plus glyph tint.
- Scope: exactly two canonical owners: `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` and `app/(main)/_layout.ios.tsx`. No new native module, iOS tab overlay, alternate calendar, navigation destination or business-logic edit.

## Root cause and source corrections
1. **Done alignment**: preceding code reserved a 44-point empty *previous* chevron slot and centered Done only within the final 44-point *next* chevron slot. User's expected placement is the center of the entire two-chevron area, so Done now occupies an 88-point region matching the collapsed 44+44 arrow group, without an empty slot. This is shared by Go to Date and Copy Day/Copy Food/Copy Meal/Move and any other consumer of the native DateCalendar.
2. **Month/year wheel centering**: prior UIPickerView two-column widths were 56% and 40% of picker width, creating unequal component centers. Both columns now occupy 50% of the available picker width, placing their center lines symmetrically around the picker midpoint. Month/year bounds, selected values, callback contracts, native wheel, day grid and cell behavior are preserved.
3. **Prominent Plus**: earlier icon-level `color` neutral default and `selectedColor` accent explicitly defined *selection* styling, not touch-down/press-and-hold styling. Plus immediately redirects to previous tab after launching logging, so selection is a particularly unreliable proxy for touch feedback. The per-icon color overrides have been removed; `NativeTabs tintColor` remains the single iOS dynamic blue selection accent, while Apple's system prominent tab owns neutral resting and transient pressed/held appearance. This is **not a verified fix** for the user's blue-on-hold request: Expo SDK 58 NativeTabs exposes selected/default icon colors, but not an explicit pressed/held glyph tint property. Do not restore competing JS overlays or private UIKit tab introspection to simulate the gesture. Assess native iPhone recordings first; if the system tint remains wrong, track an explicit platform-control limitation instead of falsely marking the requirement fulfilled.

## Ownership and QA
- General native calendar single source: `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` consumed by `DateCalendar.ios.tsx` in Go to Date, Copy Day, Copy Food/Meal, Move and shared date fields; Logs seven-day strip and DOB wheel remain intentionally distinct.
- Native bottom tab source: `app/(main)/_layout.ios.tsx` for Logs/Insights/Library plus system-prominent Plus; `app/(main)/log.tsx` continues unchanged.
- Source-level review: verify Done frame exactly 88 points and each chevron exactly 44; picker columns two equal halves; native Plus no icon-level color override, default remains one system SF plus; no domain/source or navigation changes.
- **NOT EXECUTED:** npm install, TypeScript/lint/test commands, Expo/CocoaPods, Swift/Xcode 27 compilation, iPhone install, dark/light, VoiceOver, pressed/long-pressed plus QA. A Git commit or source inspection is not visual acceptance.

## Acceptance checks still needed on an actual iPhone
- Expand picker from Go to Date and Copy Breakfast: Done horizontally centered over the combined two-arrow control; month/year wheel halves equally centered and correct for September/November/December and boundary years; selecting a date still does not close Go to Date.
- Tap/release and press/hold the separate prominent Plus at both themes and when returning from Logs/Insights/Library; note whether actual blue accent appears, glyph remains visible, no white frame, and Log Food opens reliably. Record a real screen video. If tint cannot be achieved through Apple's native behavior and documented Expo NativeTabs API, leave the exact-pressed-blue requirement OPEN for platform-supported follow-up.
