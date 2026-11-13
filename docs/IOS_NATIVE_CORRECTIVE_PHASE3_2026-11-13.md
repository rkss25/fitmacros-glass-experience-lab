# Native iOS corrective Phase 3 — Shared modals and forms

**13 November 2026.** Isolated repository: `rkss25/fitmacros-glass-experience-lab`. Exact implementation baseline: `c008c715b8ebd58f70edfb5cc5ab942b215d6522`. This is Phase 3 of the NEW six-phase user-directed corrective roadmap, **not** the earlier native-first phase numbering.

> **Source checkpoint only.** The user's 36-finding screenshot audit remains open for fresh iPhone build, native compilation, accessibility, real touch and explicit visual acceptance. No web/TypeScript build can establish SwiftUI geometry or genuine Liquid Glass rendering.

## Scope, shared ownership, preserved consumers

| Finding / surface | Canonical owner | Phase 3 source correction |
| --- | --- | --- |
| Notifications fixed modal visually too tall and out of proportion | `ModalPresentation.FixedModal`, existing `Shell.tsx` Notifications content | Keep one canonical `FixedModal` on native iOS and fallback, no competing native BottomSheet. `contentHeightHint` is now a **first-paint estimate**, not the final hard-coded content size: the fixed modal measures its real body `onLayout`, adds one header/content/bottom safe-area budget, and caps at available viewport with normal ScrollView overflow. Standard Copy/Move and editor fixed sheets remain full-height. A newly emptied Notifications sheet remeasures. |
| X, Check, Share, Erase differ between fixed and calendar floating modals | `ModalPresentation.tsx`, shared `ModalActionGlyph`, `headerMaterialMath.HEADER_ACTION_SIZE` | One shared modal icon grammar with original 44pt `GlassControl` hitboxes and native `GlassView` material. Preserve separately justified `FixedModal` versus Go to Date calendar `FloatingModal` shell/gesture/height roles; reuse X/Check sizes/colors, maintain disabled Erase quiet state. Do not insert a second confirmation presenter. |
| Copy Breakfast / Copy Day source-destination label, value and chevron cluster sits above optical field center | `MealChoiceField.tsx` + `NativeValueMenu.ios.tsx` used by `MealDestinationSheet` and `CopyDaySheet` | Native SwiftUI `Host`, `Menu`/`Picker` and trigger `HStack` now occupy the **measured native field's inner height** (`controlSizes.field - 2`) instead of a 44pt host floating inside a 54pt outlined field. Label/value both use matching subheadline metrics with distinct approved weight. Preserve original exclusive native Picker selection, native multi Toggle behavior, accessibility label and four real meal categories. Fallback retains its distinct polished shared selection field. |
| Destructive confirmations: double taps, cancel during mutation and stale error after reopen | `ConfirmationActions.tsx` and existing `createSubmissionGate` | One existing gate remains authoritative. Also disable Cancel and Confirm while operation is pending, guard cancellation against the gate, reset presentation-only error/pending state between openings, and ignore late async completions from an older dialog generation. No new duplicate dialog design or arithmetic/business changes. Existing Clear, Delete, Demo Reset and Discard consumers inherit the same behavior. |
| Old source-only contracts demand retired modal code | Relevant existing `tests/app` files | Reconcile stale exact-string checks to current owner names (`maximumSheetHeight`, shared modal slot token, inline discard confirmation). Preserve meaningful dismissal, date, safe-area and domain assertions. Do not invent premature visual/timing snapshot locks. |

## Unchanged responsibilities

`CopyDaySheet`, `MealDestinationSheet`, `GoToDateSheet`, `NutrientTotalsSheet`, food editing, LoggingModal, Simulator and domain persistence remain the same consumer/business logic. Copy/Move selection and `submissionGate`, date range/state, navigation and tab behavior stay intact. Modal floating calendar remains distinct from task fixed sheet **in outer presentation only**. No changes to original nutrient values, 37-metric semantics, food/source IDs, billing, Firebase, platform permissions or native modules.

## Verification and remaining gates

**SOURCE CHECK:** Inspect exact-base/candidate blobs and diff; one `FixedModal`, one `ConfirmationActions`, one NativeValueMenu for both source/destination consumers; no UIKit overlay or second notification sheet; preserved 44pt actions and selected-meal callbacks.

**WEB CHECK:** Exact published-commit Vercel TypeScript, ESLint and export statuses, independently recorded. A web READY result is not native validation.

**NATIVE/USER CHECK — OPEN:** Install a freshly built iPhone binary. Compare Notifications with any fixed editor at 0, 1, 3 and 15 notifications; verify real content height, grouped title/time baseline, X/Erase alignment and dynamic text/scroll. Compare Copy Breakfast / Move Food / Copy Day destination-field label, selected value and chevron both vertically and horizontally, menu selection/Toggle, scroll expansion, safe area, X/Check and dismiss/reopen. Compare Go to Date X/Check optical placement; date-cell styling remains Phase 4. Tap confirm twice rapidly, cancel during pending mutation and retry failure without duplicate writes; check reduced motion/transparency, dark/light, VoiceOver and keyboard. **No actual native build/device/screenshots were executed in this source delivery.**

**Next:** Phase 4 calendar/date selection; Phase 5 lists, controls and feedback; Phase 6 comprehensive shared-owner cleanup; then integrated native/device acceptance. Earlier screenshot problems remain OPEN until evidenced resolved.
