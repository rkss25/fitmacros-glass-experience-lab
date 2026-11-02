# Glass Lab — 1 November 2026 Recovery Cleanup Ledger

**Baseline:** `f9a6d7fdc18adfab47a762eedf52e90a8b6472f6`; all changed files derive from this pinned revision.

| Owner | Status | Reason |
| --- | --- | --- |
| `ACTIVE_ENGINEERING_CONTRACT.md`, `SHARED_UI_EXPERIENCE_CONTRACT.md`, `QUALITY_GATES.md` | REWRITE, ARCHIVE prior exact text | Stop mutually contradictory “CURRENT” directives; maintain one current contract. |
| `CURRENT_STATE.md`, `DECISIONS.md`, `HANDOFF.md` | REWRITE, ARCHIVE prior exact text | One status/decision/handoff source, not stacked releases. |
| `liquid-glass/SKILL.md` | REWRITE, ARCHIVE prior | Remove rejected SDK57 scrub tab, 4-tab + BottomAccessory, conflicting menu/calendar/FixedModal rules. Preserve canonical skill registration and section schema. |
| `CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md` | REWRITE | Accurate source/destination, native calendar, fixed sheet, compact details. |
| `NativeValueMenu.ios.tsx` | REPAIR | Native compact system Toggle check style in single/multi instead of leading large Button icon. |
| `FitmacrosCalendarModule.swift` | REPLACE | Apple native DatePicker and MultiDatePicker month/year presentation, preserve ISO date-only bridge. |
| `ModalPresentation.tsx`, `LogTaskSummary.tsx` and Copy/Copy Day consumers | REPAIR | Fixed modal frame, on-expand scroll end, compact and wrapped detail presentation. |
| `verify-ui-parity-contract.mjs` and focused tests | UPDATE | Assert active controls and forbid rejected/deleted owners rather than assert old behavior. |
| Product logic, production, other routes, exact upstream workflow skills | KEEP | No unapproved scope changes. |

**Recovery:** prior files are archived under `docs/archive/*PRE_RECOVERY_2026-11-01.md` and in immutable original Git revision. Never interpret them as current requirements. Device/native and visual evidence remain independent of static source checks.

## 1 November — corrective after physical iPhone screenshots
- **Problem confirmed:** `DateCalendar.ios.tsx` quietly rendered `DateCalendarFallback` when local `FitmacrosCalendar` wasn't in the installed binary; Swift source updates alone could not fix that screenshot. Current iOS fallback is the built-in `@expo/ui/swift-ui` graphical `DatePicker` instead of a JS grid. Multiple dates on older binaries use selectable dates plus removable chips; rebuilt app uses linked native `MultiDatePicker`.
- **Problem confirmed:** `MealChoiceField` injected a synthetic `All Meals` option and changed the value string while its SwiftUI native menu remained open. Only actual meal categories are offered; all populated source categories are selected initially. `NativeValueMenu` uses a fixed-width text frame/compact role to stabilize the popup anchor, still requiring device verification.
- **Typography:** compact task title/field value/Today action refined without changing reading pages or global typography. `verify-ui-parity-contract.mjs` updated to reject the old iOS fallback/sentinel and check the present contracts, not archived headings. Native visual validation remains pending.

## 2 November — Batch 1 scoped cleanup decisions

| Owner | Classification | Evidence, consumers and regression risk |
| --- | --- | --- |
| `NativeValueMenu.ios.tsx`, `NativeValueMenu.tsx`, `MealChoiceField.tsx`, `mealSelection.ts` | FIX / KEEP | Native Toggle supplies requested Bool; old bridge discarded it. One idempotent selection policy now protects Copy Day/Copy/Move and does not alter menu appearance. |
| `CopyDaySheet.tsx`, `MealDestinationSheet.tsx` | FIX | Consumers apply explicit native next state rather than reverse the last selected state. Exactly-once submission gate and original food categories remain. |
| `GoToDateSheet.tsx` | FIX | Mounted sheet could retain the prior date between openings; guarded visible transition refreshes draft without an effect-driven visible reset. |
| `NativeAdaptiveHeader.ios.tsx`, `NativeTabs`, `MoreSheet.ios.tsx`, `ModalPresentation.tsx` | KEEP / INVESTIGATE | Native hit geometry, dynamic tab hidden remount, menu ownership, overlays and gesture conflicts require device reproduction. No speculative replacement. |
| Existing stale UI source-text tests and contradictory dated skills | CONSOLIDATE / FIX (deferred Batch 3) | Verify failures/approval before modifying historical expectations. Scope-limited Batch 1 test added, existing invalid assumptions not falsely marked PASS. |

## 2 November — Batch 1 header registration ownership

| Owner | Classification | Source evidence and retained risk |
| --- | --- | --- |
| `Shell.tsx` `ScreenHeader`, `headerRegistration.ts` | FIX / KEEP | Previously registered inline `menuActions` and `contextAction` functions anew during scroll-render. Registration now keys visible menu/sharing semantics, while stable delegates read the latest callback. Avoid native SwiftUI host churn from registration notifications. |
| `NavMotionProvider`, `NativeAdaptiveHeader.ios.tsx`, `NativeHeaderMenu.tsx` | KEEP | Existing canonical subscriber, single SwiftUI capsule and fallback remain; no new header renderer or gesture engine. |
| `NativeTabs hidden`, `setBottomTaskTabHidden` | KEEP | SDK 58 supports dynamic top-level bar visibility. Earlier remount concern applied to individual trigger hiding; there is no source evidence of that here. |
| Device hit testing / interrupted gestures / menu-to-modal navigation | INVESTIGATE LATER | Physical iPhone checks deferred until after all phases. Source tests cannot certify actual touch delivery. |

## 2 November — Batch 2 fallback owner audit

| Path or role | Decision | Evidence and protected boundary |
| --- | --- | --- |
| `src/ui/Shell.tsx` fallback header pill and menu rows | FIX / KEEP | Whole-capsule `scaleX/scaleY` distorted the fallback glass shape; move spring transform to active glyph, preserve width transition and fixed anchor. Fixed icon columns/left-aligned labels correct variable-length popup alignment. |
| `MatteAction.tsx`, `useMattePress.ts` | REUSE / KEEP | Header menu rows previously bare Pressables with no shared matte dwell; now consume existing `MatteAction` feedback role without creating another hook. |
| `tokens.ts` floating radii `23/6/17` | REUSE / KEEP | Header popup previously used independent radii `18/12`; now consumes canonical parent/inset/child roles. |
| `NativeAdaptiveHeader.ios.tsx`, `NativeActionMenu.tsx`, native `NativeTabs` | KEEP / NO CHANGE | Device native system materials, menu presentation, tab behavior remain source-identical. |
| Header manual popup versus `FloatingModal` anchored popup | INVESTIGATE IN BATCH 3 | Duplicate presentation composition remains; do not migrate speculatively until anchor stability, keyboard and scroll clipping are repro-tested. |
| Fallback and accessibility visual acceptance | PENDING | Source assertions only. Deferred consolidated device/browser campaign; do not label visual PASS. |
