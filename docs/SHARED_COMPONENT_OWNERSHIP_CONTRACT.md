# Shared component ownership contract — ACTIVE (16 November 2026)

**User-approved invariant: ONE CANONICAL COMPONENT PER SEMANTIC ROLE, reused everywhere it serves that role.** This is a mandatory engineering and review gate, not a design preference. It applies to every future UI fix, audit and handoff in the isolated `rkss25/fitmacros-glass-experience-lab` repository.

**Authority:** latest explicit user instruction, this contract, [AGENTS](../AGENTS.md), [engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [quality gates](QUALITY_GATES.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), and [native-first master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md). Keep canonical upstream Workflow A/B skills unchanged. Historical contradictory statements are superseded.

## Current platform boundary

- **Only native iOS UI is being actively refined**, while keeping the Expo/React Native application foundation, navigation integration, state, data and business logic: **hybrid**, not a full Swift rewrite.
- **One authoritative iOS renderer per semantic role**, using native SwiftUI/UIKit system controls, materials, feedback and interactions where appropriate. A shared RN interface name does not establish single iOS rendering ownership.
- **No silent native-to-RN fallback on iOS** for a control assigned to SwiftUI/UIKit. Missing native module/autolinking/compilation is an integration blocker, not permission to switch native appearance during runtime.
- Android/web/PWA fallback implementations remain preserved but are **not the current visual redesign target**. Keep shared functionality; do not delete, restyle or synchronize fallback UI without explicit scope.
- Distinct semantic roles (fixed sheet versus floating popup; page list versus contextual menu) may use appropriate different presentations from shared owners. Different platforms may use adapters. Neither justifies duplicate components for the *same native iOS role*.

## Mandatory workflow — every UI change

1. **Pin live main and inspect real code**. Before editing, identify the defect, one canonical owner, every active consumer, competing/alternate implementations, relevant platform bridge and protected behaviors. Search existing components before creating anything.
2. **Fix the owner once.** No per-screen workaround, parallel renderer or independent variant for the same role. If an existing duplicate is active, consolidate callers on the canonical owner while preserving features.
3. **Migrate and verify all consumers together**, including date/selection values, appearance, press/hold, safe area, accessibility, gestures, disabled states, screen states and callbacks. Avoid hidden duplication in platform or fallback branches.
4. **Document justified exceptions** at the owner boundary. An unresolved visual mismatch is not an exception. Keep small-fix batches scoped to 1–3 user-reported issues.
5. **Separate validation classes.** Run available code/source/type/lint and meaningful functional checks; inspect genuine Swift/Xcode/native build, rendered iPhone UI, light/dark, a11y and real gestures when available. Unexecuted checks remain NOT TESTED/PENDING. A commit, regex, or Vercel deployment is not iPhone user acceptance. No premature visual-style tests for exploratory designs.
6. **Every UI delivery must report:** baseline SHA; canonical owner; all consumers; duplicate resolution; exact changed files/commit; checks actually run; and unverified native/device/user-acceptance gates. **If ownership and consumers are not accounted for, do not claim the defect is fixed.**

## Current owner map — recheck latest source each time

| Role | Canonical iOS owner | Consumers and boundaries |
| --- | --- | --- |
| Native tabs / Plus | `app/(main)/_layout.ios.tsx` Apple `NativeTabs`; `app/(main)/log.tsx` Log route | Logs, Insights, Library, system-prominent Plus; `src/ui/Shell.tsx` renders fallback navigation, not a second iOS tab bar |
| Native calendar | `src/ui/DateCalendar.ios.tsx` -> `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` | `GoToDateSheet.tsx`, `CopyDaySheet.tsx`, `MealDestinationSheet.tsx` (Copy/Move), one single/multiple-select renderer. Existing `DateCalendarFallback.tsx` on iOS is an **OPEN VIOLATION**, not approved final architecture |
| Fixed/floating modals | `src/ui/ModalPresentation.tsx` + `headerMaterialMath.ts` + `GlassSurface.tsx` | One presentation owner, distinct fixed and floating roles, shared geometry/actions; no screen-local shells |
| Modal action controls | `GlassControl` and shared `ModalActionGlyph`, native system actions where owned | X/Check/Share/Erase and applicable header actions with stable hitboxes |
| Meal selection | `MealChoiceField.tsx` + `NativeValueMenu.ios.tsx` + `mealSelection.ts` | Copy Day / Copy Food / Copy Meal / Move; preserve source/destination semantics |
| Segmented selectors | `SegmentedTabs.tsx` + `NativePeriodTabs.ios.tsx` | Insights/Simulator and metric details |
| Confirmations | `ConfirmationActions.tsx` + `submissionGate.ts` | Clear/Delete/Discard and other relevant destructive submissions |
| Lists versus menus | `NativeGroupedList.ios.tsx` for iOS grouped page lists; native action/context menu owner for menus | Different roles, one action/semantic source when appropriate |

## Unresolved implementation facts (not closed by documentation)

- `DateCalendar.ios.tsx` **currently** switches to `DateCalendarFallback` if `FitmacrosCalendar` is missing. This must be corrected in a separately authorized **source implementation** with real Expo autolinking and native Swift build checks. The committed native integration has not been proven by an iPhone build.
- Plus long-press icon behavior and exact modal edge curvature are **NOT DEVICE-VERIFIED**. The recent source patches cannot be treated as visual acceptance.
- Go to Date, Copy Day and Copy/Move already share a calendar entry point, but native rendering and all-consumer consistency remain **PENDING iPhone evidence**.

**This governance change alters the instructions and review gates only. It does not itself modify app UI, fix the calendar fallback, build an app, or resolve pending device acceptance.**
