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
## Phase 1 — pinned baseline and source-owner root-cause audit (15 November 2026)

**Scope and evidence state:** Phase 1 diagnosis and preservation checkpoint only. No React Native, SwiftUI, UIKit, domain, asset, dependency or runtime screen is changed by this audit. Findings below distinguish confirmed code structure, user-reported behavior and device-dependent hypotheses. Neither this audit nor earlier source commits constitute a validated visual repair.

### Baseline and reference provenance

- Repository: rkss25/fitmacros-glass-experience-lab; default branch: main.
- Exact starting revision: faea7ae81e971e2eed3a66ad2d2853e84389d340, "fix(ios-logs): restore coherent native week, action group, goal and meal layouts" (15 November 2026). Treat that complete snapshot as the rollback/reference checkpoint, not any dated documentation's older pin. Do not revert main or delete later valid work.
- The attached ZIP is fitmacros-foodnoms-visual-reference-2026-11-14(1).zip; SHA-256: c253b71e269c3a4d73ccd9b14456eb6e15ad38119caaeb7da6bf8c44fe2f0b69. All ten entries and REFERENCE_MAP.md were opened and visually inventoried. The screenshots are static comparison evidence, not proof of current device behavior.
- Screen map: IMG_6741.png Foodnoms Logs; IMG_6736.jpeg existing fitmacros Go to Date comparator (NOT Foodnoms); IMG_6743.jpeg Foodnoms calendar; IMG_6744.jpeg native-style month/year wheel; IMG_6745.jpeg floating contextual menu; IMG_6746.png Insights; IMG_6748.png Foods/empty state; IMG_6749.png Edit Food Entry; IMG_6750.png quick search/entry; IMG_6747.png Library.
- Image dimensions: PNGs 1179x2556; JPEGs 709x1536. Relative visual proportions are reference only. Native safe areas, host width, Dynamic Type and Apple system behavior take precedence over raw screenshot pixels.
- Figma read-only foundation inspected: https://www.figma.com/design/xIOngop57IdZbGfaAK7eun ; page 0:1, editable foundation 4:2, Library frame 5:2, Insights 5:32, Logs 5:90. The Library design-context node 5:2 shows single-line 17pt regular labels and approximately 17pt gutters/19pt grouped radius. These are static design roles, not an approved code implementation or actual iPhone screenshot.
- Preparation read: AGENTS.md, eight .agents/agents files, twenty .agents/skills SKILL.md files, the engineering constitution and active architecture/Apple-native/engineering/preservation/quality/workflow/status/handoff contracts. Historical instructions are not active when contradicted by the latest user decision or current source.
- Integrations actually invoked for this Phase 1: GitHub (live SHA, files and commit diffs); Superpowers (using-superpowers, brainstorming, systematic-debugging, writing-plans, verification/engineering guidance); Context7 (resolved Expo and queried Expo SDK 58.0.22 native Stack.Toolbar examples); Figma (authenticated existing file session and read design context). No Figma write or code generation; no claim that tagged tools ran automatically.

### Root-cause and acceptance register

