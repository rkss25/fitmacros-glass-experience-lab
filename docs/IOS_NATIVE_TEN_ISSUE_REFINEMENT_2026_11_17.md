# Native iOS — Ten-issue refinement (source checkpoint, 17 November 2026)

## Authority and preservation
- Pinned beginning of this single guarded Workflow A candidate: `49ea674fa5a7c0c5b527fe96c75544c75c11afd4` on `rkss25/fitmacros-glass-experience-lab` `main`.
- User's ten-image package `fitmacros-ios-refinement-10-screenshot-reference-package(1).zip` is visual evidence, not a license to clone Foodnoms' product data or backends.
- Native iOS-only Glass Lab, Expo SDK 58 / iOS 27 hybrid, with React Native state, routing and business logic intact. No change to fitmacros production, nutrition/domain calculations, local search engine, persistence schema, Simulator, voice recognition, barcode matching or image upload service.
- Read `AGENTS.md`, the active ownership contract and registry, engineering/preservation/quality/workflow documents and the preceding eight-issue record. Active instructions supersede historical Android/web parity work.
- All changes are detached Git blobs until a single guarded Git ref update, not incremental writes to main. Recovery point is the beginning SHA above. No branches or force pushes.

## Owner and consumer changes

| Semantic owner | Affected callers | Consolidation |
| --- | --- | --- |
| `DateCalendar.ios.tsx` -> `FitmacrosCalendarModule.swift` | Go to Date, Copy Day, Copy Food/Meal, Move, date fields | Reserve identical header button slots in one SwiftUI calendar; retain six calendar rows and UIKit month/year wheel |
| `GoToDateSheet.tsx` with `FloatingModal variant="calendar"` | Logs | Selecting any date or Today updates Logs immediately but does not dismiss; backdrop and system close request no longer dismiss calendar; X remains explicit closer |
| `app/(main)/_layout.ios.tsx` NativeTabs | Logs / Insights / Library / system-prominent Plus | Keep SF plus glyph fixed, neutral default native color and accent selected color; **not an independently controllable long-press tint** |
| `app/_layout.tsx` / `interactionMotion.ts` | All stack destinations incl. Log Food, Library, Settings | One existing native push policy, with palette-aware navigator background; temporary prominent-tab route paints the same palette instead of null/white |
| `MatteAction.tsx` / `tokens.ts` | Logs Nutrient Totals, lab examples, local Ask | Introduce reusable `accentTint` semantic matte family (not a glass control); keep accent-solid family untouched |
| `SettingsHub`, `MoreSheetContent`, `NativeGroupedList` | Notifications from Settings | Move Notifications out of `FixedModal` to a real navigable page; preserve sample alerts on separate `NotificationExamples` page and existing dismissal storage key |
| `Shell.tsx`, `PageHeader.tsx`, `NativeAdaptiveHeader.ios.tsx` | Main screens, secondary Library category pages | Normalize native List content start, extend shared secondary header with grouped native glass Sort/Plus actions; no per-screen header clone |
| `SearchField.tsx`, `personalLibraryCategory.ts` | Foods/Recipes/Meals, Add Food | Share the search field and non-mutating category filter/sort; native list and existing editor still own rows and creation |
| `DisclosureChevron` and native `NativeValueMenu` | Current expandable RN controls and native menu fields | Existing RN chevron already accent and 90-degree with Reduce Motion; native system Menu does not expose an equivalent reliable menu-open state, so no synthetic rotation was added |
| `LoggingModal.tsx`, `NativeActionMenu.tsx`, `CameraCapture.tsx`, `foodPhotoPicker.ts` | Plus/Log Food, camera, barcode, voice | One contextual native menu for Take Photo and Choose From Photo Library, shared image-picker launch, full-width Manual Entry, responsive suggestion chips, genuine GlassView-backed input, existing voice/barcode/local-search paths |

Retired competing source: `NotificationSettingsSheet.tsx` is renamed `NotificationExamples.tsx` and no longer owns a fixed modal. Main Library's mismatched SF category pictograms are removed from its system menu; its canonical Lucide category icons remain attached to the semantic actions and visible in the real native Library rows. Apple's native SwiftUI Menu currently renders built-in system menu-row symbols, not arbitrary RN Lucide glyphs: exact visual icon reuse inside the menu must remain an explicit unresolved platform limitation rather than silently substituting carrot/frying-pan/fork symbols.

