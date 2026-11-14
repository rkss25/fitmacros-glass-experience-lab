> **14 NOV 2026 NAVIGATION/LOGS DATE OVERRIDE:** This dated plan describes historical source checkpoints, not the newly agreed architecture. Four ordinary tabs + one trailing system-prominent Plus (iOS 27), matching separate neutral fallback Plus; selected Logs date text blue. Refer to [current correction](NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md). Native/device acceptance still open.

# Native iOS corrective implementation — 13 November 2026, Phase 1 source checkpoint

> **Source implementation, NOT visual acceptance.** This checkpoint follows the user's 36-finding independent audit and 8 native iPhone screenshots (S01–S08). Earlier assertions that the detached 60pt blue Plus was accepted are superseded. The isolated Lab is not production.

## Decision and preservation

The native bottom navigation must be one real Apple-owned five-position `NativeTabs` bar: Logs, Insights, **Log action**, Library, Outlook. The center Plus is a neutral template icon within the bar, never an absolute overlay and never a permanent selected destination: `app/(main)/log.tsx` launches the existing Log Food flow and returns to the last content tab. Web/Android receive the same five-position structure in a single premium opaque capsule with fixed hitboxes and a center action. The desktop sidebar keeps its own existing Log Food CTA. No invented new feature or route.

Apple owns the native tab bar's Liquid Glass material/selection/motion. This structural source correction does **not** prove identical selected material on Logs/Library or iPhone touch behavior until a current binary is installed. No fake fallback glass.

## Phase 1 shared owners modified

- `app/(main)/_layout.ios.tsx`, `src/ui/Shell.tsx`: remove the mounted detached Plus, preserve the existing action and original navigation glyphs, use one five-slot bar/capsule. Existing `NativeDetachedLogAction.*` and `LiquidPlusAction.*` sources are no longer mounted as bottom-navigation presenters; do not restore them without explicit authorization.
- `src/ui/NativeAdaptiveHeader.ios.tsx`, `app/(main)/library.tsx`: native SwiftUI Menu item icons use Expo-supported `Button.systemImage`. The original shared Lucide icon definitions and exact app category-row icons remain untouched. Built-in SF Symbols are **semantic native substitutes**, not identical Lucide artwork: calendar, document-copy, trash, carrot, frying-pan, fork/knife. Exact glyph identity is still an open user visual review; unsupported `RNHostView` menu-action bodies previously rendered blank.
- `src/ui/DateCalendar.ios.tsx`, `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift`: same day-selection model for Go to Date / Copy Day / Copy-Move. Explicit selected blue fill+white numeral, today blue **text** without fill unless selected; consistent blue month chevrons, stable 42-cell grid, calendar range props passed to the native module and bounded 1900–2100 native year wheel.
- `src/ui/MealChoiceField.tsx`, `src/ui/NativeValueMenu.ios.tsx`: one 54pt outlined destination/source field with a centered 44pt native Picker/Menu trigger; source selection and meal state unchanged. Native optical alignment needs a new device screenshot before closure.
- `src/ui/ModalPresentation.tsx`, `src/ui/Shell.tsx`: Notifications stays inside canonical `FixedModal` with the same header/actions and an optional bounded content-height hint; no alternative presenter. Actual full/empty scrolling, dynamic type and X/Erase behavior remain device-gated.
- `app/(main)/today.tsx`: Goals Edit and Nutrient Totals use shared text-only foreground feedback, without a rectangular pressed fill.
- `src/ui/MonthYearWheelPicker.tsx`: cap final wheel index to valid array index, preserving the fallback wheel.
- `scripts/verify-governance-consistency.mjs` and active architectural instructions: prohibit reinserting detached Plus; enforce five native positions and shared presentation, while keeping tests focused on behavior rather than appearance snapshots.

## Remaining work; do not mark resolved prematurely

This Phase 1 touches priority iOS owners. It does **not** close all 36 findings or substitute for native Xcode/Swift compilation. The following remain open for Phase 2+ integrated corrective development and final acceptance:

- Real iPhone `NativeTabs` selection/Plus/Outlook hit geometry, safe area, keyboard/dismissal, TalkBack/VoiceOver, Reduce Motion/Transparency, rapid taps, full device width.
- Native Menu icon rendering, system Menu anchoring, native glyph identity acceptance and long/short tap; latest screenshots remain failure evidence until fresh proof.
- `FixedModal` versus `FloatingModal` comparison in Copy/Move/Notifications/Go to Date, 0/1/3/15 notification items and Copy/Move source/destination alignment with content.
- Xcode build of the local Swift calendar module, correct day states in Copy Breakfast and Go to Date, single/multiple mode, 42-cell accessibility, bounded month/year wheel, same-date cancel/confirm/reopen and timezone safety.
- Header 1–4-action material/morph, optical Back/Create/X/Check/Erase sizes, native grouped-list row anatomy/chevrons, Copy Day forms, native menus, input/accessibility/performance and all remaining cross-platform source-owner review.
- Domain/functional regressions: nutrition/37 nutrient semantics, persisted log identities, Copy/Move/Copy Day, confirmation gate, search, voice/camera permissions, simulator, Settings/Profile/Library; preserve existing meaningful tests.

## Validation vocabulary

- `SOURCE CHECK`: exact pinned GitHub diff and canonical owner/consumer inspection.
- `WEB CHECK`: TypeScript, lint and web build on published exact SHA, if actually executed.
- `NATIVE CHECK`: Swift/Xcode compile and real iPhone screenshots/taps on a freshly installed build.
- `USER ACCEPTANCE`: explicit signoff on real rendered target.

Web deployment success is never evidence that native Swift compiled or that screenshot findings disappeared. Continue Workflow A guarded, single-update, non-force main delivery in the isolated Lab only. No production writes and no experimental pixel-lock test suites.
