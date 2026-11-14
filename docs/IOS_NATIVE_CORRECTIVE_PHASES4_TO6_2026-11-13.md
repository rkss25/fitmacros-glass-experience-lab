> **14 NOV 2026 NAVIGATION/LOGS DATE OVERRIDE:** This dated plan describes historical source checkpoints, not the newly agreed architecture. Four ordinary tabs + one trailing system-prominent Plus (iOS 27), matching separate neutral fallback Plus; selected Logs date text blue. Refer to [current correction](NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md). Native/device acceptance still open.

# Native iOS corrective — combined Phases 4–6 source delivery

**Date:** 13 November 2026 · **Repo:** `rkss25/fitmacros-glass-experience-lab` (isolated Lab only) · **Pinned baseline:** `cb59688df4cc0c4111cf6cf7228f9473b2a1d1f2`. The final GitHub SHA is established only after the guarded Workflow A publication.

This is the combined user-authorized **Phase 4: Calendar & Date Selection**, **Phase 5: Lists, Controls & Feedback**, and **Phase 6: Comprehensive Consistency Cleanup** from the **NEW six-phase corrective roadmap**, NOT earlier 11–13 November phases of the same names.

**Status: SOURCE implementation/cleanup and source-level verification.** Xcode, Swift compilation, iPhone simulator/physical iPhone UI, accessible native touches, Android/PWA runtime and user visual acceptance are separate pending gates.

## Phase 4 — Unified date controls and selection

- `monthCalendarMath.ts` owns the common 1900-01-01–2100-12-31 envelope, month clamp, strict ISO calendar-day validation, 42-day Monday-first month cells, and wheel array-index arithmetic. DOB retains its separate 19–100-year domain range; `DateOfBirthField` now rejects impossible dates (e.g. February 31).
- `DateCalendarFallback` reuses the same bounds and highlights month chevrons in the same blue semantic accent as SwiftUI. Today is accent **text with no colored circle** unless also selected. Selected days use accent circle with white numeral. Adjacent-month dates remain muted and selectable if permitted.
- `MonthYearWheelPicker` corrects the off-by-one issue: its last array item was unreachable because an index clamp was passed the last index where it required array length. Selected values now reset visual wheel highlight on external changes. No numeric text-entry mechanism.
- Native `FitmacrosCalendarModule.swift` now computes 42 **actual ISO dates**, including adjacent-month cells, rather than blank padding; its Today/Selected state stays explicit and the blue chevrons/native month/year .wheel Pickers are preserved. The native range rejects dates outside 1900–2100, passing existing min/max guard semantics through the shared `DateCalendar.ios.tsx` bridge.
- Go to Date, Copy Day, Copy/Move and date pickers retain their original draft/commit, single/multi, callback, and user-data semantics. No competing date-selection component is created. **Native SwiftUI compile and real selected/today screenshots have not run.**

## Phase 5 — Lists, typography and interaction-feedback owners

- `NativeGroupedList.ios.tsx` keeps a true native inset-grouped SwiftUI `List`, semantic Lucide icon registry in row content and native row pressed state. Trailing chevrons now use dynamic `colors.ink` rather than the low-contrast quiet gray; buttons expose an explicit accessible row label.
- `SharedList.tsx` keeps the equivalent fallback group/row/data structure, with stronger ink chevrons across both themes. Empty-state heading weight is semibold rather than arbitrarily extra bold.
- `LogTaskSummary` Show/Hide Foods, `app/food-log.tsx` All 37 Nutrients, and the food-search filter tabs now use the existing `MatteAction kind="text"` role where appropriate. Thus text action feedback affects the foreground, not a filled rectangular/card-style backdrop. Filter selection remains identifiable through accent color and underline, without unnecessary bold toggling.
- Existing grouped page dividers remain purposeful; contextual menus still use uninterrupted option rows. The native system owns its own feedback. Widget Manager continues consuming the one inset highlight owner. No new independent per-screen button variants, artificial native Liquid Glass or exploratory visual lock tests.

## Phase 6 — Cross-screen shared-owner audit and governance

- A new [36-finding status register](IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md) maps every current independent issue to the live canonical owner and separates SOURCE CORRECTED from SOURCE REVIEWED and physical/user acceptance. It preserves the revised screenshot evidence and flags unresolved native-only findings rather than hiding them under blanket PASS.
- Verified relevant consumers of `DateCalendar` (Go to Date, Copy Day, Copy/Move, generic date) share the same calendar/date-selection API; `MealChoiceField` retains one Copy/Move source/destination and the native/fallback adapter; `FixedModal` remains the sole notification/task shell; `ConfirmationActions` owns destructive confirmations; `NativeAdaptiveHeader` and `PageHeader` share header glyph/layout roles; `NativeGroupedList` and `SharedList` consume shared Settings/Library row data.
- Reconcile current authority notes across entrypoint documentation and repository skills. Old four-tabs-plus-detached native Log assertions are explicitly **HISTORICAL / SUPERSEDED** and must never be interpreted as current authority. No production source, user data or dependencies changed; no apparently incomplete feature was deleted.
- Add stable *behavioral* date-boundary and wheel index tests; no regex tests locking unapproved visual colors, pixel sizes or animation timings. Historical tests are not declared passed unless executed.

## Preservation and negative checks

The protected surfaces remain untouched: nutrition and nutrient null/zero semantics, source-log identity and diary persistence, personal Library entries, simulator/Insights math, export, onboarding, auth placeholders, camera/voice permissions, native five-position tab composition, SwiftUI Menu control ownership, actual modal/confirmation model, and existing task submissions. Specifically, do not resurrect `NativeDetachedLogAction` in the active Shell, create a second modal/menu implementation, remove the camera/speech paths, or create superficial iOS glass in fallback.

## Required final integrated acceptance

**Device build:** Fresh Xcode native build of current iOS modules and native Expo client; verify native SwiftUI calendar compiles, menu SF Symbol visibility, navigation hitboxes and real GlassView material. **Not run**.

**Functional:** Run applicable local app/domain tests, test the complete Copy/Move/Copy Day scenarios and duplicate submission, notification overflow, month/year 1900/2100, DOB/leap bounds, theme and accessibility. Source-only test updates are not executed tests. **Not run here except any separately reported build gate**.

**Visual:** Compare fresh screenshots from Logs, Insights, Library, Outlook, Settings, Copy Breakfast, Go to Date, Copy Day, Notifications (empty/long), Edit screens and native context menus. Confirm today's accent text unfilled, selected blue/white, aligned field values/chevrons, all 44pt button roles, native grouped row legibility and no bottom bar overlap. **Not run**.

**Cross-platform:** Native iPhone, Android, mobile/desktop browser and installed PWA must share structure, information, callbacks, quality of ordinary interactions. OS-native Liquid Glass animation stays iOS-only. **Not run**.

**User signoff:** None implied. Any failing native screenshot or tap test is an open corrective item, even if TypeScript, ESLint and web export pass. Do not ship this Lab code to production as an accepted native UI without the final campaign.

## Continuation

After this combined code delivery, **the source-phase roadmap is exhausted (6/6)**. The next activity is **Integrated Device & Visual Acceptance**, not a new design phase. Use the 36-row status register and current GitHub `main` commit as the starting authority. No previous/source-only "approved" paragraph may override actual fresh iPhone evidence.
