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