| ID / priority | Evidence and cause | Canonical owner / consumers | Gate |
| --- | --- | --- | --- |
| FM-01 / P1 | The user reports mixed header action shapes and separated buttons. Commit 02b5719 changed the shared SwiftUI action row from a grouped HStack capsule to individual glass-style Buttons; the latest faea7ae restores one SwiftUI glassEffect capsule and plain controls. However, Shell.tsx still absolutely positions PersistentHeaderActions over a separately laid-out RN ScreenHeader, including manual title/scroll padding and width reservations. The new capsule is SOURCE PRESENT, not RUNTIME VERIFIED. | Shell.tsx, NativeAdaptiveHeader.ios.tsx, headerMaterialMath.ts, ScreenHeader consumers in Logs/Insights/Library; PageHeader.tsx for secondary routes. | Coordinate one genuine native header/toolbar ownership before visual fixes. Verify header and title don't collide at 3-action, 1-action, smaller-device and scaled-text states. |
| FM-02 / P1 | User reports Library responds when the label is tapped rather than the full row. NativeGroupedList.ios.tsx uses a plain SwiftUI Button wrapping HStack/VStack/Spacer but does not explicitly set a full-row content shape/expandable button hit plane. This is a plausible source-level hit-testing risk, NOT a verified reproduction or proof that Spacer is always untappable. | NativeGroupedList.ios.tsx and NativeGroupedList.types.ts; app/(main)/library.tsx, app/library/[category].tsx and app/settings-hub.tsx. | Confirm on iPhone by tapping icon, label, empty row middle and chevron edge; then fix the one shared native row owner, preserving callback and accessibility. |
| FM-03 / P1 visual | Confirmed data-driven clutter: MoreSheetContent.tsx defines subtitles for every Account/Resources destination and settings-hub.tsx passes them all to NativeGroupedList, producing double-line navigation. The user rejects unnecessary Settings explanations. | MoreSheetContent.tsx, app/settings-hub.tsx, NativeGroupedList.ios.tsx; SettingsPage.tsx/SharedList.tsx are other consumers. | Use concise single-line Settings destination rows in subsequent authorized UI phase; do not delete route actions, meaningful details in forms, or library item descriptions without separate relevance review. |
| FM-04 / P1 | Secondary headers use PageHeader.tsx plus RN GlassControl and MatteAction, whereas main actions are a SwiftUI Host. Floating/Fixed modal headers also create RN GlassControl icon buttons. Visually equivalent action roles therefore have different system/material/gesture owners. | PageHeader.tsx, GlassSurface.tsx, ModalPresentation.tsx, Shell.tsx, NativeAdaptiveHeader.ios.tsx; category, food, metric, editor, settings and Simulator routes. | Inventory action roles, preserve Back/Cancel/Save/Destructive semantics, then consolidate supported system-control ownership. |
| FM-05 / P1 | ModalPresentation.tsx still runs RN Modal, Animated/PanResponder, custom geometry and keyboard-height subtraction alongside KeyboardAvoidingView; floating and fixed variants have distinct custom visual paths. This is a confirmed ownership split and potential keyboard/dismissal risk; overlap/flicker on current device NOT reproduced. | ModalPresentation.tsx + ConfirmationActions.tsx; notification, Go to Date, Copy/Move/Copy Day, food/edit entry, GoalWeek, WidgetManager, library editor and Simulator consumers. | Map dirty, dismiss-complete, nested confirmation, keyboard and retained edit state before replacing shared presentation with supported native sheets. |
| FM-06 / P2 | The 15 November Logs commit restored a seven-day SwiftUI shortcut (DayCarousel.ios.tsx), while the actual GoToDateSheet/DateCalendar.ios and local FitmacrosCalendar module retain Apple calendar ownership. Source declares a blue selected shortcut cell and separate current-day text; those screenshot-driven visuals must not be confused with a custom full date-picker replacement. Live spacing/click/host size unverified. | DayCarousel.ios.tsx, weekCalendar.ts, app/(main)/today.tsx; GoToDateSheet.tsx, DateCalendar.ios.tsx and modules/fitmacros-calendar. | Compare on-device against IMG_6741/IMG_6743/IMG_6744, confirm week navigation and civil-date integrity; do not add artificial glass springs. |
| FM-07 / P2 | Library native categories use title+saved-count subtitles, whereas Foodnoms Library and the Figma frame show concise one-line categories. Counts are current app functionality/data, not permission to remove them without a design decision. Native SwiftUI List and RN SharedList remain distinct; shared business semantics are the real common contract. | app/(main)/library.tsx, NativeGroupedList.ios.tsx, SharedList.tsx; recent items and category editing. | Decide whether counts are a trailing accessory or should be omitted from primary navigation; retain category opening, recent items, create/edit actions. |
| FM-08 / P2 | Typography source is split: RN tokens.ts/kit.tsx express generic content roles, while native SwiftText in NativeGroupedList mostly follows the native default text style. A 17pt label in a static Figma screen does not prove the iOS Host renders it at that size. | tokens.ts, kit.tsx, NativeGroupedList.ios.tsx, Shell.tsx, MetricTile.tsx and food/editor consumers. | Establish semantically shared roles with Apple-native Dynamic Type; compare iPhone renders under light/dark and enlarged text. |
| FM-09 / governance | Active prose is partly stale after the November 15 week-shortcut change: AGENTS.md and SHARED_UI_EXPERIENCE_CONTRACT.md still broadly describe Apple DatePicker for Logs, while a newer exception in APPLE_STANDARD_NATIVE_IOS_RESET and actual DayCarousel source establishes an app-specific SwiftUI weekly shortcut. | AGENTS.md; docs/ARCHITECTURE.md; docs/SHARED_UI_EXPERIENCE_CONTRACT.md; docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md. | Correct current authority together in Phase 5, retaining the real Apple DatePicker for Go to Date and preserving dated history. Do not silently rewrite user decisions. |
| FM-10 / P1 technical | The existing native calendar podspec and linking remain unverified in Xcode; an iOS JS bundle/source check is not a Swift/CocoaPods or on-device result. | modules/fitmacros-calendar, ios/ Podfile, scripts/prepare-ios.cjs, DateCalendar.ios.tsx. | Link and compile on Mac with supported toolchain, then test single/multi date, month navigation and all affected sheet workflows. |