## Issue-by-issue source status (not physical-device acceptance)

1. **Calendar Done** — changed native shared header width/slot alignment. Source implementation present; Swift/iPhone alignment pending.
2. **Persistent Go to Date** — updated selection callback and X-only calendar dismissal; no Copy/Move/DOB selector behavior changed. Source implementation present; device events pending.
3. **Prominent Plus** — dynamic neutral default and blue selected SF symbol; retained Apple's actual system NativeTabs surface. No documented SDK 58 API to independently force the held glyph tint; long-press acceptance pending.
4. **Shared transitions** — canonical Stack background follows system appearance; temporary prominent route no longer renders an unpainted null view. Native Plus still goes through Expo's native tab selection/return route. This is a white-frame mitigation, **not** proof that the whole visible transition has no blank frame; iPhone recording pending.
5. **Nutrient Totals** — shared accent-tinted matte pill and blue icon/text; placement and existing action preserved. Native visual pending.
6. **Notifications** — real full-page navigation to supported iOS notification permissions plus separately labelled Lab examples. Meal-time scheduling and category alert delivery are **not implemented**, because no verified notification scheduling capability exists; do not show fake active switches, times or push status.
7. **Screen shell spacing** — shared native List top offset normalized, scroll-page anatomy preserved. Logs/Insights/Library on-device comparison pending.
8. **Library** — category search, recently updated/name sorts, canonical native grouped Sort/Plus, reuse existing editor, centered empty content. Native system-menu exact Lucide row glyphs are unsupported/unverified; inconsistent substitute icons removed. iPhone interaction and geometry pending.
9. **Dropdown chevrons** — existing shared animated RN disclosure satisfies rotation/accent/Reduce Motion. Native SwiftUI Menu expanded-state animation is system-owned and still an exception. Full consumer audit and visual gate pending.
10. **Quick Add** — responsive chips, accent Manual Entry, one GlassView-backed Search or Ask input with native photo menu, existing local-first matching, internal local Ask pill, voice, direct barcode mode, X reset/keyboard dismissal and shared photo-library picker. Photo AI analysis and API fallback deliberately remain unimplemented; first-tap, keyboard, photo and voice device testing pending.

## Source validation and functional tests

- Detached full-file source blobs were built from the pinned repository SHA and reviewed at source level. All changes stay within Lab UI/routes, one new pure Library sort helper and its regression tests, and this documentation.
- New `tests/app/personalLibraryCategory.test.ts` checks type filtering, case/whitespace handling, both name directions, update-date sort and nonmutation. **Written, NOT EXECUTED.**
- No bundled repository checkout, installed node_modules, macOS/Xcode 27, CocoaPods environment, emulator or iPhone are available through the connected GitHub object workflow. Thus **NOT RUN**: `npm ci`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run agents:verify`, `npm run audit`, `npm run ios:doctor`, `npm run ios:prepare`, `pod install`, `xcodebuild`, EAS, install/launch and physical gestures.
- The base's native calendar Pod/autolinking status is still NOT VERIFIED. No lockfile, signing, Expo module configuration, Firebase, domain data or native dependency was modified. No source-only result should be called a native build PASS.

## Mandatory remaining native QA

Install current candidate on a real iOS 27 phone using the actual native build; capture screen recordings at normal and reduced motion, light/dark and with keyboard. Verify A) Done header, month/year stability, X-only Go to Date and content refresh; B) native Plus press-and-hold glyph and Logs→Plus→Log Food without any incorrect-color or blank transition; C) shared nutrient pill/Notifications groups; D) main-screen headers and three Library category Sort/Plus/search/empty states; E) local search as-you-type, native photo menu/gallery, barcode, voice and closing search. Check installer integrity, Pods, module autolinking, real native glass, taps and native transitions before user acceptance.

**Publication of a single Git commit is only a source checkpoint. It does not close these device and capability gates.**
