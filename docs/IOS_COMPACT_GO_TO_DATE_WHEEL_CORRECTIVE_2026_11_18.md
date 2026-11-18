# Compact Go to Date month/year wheel — 18 November 2026

**Pinned base:** `a30de2f2f564b7cb3d50d961f5d684f910e19b4b`  
**Scope:** single native iOS shared month/year owner; source candidate only.

## Verified cause from commit history and provided real-iPhone screenshots

The prior compact two-wheel SwiftUI implementation at `d5514d2` used two 146pt components within one fixed 292pt calendar content area. It had **two** separate native selection backgrounds. Commit `0672b6f` replaced those wheels with a two-component `UIPickerView`: 146pt per column, 44pt rows, full-width continuous selection band and full picker reload when the selected year changed. The user rejected the new screenshot specifically for losing the compact Foodnoms-like appearance. A native single-pill assertion alone was incorrect evidence of design success.

## Surgical corrective candidate

- **One owner:** `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift`.
- **One system band:** retain two-component native picker and default UIKit selection indicator; no private UIKit subviews or React Native imitation.
- **Internal compactness only:** 135pt × 2 columns, 36pt row height and centered 270×224pt wheel viewport inside the original **292pt** calendar content slot.
- **Scroll continuity:** reload only the month component when year changes; do not rebuild the entire picker on every year update. Keep correct four-digit year and initial month/year bounds.
- **Preservation:** `src/ui/DateCalendar.ios.tsx` 350pt calendar, `GoToDateSheet.tsx` modal container, header, day grid, X, Today, selected-date callback, native accent from `tokens.ts`, and other vertical spacing are untouched. Copy/Move and other existing calendar consumers remain on the same shared owner. Logs weekly navigation and DOB wheel are distinct.

## Evidence and acceptance

| Gate | Status |
| --- | --- |
| Baseline SHA; old/current wheel source and two provided reference screenshots | VERIFIED SOURCE/REFERENCE AUDIT |
| Compact internal viewport, single shared owner, one selection band, source test expectations updated | SOURCE CHECKS ONLY |
| Executed npm install, TypeScript, eslint, full app tests, CocoaPods, Xcode build/install | NOT TESTED |
| iPhone rendering, compact highlight dimensions, scroll momentum, modal-height stability in light/dark | NOT TESTED |
| Foodnoms visual comparison, accessibility/Larger Text/Reduce Motion, user approval | NOT VERIFIED |

**Required hardware gate:** rebuild on a genuine iPhone, capture side-by-side screenshots of compact wheel in light and dark, demonstrate scrolling both columns and switching back to day calendar, check November 2026 year formatting, boundary months, Today and X-only dismissal, and confirm unchanged outer sheet bounds. If proportions remain visually wrong, adjust **this existing shared wheel owner only**; do not rewrite modal/screen geometry or rubber-stamp the fix on regex evidence.

**Deferred scope:** The handoff's two-page Log Food, Favorites/Recents/Search data, grouped result caps, Weight badge and compact row, draft-aware discard, dock keyboard/safe-area and native transitions remain separate work, not implicitly completed by this candidate. Avoid implementing them before confirming the blocking wheel visually. Do not resume Vercel web builds.
