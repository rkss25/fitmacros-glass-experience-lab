# Circular navigation and nutrient badges — first design revision (20 October 2026)

This is the user-authorized first implementation of the newly discussed bright circular design system. **Visual acceptance pending**, even after tests and deployment.

## Implemented
- Floating capsule bottom navigation: Logs, Insights, unlabeled circular Plus, Library, Simulator; bold Lucide icons and compact labels; animated selection position; Plus opens existing functional food-search/serving flow with bottom navigation hidden.
- Consistent compact header arrangement: Food Logs with Share, Notifications, Settings; Insights with Edit; Library and Simulator with no actions; circular icon controls. Share uses native/web share when available, clipboard fallback, and explicit feedback when unavailable. Notifications disclose demo state.
- Brighter five-nutrient circular icon system shared on food rows, meal combined nutrients, local USDA search and Library. Bright filled backgrounds / white icons, subtle depth, consistent order and unknown values shown as dash.
- Simulator tab has a clearly identified no-projection Lab placeholder rather than fake numerical functionality.
- Explicitly keep existing chart, date selection, serving modal and search logic until the next approved diary iteration.

## Not yet implemented
The day-by-day gesture carousel, clickable daily/weekly average metric widgets, Nutrient Totals 37-nutrient modal / percentage modes, and distinct food-detail modal remain next visual/interaction tickets. The broader Foodnoms parity objective is **not** met by this limited first pass.

## Gates
Use workflow A detached Git candidate, real test/CI and exact Vercel SHA. User must visually review live revision. Browser QA does not establish native iOS/Android or installed PWA runtime evidence.
