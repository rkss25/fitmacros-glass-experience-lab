# fitmacros Lab — Repeated Week/Blur Regression Root-Cause Corrective
Date: 2026-10-21
Repository: rkss25/fitmacros-glass-experience-lab
Scope: Food Logs only — weak header fade and swipe/highlight totals mismatch.

## What screenshots show and why prior fixes failed
- The selected Wednesday pill was visible underneath the Food Logs sticky title, yet the blur was too weak to obscure it. The shared `EdgeBlur` was set to merely 12% backing opacity with a 17px CSS blur. This produces a translucent calendar ghost rather than a believable gradual fade.
- The 3-page `ScrollView` painted green highlighted weekday pills on all three pages. A swipe could show the neighboring page's pill even if the selected date was never changed. The selected date changed only when `onScrollEndDrag` or `onMomentumScrollEnd` fired with sufficiently large offset. Mobile Safari does not reliably satisfy that path for every swipe; recentering and scroll listeners competed.
- Prior Playwright test asserted highlighted date changes but did not assert the loaded nutrients differ from the previously selected date. It therefore did not prove the user-facing bug was fixed.

## Corrective contract
1. One controlled horizontal gesture using `PanResponder`, not three-page nested ScrollView momentum. On release, make one next/previous week decision via pure `weekSwipe.swipeWeekDecision`, animate a triptych to the destination, commit its authoritative ISO date through `onSelect` and reset the offset for the new center page before painting. No settled adjacent page without selection.
2. Date is the sole data source for visual highlights, selected accessibility label, date navigation and Food Logs/Goals totals. The same weekday is kept across week changes; tap to select a different weekday still supported. Vertical swipes must remain vertical scroll gestures.
3. Stronger CSS web backing `rgba(238,240,241,.82)` combined with `blur(32px)` and a multi-stop alpha mask tapered to transparent at the same header boundary. The header remains floating without an opaque rectangular card.
4. Keep the compact selected-date presentation delayed until the weekly calendar is under the strongly blurred region, rather than being visible while much of the calendar is still discernible.
5. Browser test explicitly starts at 2026-10-21, swipes to 2026-10-14, verifies selected-date accessibility, selected typography and changed calorie totals. Domain swipe tests cover boundaries, cancelled gestures and year rollover.
6. Update obsolete test that expected weeklyOpacity=0; the calendar must never be forcibly hidden.

## Validation
- Run app/weekly controller tests, strict lint/typecheck, build, and rendered browser swipe tests on the GitHub/Vercel CI run.
- Distinguish successful compilation from a real mobile-web swipe, and report unresolved browser failures faithfully. Formal native-device validation and final iPhone visual signoff remain pending.
- Apply direct to Lab `main` only; do not change fitmacros-prod or any backend/domain mechanics.
