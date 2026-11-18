# iOS section spacing + food-row long-press audit — 19 November 2026

**Pinned baseline:** `7c25f86cc8b133e8757b66a7097ad97e4fd1a4c1` (native iOS Glass Experience Lab).  
**User instruction:** Logs is the visual source of truth. Audit the entire app's *section spacing* and remove the ugly raised/zoomed/shadowed food-entry long-press preview. Preserve separately governed internal spacing, Apple-native UI ownership, and all existing actions.

## Observed sources and exact structural cause

The shared `sectionStackGap=14` in `tokens.ts` was used by Logs' meal-section stack and both Log Food lists. Library's actual iOS `NativeGroupedList.ios.tsx` instead used SwiftUI `List(.insetGrouped)` with no explicit `listSectionSpacing`, leaving Apple's default section separation and header margins. Other screen wrappers independently used `spacing.lg=20` for *between-section* spacing; the shared `ListSection` title-to-group gap was literal 11. The Insights/Simulator tab-to-content gap was `spacing.base=16`. This diverged even though shared components were present.

Expo SDK 58 `MenuView shouldOpenOnLongPress` maps to a SwiftUI `ContextMenu`, which displays the held row as a raised/blurred preview. The visual lift/zoom/shadow is native **ContextMenu** behavior, not an authored `shadowOpacity` or row `scale` in `MealSection`. Expo's supported `Menu onPrimaryAction` instead opens a plain native Menu on hold while calling the primary action on tap. Use that supported path rather than simulating a menu or suppressing undocumented private UIKit animations. Expo reference: `https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/menu/`.

## Owner-first audit matrix

| Surface / active consumers | Previously competing spacing | Corrective shared owner | Protected differences |
| --- | --- | --- | --- |
| Logs `today.tsx`, four `MealSection` stacks | `sectionStackGap=14` | **Source of truth, unchanged** | Headers, card internals, KPI/row density, Goals offset unchanged |
| Log Food Page 1/2 `LoggingModal` | Already `sectionStackGap=14` | **Already compliant, unchanged** | Independent Show More, grouped menu rows, dock/keyboard unchanged |
| Library home + Library category `NativeGroupedList.ios` | SwiftUI default List section separation | `listSectionSpacing(sectionStackGap)` on **one shared native List owner** | `insetGrouped`, first top section margin, row insets and touch actions unchanged |
| Settings hub, Notifications `NativeGroupedList.ios` | Same native-list default | Same `listSectionSpacing(sectionStackGap)` automatically reaches both | Native section header styles and empty states preserved |
| Library's dormant non-iOS list | `spacing.lg=20`; Recent heading gap `spacing.sm=8` | `sectionStackGap=14` outside, `spacing.xs=4` inside | Does not create another iOS renderer |
| Shared `ListSection` (More, Notifications, Settings fallback) | Hardcoded title/group gap 11 | `spacing.xs=4` like Logs title/card relationship | Section label typography unchanged |
| More `MoreSheetContent` + secondary `SettingsPage` | `spacing.lg=20` between sections | `sectionStackGap=14` | Internal card/field padding and final page padding unchanged |
| Insights / Simulator `SegmentedTabs`, metric detail tabs | `spacing.base=16` after tabs | `sectionStackGap=14` in **shared tab owner** | Native segmented control, grids and chart spacing unchanged |
| Simulator `SimulatorPanel` visible outer cards | `spacing.lg=20` between cards | `sectionStackGap=14` for **outer panel only** | Projection engine, chart, inside-card layout/inputs/PDF untouched |
| Library category's search-to-list, widget grids, metric-chart legends, modal sheet content | Controls/grids rather than section stacks | **Intentionally unchanged** | Their `spacing.sm`, `spacing.md`, `spacing.widgetGap` serve different semantic roles |
| Logs' food-entry long hold | SwiftUI ContextMenu raised preview + RN child press feedback | `NativeActionMenu` is the **single** menu owner; `Menu(primaryAction:)` for held food rows | Native Total ellipsis MenuView, Copy/Move/Delete callbacks, RN fallback, accessibility semantics to verify on device |

## Implementation constraints

- Keep exactly one external 14pt `sectionStackGap` contract and one SwiftUI native `listSectionSpacing` consumer; do not add arbitrary padding or negative offsets around Library sections.
- Distinguish *section separation* (14) from *title-to-group* (4), *inside-card / row density*, *grid gutter*, *header safe-area*, *floating sheet edge* and *keyboard gap*. All latter roles remain governed by their pre-existing owners.
- Native food row is a non-animated label inside `RNHostView`, with ordinary 44+ pt row touch target; `Menu onPrimaryAction` delegates tap-to-edit and long-press native Copy/Move/Delete. No double RN tap owner or ContextMenu screenshot preview. Non-iOS `Pressable` and the anchored fallback remain.
- Do **not** change Logs baseline, visual calendar/Go to Date, search dock, native tabs, photo/barcode/voice, saved nutrition records, product logic, or unrelated responsive layout.

## Verification and acceptance

| Gate | Evidence status |
| --- | --- |
| Complete current owners, active callers and difference audit | SOURCE REVIEWED |
| Logs stays 14pt, all external same-role consumers migrated, no new duplicate owner | SOURCE CHECKS / REGRESSION TESTS AUTHORED |
| Native menu API supports primaryAction + held Menu | Expo SDK 58 reference VERIFIED; device behavior NOT VERIFIED |
| Executed `npm run typecheck`, lint and full app test suite | NOT EXECUTED in GitHub-only source environment |
| Xcode native compilation/install; on-device iPhone screenshots | NOT VERIFIED |
| Real touch/hold/scroll: tap edits, hold menu Copy/Move/Delete, no lifted preview, no double fire, VoiceOver, long nutrient horizontal pan | NOT VERIFIED |
| Native Apple List section spacing and first-section position in Library/Settings/Notifications, all light/dark | NOT VERIFIED |

**Acceptance on iPhone:** side-by-side Logs vs Library section spacing, Library first-section start, Settings/Notifications section spacing, Plus Favorites/Recents/Search, Insights/Simulator and shared metric tabs, compact row height, iOS long-hold menu with no lift/blur/shadow, tap-to-edit and all three item commands. Actual rendering remains open until device verification. Source-only tests cannot guarantee the native presentation.