### Shared ownership boundaries for the next phases

- Native tab bar and Plus: app/(main)/_layout.ios.tsx and app/(main)/log.tsx; keep Logs / Insights / Library and separate prominent Log Food; **do not touch** in cosmetic recovery.
- Header state, layout and gestures: NavMotionProvider/PersistentHeaderActions/ScreenHeader in Shell.tsx + NativeAdaptiveHeader.ios.tsx; secondary PageHeader.tsx remains a competing owner.
- Grouped page rows: NativeGroupedList.ios.tsx and NativeGroupedList.types.ts, with Library/category/Settings Hub; SharedList.tsx is a shared RN content path, not proof the native List has an identical tap area.
- Contextual menus: native header Menu, NativeActionMenu.tsx, NativeMealActionMenu.ios.tsx and ContextualMenu.tsx; distinguish floating command menus from inset-grouped navigation rows.
- Sheet, alert and edit lifecycle: ModalPresentation.tsx (FixedModal/FloatingModal), ConfirmationActions.tsx, retained drafts and modal consumers. Preserve nested/dirty behavior, not just screenshot appearance.
- Nutrition and charts: app/(main)/today.tsx, MetricTile.tsx, MealSection.tsx and Insights/Simulator source; retain 37 nutrients, date IDs, persisted state, calculations, existing logging/export contracts.

### Source history and protected decisions

- 02b5719 (14 Nov): switched header action controls to separate native glass buttons, prompting the visually inconsistent individual shape risk; also normalized several List defaults.
- 9ad82c4 (14 Nov): introduced Foodnoms reference spec, RN typography/list-inset refinements and native grouped-row plain style. It did NOT address full-row interaction or Settings subtitles.
- faea7ae (15 Nov): restored grouped SwiftUI header capsule, weekly date shortcut, selected date beneath title, goal tile and meal layout changes. These remain unverified on an actual iPhone; do not roll them back indiscriminately.
- The exact current user request overrides generic prior visual defaults but DOES NOT authorize changing brand, navigation, functionality, business logic, platform target or Apple-owned system behavior.

### Phase 1 verification and exit

PASS — GitHub main pinned and parent/commit diff inspected; all 10 reference files and REFERENCE_MAP.md inspected; existing Figma design context read; affected source ownership/consumer paths traced; no app, asset, test, dependency or build file modified in this phase.

NOT TESTED — npm typecheck/lint/tests/governance, Expo iOS bundle, CocoaPods, Swift/Xcode, device hit target, visual comparison to current live app, Dynamic Type, VoiceOver, Reduce Motion/Transparency, keyboard and user visual acceptance. This connector-only audit cannot certify them.

**Next:** Phase 2 editable Figma visual foundation/comparisons, then Phase 3 shared native ownership and full-row/toolbar corrections. Do not repair one screen in isolation, introduce new fallback renderers, replace Apple system pickers with image-based replicas, or repeat the previous unverified-complete claim.



