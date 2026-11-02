# Glass Lab — Current State (1 November 2026)

**Historical source baseline for the 1 November recovery:** `f9a6d7fdc18adfab47a762eedf52e90a8b6472f6`. **Verified Batch 1 starting GitHub HEAD (2 November):** `13f67addb488a32822165c41e1d32a65f1b8c07d`. The latest published SHA is GitHub `main`; record that exact SHA and every separate validation gate in the delivery report.

- App: Expo SDK58 / RN0.88 cross-platform demo Lab, no live fitmacros-prod writes.
- Navigation: native iOS system `NativeTabs` with Logs, Insights, +, Outlook, Library; retain original header capsule/selector.
- Canonical task owner: `FloatingModal` bottom-task / `DateCalendar` / `MealChoiceField` / `LogTaskTotal`. Current changes replace custom iOS grid with system graphical DatePicker/MultiDatePicker, keep sheet height fixed through expansion, add auto-scroll, neutral Total field and compact food details. Copy Day source filtering and other domain semantics protected.
- Repository governance: one active engineering contract, one active shared UI contract, current quality gates and 20 canonical skills. Previous contradictory 25–31 October history archived, not active instructions.
- Status: source candidate must be audited against exact final GitHub SHA. Vercel builds establish web build only. Native Swift compilation, actual iPhone picker/scroll/menu appearance, Android, PWA and user acceptance are **NOT TESTED** unless separately evidenced.
- Historical pre-recovery state: [archive](archive/CURRENT_STATE_PRE_RECOVERY_2026-11-01.md).

**Current screenshot corrective:** Expo UI graphical native DatePicker is used even when the custom calendar module isn't linked; linked builds use MultiDatePicker for multiple dates, unlinked multi-date flows use selected-date chips. Copy Day no longer offers an All Meals command, and the native menu trigger has stable text bounds. Build/test/device QA must still be separately recorded.

## 2 November — Native interaction Batch 1 corrective source

- Native `NativeValueMenu` now forwards SwiftUI Toggle's actual desired Bool, rather than discarding it and blindly toggling the React selection. `MealChoiceField`, Copy Day, Copy/Move share an idempotent selection helper, retaining original meal and submission semantics; native appearance unchanged.
- The mounted Go to Date task now takes the current Logs selected day when reopened; its in-progress draft remains independent until Confirm/Cancel.
- An isolated pure selection red/green test exercise passed 4/4 in the existing execution container. **Full app tests, typecheck, ESLint, web export, native Swift compilation, physical iPhone gesture/tap QA, Android, PWA, accessibility and user visual acceptance are NOT TESTED** for this delivery.
- Remaining native tap hypotheses: SwiftUI Host hit-testing, native menu gestures, modal-dismiss transitions and `NativeTabs hidden` remount behavior. No app-wide single-tap fix is claimed from this source change alone.

## 2 November — Batch 1 native header action registration hardening

- Confirmed source-level lifecycle churn: the scrolling Logs/Library/Insights `ScreenHeader` re-created inline menu handlers and arrays during render; its effect unregisters and re-registers the persistent header on every changed function/array identity, producing redundant native header host notifications while the user may be interacting.
- The existing `ScreenHeader` now publishes a new registration only when the actual menu descriptor or share payload changes. Stable menu delegates always read the latest screen callback, so Copy Day, Go to Date, Clear Day, Library Create and compact actions cannot become stale. No header glass shape, press motion, modal structure or navigation changes.
- Local isolated tests for registration identity were exercised red (3 expected failures) then green (4/4 passing). New repository app source-contract test is present; full repo `npm run test:app`, typecheck, lint, browser, native compile and device/visual checks remain **NOT TESTED** pending the agreed consolidated campaign.
- Expo's SDK 58 docs support dynamically hiding the **whole** `NativeTabs` bar. Their navigator-remount warning concerns dynamically hiding/removing individual **tab triggers**, which this source does not do; do not modify native tab visibility speculatively. Native hit-testing and any surviving missed taps remain device-verification questions, not resolved claims.

## 2 November — Batch 2 fallback header and popup source correction

- Baseline: `120a5fa7b972bb5a579111cec6cb471d0de39094`. Shared `Shell.tsx` was examined against the current UI contract, `MatteAction`, `GlassSurface`, and canonical floating radius tokens.
- Confirmed source issues: fallback press growth transformed the entire header capsule via independent X/Y scaling (unlike icon-only `FlatIconAction`), fallback menu labels were centered relative to variable-length icon/label groups, popup corners bypassed canonical floating tokens, bare `Pressable` rows bypassed the shared matte feedback dwell, and menu state could reopen upon returning to a previous route.
- Source correction: preserve the existing fixed-right fallback menu placement and pill-width spring, grow only the active glyph, use canonical popup radii/insets, fixed 20pt icon columns and left-aligned labels, shared `MatteAction` row feedback, and route-transition menu closure. iOS `NativeAdaptiveHeader`, native `NativeTabs`, native menus, typography outside the fallback popup, copy/move data logic and app navigation destinations are unchanged.
- Focused six-before / ten-after source assertions were checked, and five source-contract regression tests were added. **Full npm test:app, agents:verify, parity:verify, typecheck, lint, build:web, browser/PWA, Android/native-device, a11y/console and user visual acceptance are NOT TESTED** in this Workflow A source-only execution; run as one consolidated campaign after all batches, per user direction.
