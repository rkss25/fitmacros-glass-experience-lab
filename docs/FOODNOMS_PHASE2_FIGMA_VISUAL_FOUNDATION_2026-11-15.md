> **15 NOV 2026 USER OVERRIDE:** The user explicitly removed the separate Figma visual foundation as a prerequisite. Foodnoms' original 10-image reference ZIP + REFERENCE_MAP.md now drive direct code implementation; this page remains an optional/historical design exploration only. Unfinished Figma work is NOT a development blocker, and there is no need to manufacture Figma acceptance. No Figma artboards were updated. See [direct implementation](FOODNOMS_VISUAL_RECOVERY_2026-11-14.md#remaining-phase-native-source-integration-15-november-2026).

# Phase 2 — Foodnoms-referenced native iOS visual foundation
**Date:** 15 November 2026  
**State:** Offline review board/specification delivered; **Figma write blocked**, therefore the editable Figma implementation is **NOT COMPLETE**. Do not advertise Phase 2 as in-Figma accepted or move to source implementation on the assumption that these draft visuals were approved.

## Provenance and verification
- Pinned GitHub baseline: `9fcef63970b31d40e11e438706cb7a4fe4fc7138` (Phase 1 docs-only commit). No application source, product state, native modules, tests, dependencies or assets changed during Phase 2.
- User's 10-file reference package: `fitmacros-foodnoms-visual-reference-2026-11-14(1).zip`, SHA-256 `c253b71e269c3a4d73ccd9b14456eb6e15ad38119caaeb7da6bf8c44fe2f0b69`. `IMG_6736.jpeg` is fitmacros' comparator, **not** a Foodnoms image. The accompanying `REFERENCE_MAP.md` is primary provenance.
- Figma source: [existing native foundation](https://www.figma.com/design/xIOngop57IdZbGfaAK7eun), page `0:1`; foundation `4:2`, Library `5:2`, Insights `5:32`, Logs `5:90`. Existing frame IDs are references, not new work or proof of functional Figma edits.
- Figma session `dfbcae2b-0afa-477b-9c09-34767764a904` read its page metadata and library inventory. Figma account is on **Starter**; subsequent `get_screenshot` and `use_figma` returned **"You've reached the Figma MCP tool call limit on the Starter plan."** No nodes, variables, components, variants or files were mutated by this phase.
- Context7 resolved `/expo/expo/expo_58.0.22`, whose actual @expo/ui SwiftUI examples confirm native Host + Button and Apple-adaptive colors; source code integration is NOT part of this phase.
- Offline **vector review board** (delivered as chat attachments, **not imported into Figma**): `fitmacros-phase2-ios-visual-foundation.svg`, SHA-256 `13e6687a5adcce1ac4f4661ee240f034d013edbaae7078567ad3f9a7efe2af06`, 376 SVG elements, six named groups (library, settings, logs, insights, foods, date-sheet). Rendered preview `fitmacros-phase2-ios-visual-foundation.png`, SHA-256 `2395034f90dc281bc960ad9b9a85d40367e89e22bf356aad345fdce252774ae9`. The SVG has individual shapes and text elements; it is a static source/reference, **not proof that native editable Figma text or instances exist**. Preserve/re-attach these files to finish the Figma phase.

## Locked source-of-truth design boundaries
1. Native iOS only: Expo SDK 58 + React Native for product/domain and SwiftUI/UIKit for native controls. No web/Android/PWA, Vercel or fallback.
2. Exactly **Logs | Insights | Library**, with **one separate system-prominent Plus**. Simulator belongs inside Insights; reuse the same `SegmentedTabs` → `NativePeriodTabs.ios` system segment as metric details.
3. The reference's orange belongs to Foodnoms. Preserve fitmacros system blue `#007AFF` and the active nutrient color definitions: calories `#FB3C43`, protein `#FF8725`, carbohydrates `#1BC65D`, total fat `#E8B917` (source: `src/ui/tokens.ts`). Avoid inventing a new accent palette.
4. Screenshots determine **content hierarchy, readable density and group anatomy**, never custom native material, calendar wheels, tab controls, sheet physics, hit targets, menu interactions or animations. Do not implement a fake glass effect from the visual board.
5. The six screens use illustrative numbers and labels, not live product state; preserve actual nutrition and route semantics, 37 nutrients, persistence, edit/copy/move, and Simulator/export paths.

## Candidate visual foundation (dark appearance; current active Light tokens remain unchanged)

| Semantic role | Design target | Native/code boundary |
| --- | --- | --- |
| Background | black `#000000` | Honor adaptive appearance; do **not** force dark mode throughout the app |
| Grouped content | charcoal `#1C1C1E` | SwiftUI inset grouped lists and appropriate RN content surfaces |
| Elevated content | dark grey `#2C2C2E` | System-owned sheets adapt their own materials |
| Separator | restrained `#3A3A3C`; inset to text after leading icon | Avoid menu separators that system menus do not supply |
| Primary/secondary | white `#F6F6F7`; secondary `#B3B3B8` | Prefer system primary/secondary semantics and Dynamic Type |
| Accent | system blue `#007AFF` | Use only for meaningful tint/selection/action roles |
| Large content title | ~34pt bold; generous baseline clearance | Native system navigation titles take precedence over mockup offsets |
| Section title | ~20pt semibold | Used consistently in Logs/Insights/Library |
| Grouped row | ~17pt regular label; ~58pt specimen row; ~17pt horizontal gutter; inset separator | Row geometry **not** a fixed iOS hit-target instruction; whole row must activate |
| Supporting detail | ~13pt regular, secondary | Allowed for actual food/item details, NOT unnecessary Settings navigation explanations |
| Metric value | ~28pt semibold with compact supporting detail | Dynamic width, scaling, progress ring/card content must not clip |
| Group shape | approx. 19–20pt content group radius | Do **not** apply this radius to system controls; screenshot geometry is provisional |

## Six screen comparison contracts (proposed review targets; not implementation acceptance)

### 1. Library — `IMG_6747.png` + Figma `5:2`
A readable large Library title. A **single shared grouped category section** with Foods, Recipes, Meals, leading identifiable icons, quiet trailing chevrons, inset separators, one-line labels. All row geometry including icon, whitespace, label and accessory is **one accessible touch target**. `Recently Added` is distinct and may show meaningful item-specific subtitles. Draft choice: do **not** display the noisy `N saved` string as a second line on category navigation; preserve count data and reconsider compact trailing counts only if user explicitly wants them. Preserve category opening and New Food/Recipe/Meal routes. Canonical implementation owner: `NativeGroupedList.ios.tsx`, consumed by `app/(main)/library.tsx`, category screens and Settings Hub.

### 2. Settings — `IMG_6747.png` grouped rows and `IMG_6749.png` form-role reference
Two visually quiet sections, **Account & Preferences** (Profile, Goals, Appearance) and **Pages & Resources** (Pages, Help & Resources, About fitmacros, Demo Tools). No per-row explanatory subtitles on navigation lists; keep meaningful descriptions on destination forms and preserve all routes. Do not introduce a new Settings-specific row renderer. Source: `src/ui/MoreSheetContent.tsx` and `app/settings-hub.tsx`, through the same native grouped-list owner.

### 3. Logs — `IMG_6741.png` and user-reported `IMG_6736.jpeg` comparator
Large title; one **unified** toolbar action capsule covering Share/Notifications/More rather than three arbitrarily shaped bubbles. Current-day shortcut in blue text when not selected; selected day blue-filled with white text. Legible date, two-column goal metric hierarchy, entries-first meal sections, compact Add Food affordance. Full Go to Date remains the Apple `DatePicker`; the seven-day shortcut remains app-specific SwiftUI `DayCarousel.ios.tsx`. **One native toolbar owner** must govern the action role in Phase 3; do not patch per-route x/y offsets or recreate motion.

### 4. Insights — `IMG_6746.png` + Figma `5:32`
Consistent large title, semantic metric pairs, readable values and compact charts. The `Insights | Simulator` selector is **the existing shared native segmented owner**, not a lookalike built from Figma rectangles. Preserve all real metrics, current calculations, simulator state, scenario editing and PDF export.

### 5. Foods — `IMG_6748.png`
Consistent Library subroute back/title/header hierarchy, native search with one search role, clear empty state and Create Food action. Preserve edit/create flows, results, filtering and keyboard behavior; avoid duplicate React Native/native toolbar feedback.

### 6. Go to Date — `IMG_6743.jpeg` and `IMG_6744.jpeg`
Static sheet silhouette documents content hierarchy only: cancel, title, confirm, month navigation, dates, Today. Actual screen must be a **genuine Apple date picker in native presentation**, not the illustrated SVG calendar/wheel. Confirm/Cancel and unsaved/date-selection semantics remain real; test Today, picked vs current, fast navigation, month-year and VoiceOver separately. Avoid copying Foodnoms' orange highlight or custom sheet opacity.

## Figma implementation backlog — explicitly blocked this session

1. On restored write access, reopen the **existing** file (do not silently create a competing Figma document). Read current source frames/variables/components first and use the newest approved source; keep original frames intact unless specifically approved to edit.
2. Create a clearly named **Phase 2 draft review** page/section containing native content foundations, styles and a canonical one-line grouped row component with variants appropriate to navigation vs detail, then **three primary editable screen compositions** for Library, Logs and Insights plus supporting Settings, Foods and Go to Date review states. User can review them side by side. Keep component masters separate from screen instances. Import only assets legitimately available and preserve their attribution.
3. Favor local project components/tokens, then compatible Apple iOS library components **after any required EULA is accepted**; no mockup imitation of Apple system controls where the kit/platform must own them.
4. Verify all Figma text layers have actual non-zero readable bounds; component instances/variables/auto-layout remain editable; layout no clipping at 393pt, no missing row icon/chevron, no duplicate overlays and no incompatible Figma variant matrices. Include Light/Dark handling if Figma plan supports modes; do not pretend the collection supports them without evidence.
5. Record new actual node IDs and screenshot evidence in this document before calling Phase 2's Figma gate passed. User approval is separate from mere Figma mutation.

## Phase 3 handoff — code repair only after design validation
- P1: consolidate main/secondary header roles (`Shell.tsx`, `NativeAdaptiveHeader.ios.tsx`, `PageHeader.tsx`) and map routes/actions before touching layout. Confirm one shared native owner rather than competing React Native glass wrappers.
- P1: fix the native **entire row** touch target in `NativeGroupedList.ios.tsx`, validate icon/label/blank space/chevron taps on a real iPhone, and migrate all equivalent consumers at once. A static Figma hit plane does not prove a native hit target.
- P1 visual: remove unnecessary settings navigation subtitles through the shared data/row contract; retain route actions and genuine details.
- P1: only after consumer inventory, migrate `ModalPresentation.tsx` away from competing RN motion to supported native presentation while preserving edit drafts, keyboard, nested confirmations and accessibility.
- P2: verify typography and content geometry on actual devices, Dynamic Type, VoiceOver and light/dark. Do not turn screenshot pixels into runtime hardcoded native control sizes.

## Gates and truthful status
**PASS:** pinned existing source, direct ZIP/reference inspection, verified existing Figma metadata/library inventory, version-matched Expo documentation, separate 6-screen offline SVG and rendered PNG review, and repository design/handoff documentation once published.

**BLOCKED / NOT DONE:** Figma edits, live editable components/variables/layout review, Apple kit EULA and available modes validation, Figma screenshot comparison, user visual acceptance.

**NOT TESTED / OUT OF PHASE:** npm, native JS bundle, CocoaPods, Swift/Xcode, iOS runtime, native hit target, Dynamic Type, VoiceOver, keyboard, device visual behavior. No UI code touched or app behavior changed.

**Recovery:** when Figma MCP write quota is available, use the linked existing file, this source-provenance record and reattached offline board. Finish Figma edits and visual verification before declaring Phase 2 complete. No Figma node/ID can be inferred for objects that were never created.
