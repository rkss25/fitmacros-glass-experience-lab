# Cross-platform interface parity register — 30 October 2026

**Approved comparison:** native iOS screenshots versus mobile web screenshots, with the explicit product rule that non-Liquid-Glass interface semantics should remain coherent across iOS, Android, desktop/mobile web and installed PWA. Responsive layouts may adapt, but visual purpose and selected-state meaning must not change by accident.

**Baseline:** `764c42b2f2ca6cd2f091cf24718caf3ce0e7fc51`.
**Delivery:** Workflow A / guarded direct-`main` one-commit-per-approved-batch. Native Liquid Glass optical material, gesture and animation changes are **not** authorized in this parity batch.

| ID | Discrepancy | Verified source / evidence | Status after Batch 1 |
| --- | --- | --- | --- |
| P1 | Selected Weekly text uses green in native period tabs, neutral ink on web | `NativeScrubTabs.ios.tsx` vs `app/metric.tsx` | **Source corrected:** neutral text for period mode; bottom main navigation retains its existing active accent |
| P2 | Widget Manager interior dividers curve in web instead of remaining straight | `WidgetManager.ReorderRow` had an individual 12pt rounded+clipped rectangle around each row despite one parent card | **Source corrected:** rectangular rows with straight existing 1pt separators; shared enclosing card retains its rounded boundary |
| P3 | Selected date presents as “Fri, 30 Oct 2026” on native versus “Fri, Oct 30, 2026” in browser | `app/metric.tsx` uses `toLocaleDateString(undefined,...)`, which follows environment locale | **Pending:** agree a locale strategy; do not hardcode locale merely to match two screenshots |
| P4 | Period tab overall height is 44pt on native and 49pt on web | `app/metric.tsx` platform branches | **Source corrected:** 44pt track for web and iOS, 40pt inset neutral selection and 44pt web touch hitboxes; non-iOS spring/glide preserved |
| P5 | Insights widgets use native 190/194pt versus browser 174/180pt | `MetricTile.tsx` | **Batch 2 source corrected:** shared compact heights 174pt (regular) / 180pt (combined), 103pt combined chart; visual/device acceptance pending |
| P6 | Widget labels/value descriptions use platform-specific font sizes | `MetricTile.tsx` | **Batch 2 source corrected:** compact semantic `widgetText` roles; values remain 23pt/28pt and global typography untouched; visual/device acceptance pending |
| P7 | Chart axis/labels use platform-specific text sizes | `TrendChart.tsx` | **Batch 2 source corrected:** shared `chartText` axis roles; visible-axis tick density and selected-point accents unchanged; visual/device acceptance pending |
| P8 | Simulator action says Share Outlook on native, Export PDF on web | `app/simulator.tsx` | **Pending behavior/capability review:** sharing/printing are intentionally platform-specific until user approves a behavior change |
| D1 | Native and browser Streak numbers differ (40 vs 41) in screenshots | Demo data persists locally via `AsyncStorage` in `src/data/demo.tsx` | **Verification pending:** compare equivalent records and date before identifying a calculation issue |

## Batch 1 authorized and implemented in candidate source

P1, P2 and P4 only: same content appearance and control density between iOS and web, without touching native Liquid Glass, other navigation, selection semantics, widget ordering or domain data. Existing neutral selection fill is reused. `tests/app/crossPlatformParityBatch1Contract.test.ts` asserts the shared semantic behavior and previous source errors.

**Do not treat source correction as visual acceptance.** Confirm web mobile/desktop/PWA and iOS with actual rendering, dark mode, 44pt hit targets, row reorder and VoiceOver. Tests not executed and native/browser QA not performed must be reported as **NOT TESTED**. Later parity work requires a separate approved batch and its own bounded source review.

## Batch 2 — approved compact widget/chart parity (source implemented)

**Authorized next batch:** P5, P6 and P7 following the first accepted parity batch. Base main: `354111309d924e1abbaa87babfa4c55f1f5a879c`. The canonical shared owners are `MetricTile.tsx`, `TrendChart.tsx` and the established `tokens.ts`.

- **P5:** Remove native-only heights (190/194pt) and macro-chart override (112pt) and use the existing shared compact card heights of **174pt regular / 180pt combined**, with the existing 103pt macro chart, on every platform. Preserve the independent 112pt daily goal card.
- **P6:** Introduce *widget-specific*, not global, semantic type sizes: title 15pt, supporting 12pt, unit 12.5pt, micro legend 11.5pt. Keep prominent 23pt/28pt values, macro color semantics, card layout and accessible text labels. Remove platform-specific metric text size branches, not all platform adaptations.
- **P7:** Use compact chart Y 11pt, ordinary Y 12pt and X 12pt everywhere. Keep axis calculations, month/year tick sampling, all selection meanings, responsive `Insights` column widths and colors (including the intentionally green selected chart point) unchanged.
- **Protection:** Do not modify Liquid Glass, nav or modal styling, widget order or data aggregation, persistent records, date formatting, Simulator export, or Streak values. P3/P8/D1 remain pending.
- **Evidence:** Targeted source invariants and candidate review only; no unexecuted TypeScript, browser, native/device, VoiceOver, or visual check is a PASS. Recheck cramped screens, large text settings, dynamic type and clipping when real runtimes are available.

The earlier global typography migration remains explicitly rejected. Consistency means matching semantic roles and density, not increasing every text size.
