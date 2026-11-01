# Glass Lab — Current State (1 November 2026)

**Source baseline before this recovery:** `f9a6d7fdc18adfab47a762eedf52e90a8b6472f6`. This current-state document accompanies the approved full recovery candidate; commit and validation evidence belong in the actual delivery report.

- App: Expo SDK58 / RN0.88 cross-platform demo Lab, no live fitmacros-prod writes.
- Navigation: native iOS system `NativeTabs` with Logs, Insights, +, Outlook, Library; retain original header capsule/selector.
- Canonical task owner: `FloatingModal` bottom-task / `DateCalendar` / `MealChoiceField` / `LogTaskTotal`. Current changes replace custom iOS grid with system graphical DatePicker/MultiDatePicker, keep sheet height fixed through expansion, add auto-scroll, neutral Total field and compact food details. Copy Day source filtering and other domain semantics protected.
- Repository governance: one active engineering contract, one active shared UI contract, current quality gates and 20 canonical skills. Previous contradictory 25–31 October history archived, not active instructions.
- Status: source candidate must be audited against exact final GitHub SHA. Vercel builds establish web build only. Native Swift compilation, actual iPhone picker/scroll/menu appearance, Android, PWA and user acceptance are **NOT TESTED** unless separately evidenced.
- Historical pre-recovery state: [archive](archive/CURRENT_STATE_PRE_RECOVERY_2026-11-01.md).

**Current screenshot corrective:** Expo UI graphical native DatePicker is used even when the custom calendar module isn't linked; linked builds use MultiDatePicker for multiple dates, unlinked multi-date flows use selected-date chips. Copy Day no longer offers an All Meals command, and the native menu trigger has stable text bounds. Build/test/device QA must still be separately recorded.
