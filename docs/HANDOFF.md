# Glass Lab — Current Handoff (1 November 2026)

**Entry:** `AGENTS.md` → `ACTIVE_ENGINEERING_CONTRACT.md` → `SHARED_UI_EXPERIENCE_CONTRACT.md` → `CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md`. Only current explicit user approvals authorize more changes. Do not copy “CURRENT/LATEST” instructions from historical docs.

**1 November screenshot corrective:** Screenshots showed the old JS month/year chooser on iOS because the custom native module was unavailable, the redundant All Meals command, changing menu anchor while selecting, and oversized compact-task text. The native iOS calendar path now always uses an available system graphical picker: linked MultiDatePicker for multiple dates, Expo UI graphical DatePicker for one date and as the older-binary multi-select fallback with selected-date chips. The dropdown has only real meal categories. Fixed-width SwiftUI menu text keeps its trigger layout stable. Modal/field/Today typography was reduced within its role. Native visual QA is still pending.

**Approved seven-issue recovery:** native compact checked menu (no oversized Button icon); Apple graphical date/month-year selection; identical Copy/Move layout except one-vs-multiple; Total outlined field; fixed bottom-task frame with scroll-to-last-food on expansion; smaller food separator/name/quantity/macros layout; and repository governance cleanup with archived previous contradictory contracts.

**Protected:** one five-position native iOS `NativeTabs`, adaptive glass header, period selectors, FixedModal 90%, Clear Day confirmation, logging/copy/move domain snapshots, library/insights/outlook, existing SDK/dependencies, exact two workflows and zero GitHub Actions.

**QA:** Native `MultiDatePicker` in the custom local Swift module requires a newly compiled and installed iOS binary. The Expo UI graphical DatePicker path uses the already-linked `@expo/ui` native component, but it too requires iPhone verification. Vercel web status cannot prove either native path; device/browser/user acceptance is **NOT TESTED** until observed. Verify full source diff and all pending gates before claiming resolution.

Previous handoff: [historical archive](archive/HANDOFF_PRE_RECOVERY_2026-11-01.md).
