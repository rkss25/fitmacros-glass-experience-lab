> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Old immediate-fallback action semantics, green accent and prior dark palette are superseded. Current fallback uses shared press feedback, while browser Share remains synchronous. No source rollback, deletion or user visual acceptance is implied.

---

# 2026-10-24 — Visual Corrective: Neutral Dark & Detail Hierarchy

**Scope:** fitmacros Glass Experience Lab only. Approved screen-level corrective response to the user's 2026-10-24 screenshots; production remains isolated. User visual acceptance remains pending.

## Changes
- Share no longer opens a floating informational message/toast. It uses supported native/system share where available, or attempts the browser clipboard fallback silently. No toast system has been introduced.
- The header pill uses immediate action dispatch and press-release handling like the already-approved bottom navigation. No delayed `runHeaderAction` route and no popup-open cancellation interrupting the press animation. The bottom nav's code and timing were not changed. Popup close leaves the header's next press fully responsive.
- Dark Mode palette now uses near-black neutral canvas `#101012`, charcoal content cards `#202023`, neutral `#242427` secondary/form surface, low-chroma neutral navigation glass and flat gray selectors; remove prior blue-slate color cast. Keep fitmacros green, semantic nutrient colors, and the light palette unchanged. Theme selection remains persisted.
- Food Log nutrient/goal details group the icon, consumed/target headline, date and status inside one flat content card. The separately carded 2×2 meal totals and chart remain.
- Insights Selected block retains the fixed Selected label/date/value arrangement, but renders the value as a distinct 19pt semibold number, target as 14pt regular muted, and units as 13pt regular muted. Metrics/targets and chart meanings do not change.

## Validation boundaries
- TypeScript, ESLint, app tests and focused Chrome mobile browser check are mandatory before release.
- Focused browser run demonstrated three consecutive Notifications open/close cycles with visible pill motion; Share had no in-app popup; neutral Dark palette and preference persistence were verified.
- Native iOS Safari/device behavior remains for user sign-off. Do not call an unexecuted gate passed or change other approved screens/motion.
