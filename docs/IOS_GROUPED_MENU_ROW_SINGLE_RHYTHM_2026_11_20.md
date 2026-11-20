# Grouped page-menu row unification — 20 November 2026

**Pinned starting `main`:** `d7e5f5b3ab55ed2ddb385aec035ae77f956dbcd2`.  
**User request:** all shared menu-list entries must use the same vertical size/spacing, rather than differing from screen to screen.

## Source audit / actual cause

- `SharedList.sharedListRowStyle` offered two independent densities: `regular` 74pt minimum / 13pt vertical padding and `compact` 58pt minimum / 10pt vertical padding.
- Library home combined regular category rows with compact Recently Added rows. SettingsNavigationRow, Library detail and Widget Manager explicitly requested compact; other grouped settings rows used regular.
- `NativeGroupedList.ios.tsx` supplied 12pt top and bottom SwiftUI List row insets but no shared minimum row height, so the native Settings/Notifications/Library-detail rows were independently content-sized.
- These implementations were two renderers of **the same grouped page-menu semantic role**, not deliberate differences. This differed from separately scoped native pop-up contextual Menu rows and from content-rich food-entry rows.

## Single shared source owner

`tokens.groupedMenuRow` is the one ordinary grouped-page menu geometry:
- **64pt minimum height**, **10pt top and bottom inset**, **16pt left/right inset**;
- 23pt optional icon, 13pt icon/content gap, 3pt title/subtitle gap;
- one existing `sectionStackGap=14` between groups; never duplicate section padding or introduce a backing material.

`SharedList.ListRow`, `ListContentRow`, and `ListEmptyRow` reuse this owner. The public `density` variant of ordinary page-menu rows is removed: consumers no longer choose competing heights. `NativeGroupedList.ios` reads the same tokens and sets native SwiftUI `frame({minHeight:64-2*10})` on its HStack plus 10pt List row insets. This keeps the genuine SwiftUI List and native buttons, separators, scroll ownership, icons and accessibility.

**Content exceptions, not second menu-row size systems:** `FoodEntryContent` has name and nutrient strip and can exceed the 64pt **minimum** without clipping. Widget Manager's explicitly customized drag/action row remains 54pt and is not a page-menu navigation row. Native system context/action pop-up menus keep their existing distinct, compact Apple-owned action semantics. These are not restyled or migrated.

## Scope / preserved behavior

Canonical owner files `src/ui/tokens.ts`, `src/ui/SharedList.tsx`, and `src/ui/NativeGroupedList.ios.tsx` changed once. Library home/category, SettingsNavigationRow, and Widget Manager only remove obsolete `density` or compact helper arguments; route behavior, data, content, and panel wrapping unchanged. Existing grouped-list tests/source doctor and a new focused regression suite enforce one geometry across renderers and prohibit ordinary compact variants.

Keep unchanged: Quick Search dock/native tab lifecycles and glass, Logs meal-entry swipe/hold, Log Food food data and keyboard, the native header and FixedModal, calendar, branding, modal/menu interactions and all business logic. Do not change Logs' 14pt inter-section rhythm.

## Evidence and acceptance

**Source-level candidate only.** Source checks can establish one geometry token and updated consumers, but cannot guarantee that SwiftUI intrinsic List row sizing, iOS Dynamic Type, RN text metrics, or baseline alignment render at identical physical pixels. Native tap targets must remain at least 44pt, rich content must never clip, and user font scaling should be respected.

Run `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run ios:doctor`, `npm run agents:verify` in an actual dependency checkout. Native Xcode build and real-iPhone comparison remain PENDING. Compare Library Foods/Recipes/Meals vs Recently Added; Settings and Notifications native SwiftUI rows; Library categories; Log Food Search suggestions and nutrient rows; empty rows; light and dark; Dynamic Type; top/section separators; taps and content expansion. If unequal iOS heights persist, inspect native List row layout and font metrics before introducing a different numerical height.

**Expo SDK 58 frame and listRowInsets support:** https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/modifiers/
