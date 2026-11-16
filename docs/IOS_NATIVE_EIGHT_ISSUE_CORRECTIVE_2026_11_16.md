# Eight-issue shared native iOS corrective — source delivery & acceptance register

**Authorized 16 November 2026.** Repo: `rkss25/fitmacros-glass-experience-lab`, source baseline `7fdc33768d8e0ef588cbb8c9e387e6ecd5d46197` (Codex's installation-fix commit). This source implementation is not a successful native build or user-accepted visual result. `AGENTS.md`, `CANONICAL_SHARED_COMPONENT_REGISTRY.md`, `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, and the existing hybrid architecture continue to govern. Do not rewrite Codex's `Podfile.lock`, calendar installation preparation, or original business logic.

## Canonical owners and consumer migration

| Issue | Single owner / affected consumers | Change and evidence boundary |
| --- | --- | --- |
| 1. Header and mis-taps | `Shell.tsx` + `NativeAdaptiveHeader.ios.tsx`; Logs / Insights / Library | One native SwiftUI header host; full 44-pt actual glyph hit content, Share + Settings in a grouped glass capsule, More separately wrapped, native spring update. Removed the header Bell; Notifications now belongs to shared Settings rows (`MoreSheetContent.tsx` / `settings-hub.tsx`) and one `NotificationSettingsSheet.tsx`. Original Lab alerts/clear operation retained there; iOS Settings opens system notification controls rather than pretending the Lab has an implemented push backend. First-tap and physical motion quality still require an installed iPhone test. |
| 2. Modal edges | `ModalPresentation.tsx`, shared `headerMaterialMath.ts` and `GlassSurface.tsx` | Native fixed sheets continue to use SwiftUI BottomSheet (Apple sheet corners/drag), now with shared 17pt side margin for header buttons instead of an incorrectly small inferred corner inset. Native floating popups use continuous corners and shared edge spacing. Exact concentric agreement with a particular phone's physical display corner remains a device screenshot gate; safe-area heuristics alone cannot prove a perfect pixel match. |
| 3. Go to Date | `GoToDateSheet.tsx`, `FloatingModal variant="calendar"` | No Check, no dark backdrop, single date or Today navigates immediately; remains a content-sized bottom-floating glass submenu in fixed location. Outer GlassSurface is `interactive` to delegate native material feedback to UIKit; actual whole-surface grow and release quality on each touch is an **OPEN iPhone motion gate**, not inferred from `interactive` alone. |
| 4. Dropdown arrows | `DisclosureChevron` in `Disclosure.tsx` for stateful RN disclosures/fields; `NativeValueMenu.ios.tsx` for system Menu/Picker triggers | Stateful chevrons are accent colored, point right at rest and animate 90° down on expansion, respect Reduce Motion. Native SwiftUI Menu/Picker trigger displays an accent right chevron. **Limit:** Expo SwiftUI Menu/Picker does not expose a documented open/close callback in the current integration, so rotation while the native menu is open is **not yet confirmed**; we did not add a competing touch recognizer or second Menu. |
| 5. Calendar | The existing `FitmacrosCalendarModule.swift` only | Six fixed-height rows every month; out-of-month slots remain invisible instead of cluttering with extra dates. Weekday and date cell positions do not shift across months. Month/year selector now uses a single two-component `UIPickerView`, giving one system row-selection bar across both columns instead of separate wheel highlights. The active label/chevron are blue, month previous/next arrows neutral. One canonical native bridge continues serving Go to Date, Copy Day, Move, and food date fields. Native Swift compile, wheel interaction, bounds and the actual single highlight remain external checks. |
| 6. Nutrient Totals | `app/(main)/today.tsx` via existing `MatteAction` | Full-width accent-filled matte pill immediately beneath Goals; no custom parallel action component. |
| 7. Fixed Check | `fixedModalCheck.ts` + the shared `FixedModal` renderers; Food Details, Widget Manager, Food Log, Manual, Copy/Move | Same Check rule for every fixed presenter: if explicit `dirty=false`, disable; if `dirty=true`, allow unless invalid/saving; if `dirty` omitted, allow valid creation/commit actions (e.g. Add to Diary or Copy). Native header geometry corrected. Existing per-editor validation and submission gates preserved. |
| 8. Prominent Plus blue | `app/(main)/_layout.ios.tsx`, `ios/fitmacrosLab/Images.xcassets/AccentColor.colorset` and Xcode asset setting | Keep the genuine system `prominent` tab and SF Symbol with no custom overlay. Configure canonical system accent blue in the Xcode asset catalog and native `DynamicColorIOS` selected tint (#007AFF light, #0A84FF dark). Apple may still render the **prominent button's resting glass fill** in a system-defined material color, which is not guaranteed to equal a blue opaque fill; verify actual appearance and supported OS customization before claiming perfect match. |

## Shared rules upheld

- No changes to production fitmacros, React Native/Expo dependency versions, Podfile.lock, signing identity, diary/domain logic, USDA catalog, Simulator, login/onboarding data or billing.
- One NativeTabs prominent action and three destination tabs, exactly one native general calendar and distinct Logs week/DOB wheel.
- No fake native calendar fallback, duplicate native header, custom competing JS press recognizer, or unapproved custom glass overlay.
- A native `UIPickerView` as an implementation detail *inside* the existing calendar module is not a second calendar owner.
- Date selection still respects its established single/multi semantics; Go to Date changes only its immediate navigation contract.

## Evidence and release acceptance

| Gate | Status |
| --- | --- |
| Pinned GitHub source, intentional path inventory, guarded candidate-tree integrity and static source invariants | Inspect and record in this delivery |
| Targeted pure check-eligibility tests | Source added; execution **NOT RUN** absent a checked-out Node environment |
| npm TypeScript, ESLint, app tests, native Expo module autolinking, CocoaPods | **NOT RUN** here; must execute in actual checked-out repository |
| Swift/Xcode build and physical iPhone install | **NOT RUN** here; do not claim Codex installation fix automatically passes |
| Header first-tap and press feedback, grouped/separate live morph, Plus blue appearance and hold, actual concentric modal corners, whole-calendar grow per tap, native menu arrow rotation, single unified picker highlight | **OPEN physical-device visual and interaction checks** |
| Final user visual acceptance | **PENDING** |

Use the consolidated device QA path after building from the exact published SHA; file source and release evidence separately. Correct any actionable device differences in the same canonical owners, never screen-local workarounds.
