# Native iOS menu icons and month/year wheel — corrective delivery

**Date:** 17 November 2026  
**Repository:** `rkss25/fitmacros-glass-experience-lab`  
**Immutable input:** `1f0822194ef292f0271060c4fc8cecd77801331b`  
**Scope:** The two user-reported defects demonstrated in physical-iPhone screenshots, with a locked no-vertical-layout-change rule.

## Evidence-backed root cause

1. **Invisible native menu icons:** `NativeAdaptiveHeader.ios.tsx` placed React Native Lucide components in `RNHostView` inside a SwiftUI `Label` used as a `Menu` action. SwiftUI's native menu extraction did not display the hosted icon, as shown in the real Logs and Library menu screenshots. Tests were incorrectly asserting this broken structure. All six active native menu items are affected: Go to Date, Copy Day, Clear Day; New Food, New Recipe, New Meal.
2. **Incorrect month/year wheel:** `FitmacrosCalendarModule.swift` used a hand-built `FlatWheelColumn` with `ScrollView`, `LazyVStack` and custom snapping, producing a flat scroll list rather than iOS's actual wheel with a centered selection. Also, interpolating `year` as a numeric value in the SwiftUI month/year header displayed locale-grouped `2,026` instead of `2026`.

## Corrected canonical ownership

- `NativeAdaptiveHeader.ios.tsx` continues to own all native header menus and system glass feedback. Its **menu action glyphs** are now native SwiftUI `Image(assetName:)` via the Expo UI `Image assetName` element inside a SwiftUI `Label`; the trigger remains unchanged. No hosted RN icon view inside a native menu row.
- `src/ui/nativeMenuGlyphAssets.ts` is one shared semantic mapping of six native image assets. All six SVG assets are generated from the **exact corresponding Lucide 0.577.0 SVG paths** (Apple, CookingPot, UtensilsCrossed, CalendarDays, Copy, Trash2), as template-rendered Xcode vector imagesets. Library list rows continue using the normal React Native Lucide icons. Do not replace with visually different SF Symbols or separate custom menu implementations.
- `Shell.HeaderMenuAction.nativeAssetName` and `headerRegistrationKey` propagate native icon identity and register presentation changes. Existing `Icon` and `systemImage` remain for the non-iOS or unmatched native menu paths; all six approved actions use the native Lucide-derived asset.
- `CombinedMonthYearWheel` retains its existing ownership inside `FitmacrosCalendarModule.swift`. It now uses two genuine SwiftUI `Picker` controls with `.pickerStyle(.wheel)`, month/year selection binding, same selection bounds, and `String(year)` display formatting. One renderer serves Go to Date, Copy Day, Copy and Move; DOB remains its separate wheel/date owner.

## Absolute vertical-spacing preservation

**No outer screen, card, header, menu-trigger, sheet, or calendar vertical margin, padding, gap, top/bottom offset, row height, or container height may be modified in visual corrections without explicit user approval.** This delivery intentionally alters internal icon drawing and wheel behavior **within existing component bounds**.

Preserved invariants:
- `DateCalendar.ios.tsx`: `calendarHeight = monthYearExpanded ? 414 : 350` and existing multi-date adjustment.
- `CombinedMonthYearWheel`: `292` pt maximum width and `324` pt height.
- `NativeCalendarGrid`: `choosingMonth ? 356 : 292` body content height, current header and day-grid geometry.
- `GoToDateSheet`: same `FloatingModal variant="calendar"`, gap and Today row geometry; date selection updates immediately and only X closes.
- `NativeAdaptiveHeader`: unchanged 44pt button/Host bounds, glass capsule and system-managed Menu rows.
- All existing Logs, Library, Copy/Move, Settings and modal vertical geometry unchanged.

## Validation gates

| Gate | Result |
| --- | --- |
| Reviewed pinned repo, shared owner and all six action call sites | **SOURCE AUDIT COMPLETE** |
| Verified Expo SDK 58 SwiftUI Image uses native `Image(assetName)` | **REFERENCE SOURCE CONFIRMED** |
| Verified Xcode project compiles its existing `Images.xcassets` folder | **SOURCE CONFIRMED** |
| App-code changed paths limited to owner, six menu assignments, header identity, wheel; no spacing/other feature changes | **SOURCE CONTRACT CHECK** |
| Regression tests updated to reject hosted menu glyphs and flat wheel; new assets and geometry contracts added | **SOURCE CONTRACT ADDED, NOT EXECUTED** |
| `npm ci`, `npm run agents:verify`, `npm run ios:doctor`, `npm run test:app`, `npm run typecheck`, `npm run lint` | **NOT EXECUTED IN GITHUB-ONLY ENVIRONMENT** |
| `xcodebuild`, asset catalog `actool` compilation, iPhone installation, screen recordings | **NOT EXECUTED / PENDING** |
| Logs/Library native menu icons visibly match the category Lucide glyphs | **PENDING PHYSICAL DEVICE** |
| Natural wheel snapping, center selection, correct 2026 year, limits and no vertical layout shift | **PENDING PHYSICAL DEVICE** |

**No device success should be inferred from static source checks.** Both the updated native SVG asset catalog and Swift code require a **new iOS build/install** (not just JavaScript Fast Refresh). On hardware, visually compare the two menus and Go to Date month/year wheel against the supplied screenshots; also verify Copy/Move modal reuse, accessible VoiceOver labels and light/dark menu tints.

Documentation:
- Expo UI SDK 58 `Image.assetName`: https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/image/
- Expo UI SDK 58 `Label.icon` + `Menu`: https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/label/ and https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/menu/
- Apple wheel style: https://developer.apple.com/documentation/swiftui/pickerstyle/wheel
- Lucide icons: https://github.com/lucide-icons/lucide/tree/0.577.0/icons

