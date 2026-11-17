# iOS 27 calendar wheel and Go to Date shell motion — corrective source candidate (17 November 2026)

## Authority and baseline
- Isolated repository: `rkss25/fitmacros-glass-experience-lab`, starting `main` SHA `3351b07d5fb95260edb1e943a1494a7713fc020c`.
- User's current Go to Date screenshot (`IMG_6780.jpeg`) shows the two-component cylindrical `UIPickerView` perspective and right-shifted year selection.
- Subsequent user observation: toggling month/year animates **inside** the Go to Date glass modal, but the modal's **outer boundary** stays the same size.
- Preserve true Expo SDK 58 native iOS hybrid, one general calendar source, three native destination tabs plus system-prominent Plus, Copy/Move business logic, same Go to Date X-only close/date-on-selection persistence, Reduce Motion and fixed-vs-floating modal distinctions.

## Root cause
1. UIKit `UIPickerView` uses built-in cylindrical wheel perspective that cannot be repaired by changing the two component widths from unequal to 50/50. The earlier source-only alignment patch targeted the wrong property.
2. `NativeCalendarGrid` reserved 292 points for its content regardless of the wheel state, and `DateCalendar.ios.tsx` reserved 350 points in its React Native wrapper regardless of the wheel state. The outer glass modal therefore had no layout delta to animate.
3. The system-prominent Plus is a separate unresolved touch-state requirement. `NativeTabs.Trigger.Icon` supports selection colors, and `listeners.tabPress` fires a navigation press event; neither exposes the native finger-down/held tint of the iOS 27 prominent tab. No fake fix should be inferred from selection tint or a transient route redirect.

## Shared source changes
- `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift`: one front-facing **native SwiftUI** two-column wheel using `ScrollView`, centered scroll targets, native snapping and a single full-width highlighted track, replacing 3D `UIPickerView`. The month and year each occupy one equal-width half; text is centered, never rotated in 3D. Existing Gregorian month/year limits, 1900–2100 boundaries, date keys, event contracts, month stepping and 88pt Done arrow alignment remain. The chooser now receives 64 additional points to accommodate a taller native scrolling surface.
- `src/ui/DateCalendar.ios.tsx`: maps the native chooser event to a 350pt collapsed/414pt expanded container and native view, while preserving the additional selected-date count region for multiple selection. Date-selection callbacks unchanged.
- `src/ui/GoToDateSheet.tsx`: configures iOS layout animation **before** the calendar wrapper updates size. The shared existing bottom-floating `FloatingModal` automatically relayouts its real `GlassSurface` and bottom-anchored outer frame during expansion *and* collapse; there is no second modal, fake overlay, opaque matte copy or independent motion on the glass renderer. Native UIKit/React Native LayoutAnimation owns the boundary resizing, SwiftUI owns the internal content transition. Respect Reduced Motion by updating geometry without animation.

## Consumer and duplicate boundary
All existing consumers use exactly one `DateCalendar.ios.tsx` bridge and one `FitmacrosCalendarModule.swift` renderer: Go to Date, Copy Day, Copy Food/Meal, Move and date fields. Logs weekly strip and DOB picker are intentional separate roles. Only Go to Date uses the bottom-floating modal motion contract; existing fixed task sheet presentation remains distinct. No new native module or dependency was added.

## Validation
- Source assertions: old `UIPickerView` constructor removed, SwiftUI-centered scroll targets present, shared onDatesChange preserved, old Done 88pt alignment preserved, matching 350/414 host heights and 292/356 inner heights, parent layout animation configured before state update, X-only dismissal preserved.
- **NOT EXECUTED** in GitHub-object source workflow: Swift/Xcode 27 compile, Expo/CocoaPods native linking, TS typecheck, lint, automated device installation, light/dark, Reduce Motion, swiping to year bounds, rapid toggles, and actual glass-shell animation. Source checks alone do not establish visual or install acceptance.
- On iPhone, inspect actual wheel center geometry, selected month and year front-facing, scrolling and year/month boundary behavior in both Go to Date and Copy. Record modal grow/shrink (including external edges and bottom anchoring), no outside dismissal, Today behavior, visible X, and no frame clipping on a compact phone.
- **Plus requirement remains OPEN**: exact touch-down/hold `#007AFF` (light) / `#0A84FF` (dark) while the whole Apple-prominent Plus button is pressed. The current NativeTabs component does not expose this interaction. An exact fix would require separately reviewing an explicitly authorized different native control/extension, with build and iPhone evidence; do not silently replace the system prominent tab or introduce competing Pressables.
