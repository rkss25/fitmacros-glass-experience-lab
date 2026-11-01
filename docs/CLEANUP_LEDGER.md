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