## Phase 2 — offline visual foundation / Figma rate-limit gate (15 November 2026)
The six-screen visual board and full source-owned specification are recorded in [Phase 2 design handoff](FOODNOMS_PHASE2_FIGMA_VISUAL_FOUNDATION_2026-11-15.md). The original Figma file was accessed for page and library inventory, but the Starter-plan MCP quota blocked screenshots **and** writing. No Figma nodes were edited and no native app code was changed. Offline SVG/PNG chat attachments are a review aid only. Phase 2 **Figma implementation and user approval remain pending**, not passed. Proceed to editable components and screenshot review once access returns; then make shared native code corrections in the separately approved implementation phase.

## Phase 3 — shared native iOS source correction (15 November 2026)

**Authority:** The user instructed that the original Foodnoms screenshot package be used directly, not that an additional Figma visual foundation be created and approved first. Phase 2's offline mockups are illustrative history and no longer an implementation prerequisite. This authorized source increment starts from `0c24e4e9f9219a7eff6c5b5da20975491cda22e5`, preserves all product features and does not pretend to have passed native runtime checks.

**Code corrections, shared first:**
- **FM-02:** `NativeGroupedList.ios.tsx` applies Expo 58-supported `contentShape(shapes.rectangle())` to the `HStack` containing icon, title, `Spacer` and chevron. The entire row is intended to be one hit target behind the existing native SwiftUI `Button`, not a collection of tappable text/icons. All three native consumers (Library, category items, Settings Hub) receive the shared fix.
- **FM-03/FM-07:** The seven Settings destination definitions now render without redundant explanatory subtitles through `MoreSheetContent` and `settings-hub`. Native Library categories Foods/Recipes/Meals also display one-line entries, matching the Foodnoms grouped-row reference. Routes, create/edit handlers, real item descriptions, library collection/count data and recently added entries are preserved.
- **FM-04 partial:** Secondary `PageHeader` back and Plus actions reuse the same `NativeAdaptiveHeader.ios` SwiftUI Button/glass owner as the main header, with a compact single-action layout. Native text actions use the module's native `Button` rather than an RN `MatteAction` feedback path. Existing action callbacks, accessibility labels and test IDs remain wired. The alternate non-iOS implementation remains a TypeScript resolver companion and is not an active Lab runtime.

**Still OPEN — not claimed as implemented:** The root `app/_layout.tsx` hides native Stack headers and `Shell.tsx` still places titles/action hosts with RN layout. Simply mounting `Stack.Toolbar` now would duplicate or collide with Shell; a coordinated native navigation bar migration with screen ownership, safe areas and retained header callbacks remains required. `ModalPresentation.tsx` still owns RN animation, pan gestures, keyboard metrics and dismissal for Notifications, date selection, editing, Copy/Move/Copy Day and Simulator; changing that shared presenter without verifying dirty-state, nested confirmations, keyboard and native onDismiss retention would risk data loss. These major changes remain in the Phase 3 continuation, not secretly marked complete.

**API provenance:** Context7 Expo SDK `/expo/expo/expo_58.0.22` SwiftUI Host/Button and `Stack.Toolbar` examples; official [Expo SDK 58 SwiftUI modifiers](https://docs.expo.dev/versions/v58.0.0/sdk/ui/swift-ui/modifiers/) documents `contentShape` for Spacer/blank row hit areas. Figma's named existing file was requested again, but the Starter-plan MCP rate limit blocked access; no Figma edit or new design approval is asserted.

**Evidence:** Guarded detached GitHub source candidate and exact changed-file comparison only. npm typecheck, ESLint, tests, iOS JS bundle, CocoaPods/Swift/Xcode, iPhone tap areas, screenshots, VoiceOver, Dynamic Type, safe areas, keyboard, modal gesture/dismiss and user visual sign-off are **NOT TESTED**. UI behavior remains to be verified with a native build.

**Next:** Complete the native header/toolbar and modal/keyboard lifecycle owners after inspecting every registered route and editor/confirmation consumer, then run the real Xcode and iPhone acceptance gates. Do not patch shapes or offsets screen-by-screen or replace real logging workflows with mockups.
