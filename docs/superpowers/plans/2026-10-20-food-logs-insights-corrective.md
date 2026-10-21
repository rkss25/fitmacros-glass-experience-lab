# Food Logs + Insights corrective implementation and repository-health contract
Date: 2026-10-20. Scope: fitmacros Glass Experience Lab only. Production repository read-only.

## Platform contract
- Mobile browser, installed PWA, Android and native iOS use the same information architecture and task flows.
- Compatible native iOS (iOS 26+) uses system Liquid Glass for supported controls; all other renderers use translucent, performant fallbacks.
- Desktop **browser only** at width >=1024 uses an independent sidebar-based coach-friendly layout; a native tablet remains in the mobile-task flow.
- Do not equate web-export success with native validation. Device camera, barcode scanning, keyboard interaction and scrolling require real device tests.

## Shared component ownership (no duplicate behavior)
- `weekCalendar.ts` is canonical for calendar arithmetic; `DayCarousel.tsx` owns only weekly presentation and gestures.
- `Shell.tsx` owns common top/bottom/desktop navigation. `platformLayout.ts` is the only desktop-platform decision.
- `MealSection.tsx` owns meal-card expansion, row separator, summary and Add placement. `today.tsx` owns diary selection and domain aggregation.
- `CameraCapture.tsx` is the actual camera preview/capture and barcode stream; `LoggingModal.tsx` owns library resolution, logging and confirmation.
- `VoiceRecorderModal.tsx` owns nested recording UI, not independent nutrition interpretation.
- `NutritionFacts.tsx` exports shared `OverlaySheet` presentation; widget editing and nutrition detail use it.
- `TrendChart.tsx` is the reusable cross-platform historical bar/goal presentation. GoalWeekSheet retains specialized stacked meal-source chart.
- `demoHistory.ts` is a deterministic sample fixture; `demo.tsx` merges its in-memory entries with persistently stored user edits and tombstones. Do not serialize fixture records to AsyncStorage.

## Twelve corrective gates
1. Scroll-linked Food Logs header uses content fade, not a new translucent header panel.
2. Seven-position weekly date pager retains weekday, updates diary automatically, no redundant dots.
3. Silver-neutral canvas; true black type and white cards remain.
4. Translucent top/bottom actions, properly centered nav highlight, spring Plus interaction, iOS native GlassView.
5. Food cards: compact rows and dividers, inside-card nutrient footer, coherent summary and bottom-right Add.
6. Consistent typography, spacing, touch targets >=44 for action families and optical icon alignment.
7. Search field stays keyboard-visible; intentional accessible green focus state.
8. Real camera capture and barcode preview; suggestion pills search, no Log Food/Something Else, Manual pill.
9. Voice is a separate nested overlay, reusing shared library-first confirmation.
10. Goal stacked weekly chart and historical trend chart use real nutrient sums, axes, selected values, goal markers, partial-data handling.
11. 365-day demo window with reproducible USDA-based entries, unknown nutrients never fabricated.
12. Backdrop fades independently of moving sheets across the shared modal system.

## Boundary and risk review
The camera supports device permissions and real preview but photo nutrition inference remains a separate unauthorized provider integration. The bundled catalog includes only limited verified UPCs; do not simulate online barcode results. Native voice transcription has no installed provider yet; the UI must disclose unsupported devices rather than pretend to record. The historical weight trend remains unavailable rather than invented. Interactive SVG/Skia-equivalent chart polish is only accepted after user review; this Lab currently uses React Native view chart primitives. The locked future Victory Native XL + Skia path requires a separately verified cross-platform dependency integration.

## Validation
TypeScript, lint, web-export, project tests, browser viewport checks, keyboard/camera permission flows and the exact Vercel commit/deployment must be recorded. Native iOS/Android/PWA runtime is NOT TESTED until device runs. User visual acceptance is separate from build readiness.
