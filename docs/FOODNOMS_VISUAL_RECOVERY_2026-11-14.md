# Foodnoms-referenced visual recovery — 14 November 2026

**Authority:** latest user request, `AGENTS.md`, Apple-standard native policy, protected product contracts, and the user-supplied `fitmacros-foodnoms-visual-reference-2026-11-14.zip`. This changes the visual reference, **not** the domain, navigation, Apple-native control ownership or release scope.

## Exact reference mapping
| File | Screen | Transferable visual pattern |
| --- | --- | --- |
| `IMG_6741.png` | Foodnoms Food Log | Page/header scale, weekly information hierarchy, goal grid, grouped foods |
| `IMG_6736.jpeg` | **Existing fitmacros comparator** | Current Go to Date calendar and modal mismatch; **not** Foodnoms |
| `IMG_6743.jpeg` | Foodnoms calendar | Sheet composition, calendar spacing and compact action |
| `IMG_6744.jpeg` | Foodnoms month/year wheel | Two-column native wheel presentation |
| `IMG_6745.jpeg` | Foodnoms context menu | Native-like grouping, icon alignment, destructive role |
| `IMG_6746.png` | Foodnoms Insights | Metric grid, readable values, dashboard density |
| `IMG_6747.png` | Foodnoms Library | Canonical inset-grouped rows, muted chevrons, secondary content |
| `IMG_6748.png` | Foodnoms Foods | Large title, search proportions, purposeful empty state |
| `IMG_6749.png` | Foodnoms Edit Food Entry | Grouped settings rows, aligned values and controls |
| `IMG_6750.png` | Foodnoms quick entry | Sheet hierarchy, reusable search/suggestion rows and action dock |

## Measurable design relationships (initial implementation targets)
- User-supplied full-screen PNGs are 1179 × 2556 pixels, consistent with a 3× 393 × 852pt reference canvas. JPEGs are 709 × 1536 and must be normalized by relative proportions, **not** assumed to be pixel-identical device captures.
- 393pt reference canvas: approximate 16–18pt screen gutters; 8–12pt interior gaps; 16–20pt grouped content padding and radius ~19–20pt. These are **content-component starting values**, subject to Dynamic Type and rendered comparison, not fixed OS-control dimensions.
- System-native SF typography, restrained font weights: large title around 34pt bold, section heading 20pt semibold, primary row 17pt regular, secondary 13pt regular, metric value around 28pt semibold. Do not impose fixed system navigation-bar font geometry.
- Dark content surfaces start with black canvas, charcoal grouped surface `#1C1C1E`, elevated content `#2C2C2E`, white primary content, muted secondary `#B3B3B8` and subtle separators `#3A3A3C`. Preserve the existing fitmacros iOS system blue and functional nutrition colors.
- Rows: leading icon and regular-weight label align consistently. Draw separators inset after the icon; do not paint edge-to-edge lines or separators between unrelated native-menu actions. Chevrons are tertiary, not bright primary.
- **Do not duplicate Apple UI:** native tab/prominent Plus, segmented control, date picker, sheets/menus/toolbars and their press/highlight/motion belong to UIKit/SwiftUI. A screenshot cannot override system behavior.

## Figma specification
Working file: https://www.figma.com/design/xIOngop57IdZbGfaAK7eun
Editable foundation and initial Logs/Insights/Library frames were created with SF Pro text roles. Native-control-like elements shown in static frames are **layout references only** and are not implementation instructions for custom glass or dates. Existing original approved Figma files were not overwritten. The Figma account's variable collection did not allow adding a second color mode; separate light/dark mode-variable linkage remains unfinished.

## Shared source ownership and current limited implementation
| Role | Canonical source | Initial correction |
| --- | --- | --- |
| Content typography metrics | `src/ui/tokens.ts`, `src/ui/kit.tsx` | Regular row labels, restrained fields/chips/buttons, 34pt generic content heading |
| RN grouped menu/Library/Settings rows | `src/ui/SharedList.tsx` | Inset dividers, muted chevrons and consistent grouped radius |
| iOS system grouped lists | `src/ui/NativeGroupedList.ios.tsx` | Native SwiftUI List maintained, with plain button label and muted secondary content/chevrons |
| Apple-native toolbar, sheets and other screens | `Shell.tsx`, `PageHeader.tsx`, `ModalPresentation.tsx` and consumers | **NOT migrated in this source step**; unresolved P1/P2 |

## Required next implementation sequence
1. Review real iPhone render against all ten references and match typography, gutter, group row and fixed content width on Logs, Insights and Library.
2. Replace competing React Native header and sheet presentation ownership with genuine native iOS equivalents only after all existing routes, modal/keyboard/unsaved workflows and action registrations are mapped.
3. Extend shared visual roles to food search, edit food, individual category screens, menus, goals and settings; preserve all data semantics and destinations.
4. Verify source/typecheck/lint/tests/iOS bundle in an executable complete repository; verify CocoaPods/Swift Xcode, actual iPhone Dynamic Type, VoiceOver, safe areas, dark/light, keyboard/dismiss, press/highlight and screenshots separately. Mark unexecuted gates **PENDING**.

## Evidence and limitations
The screenshot inventory and source owners were inspected. The Figma work is editable design evidence. This initial source recovery changes shared typography and list presentation only. **No iOS native build, Simulator or device, runtime visual comparison, full npm test suite or user acceptance is claimed.** Future iterations must not call the complete visual recovery finished merely because shared tokens were changed.

## Logs visual correction — 15 November 2026 (source change; device pending)
The actual screenshot `IMG_6753.png` showed the oversized standalone date selector, separate header-action bubbles, truncated daily-card text, and meal cards whose redundant Total/Entries preamble displaced logged food rows.

- `app/(main)/today.tsx` displays the selected diary date below the Logs title at rest. Three visible actions remain Share, Notifications and More; Settings moves into the genuine SwiftUI More menu. Go to Date, Copy Day and Clear Day remain available.
- `DayCarousel.ios.tsx` is now an app-specific seven-day shortcut implemented with native SwiftUI buttons, plus accessible previous/next-week actions. The full Go to Date calendar remains Apple's DatePicker. This newer user-directed layout requirement narrowly supersedes the prior retirement of a week strip, **not** native system date-picker ownership or Apple interaction physics.
- `NativeAdaptiveHeader.ios.tsx` groups header actions within **one real SwiftUI glassEffect capsule**, retaining native Button/Menu feedback without synthetic React Native overlays.
- `MetricTile.tsx` places the goal progress ring at the trailing side, giving the current amount, unit, and short remaining/over detail the leading text width. Original detail navigation, goal data and accessibility hints are retained.
- `MealSection.tsx` lists food rows first and moves Total/nutrients to a compact footer. Empty meals show one Add Food row instead of a redundant zero-entry summary. All menu, edit, copy, move, delete and collapse callbacks remain.
- `Shell.tsx` shares a restrained large-title/subtitle hierarchy. This is content-level correction, **not** full native toolbar migration.

**Open acceptance:** npm typecheck, lint, tests, iOS JS bundle, CocoaPods/Swift/Xcode compilation, iPhone rendering, safe areas, Dynamic Type, VoiceOver, touch/long-press, full Foodnoms screen comparison and user visual review have not been executed by this source-only commit. Previous P1 native RN header/modal/feedback ownership remains unresolved.
