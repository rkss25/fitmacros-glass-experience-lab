# fitmacros Lab — corrective implementation health review
Date: 2026-10-21. Scope: Food Logs, Insights, logging, shared UI and related demo data.

## Architecture and duplication audit
We consolidated the affected interactions into one owner per responsibility rather than creating parallel screens:
- `src/ui/weekCalendar.ts`: canonical date/week math, consumed by `DayCarousel`, `metricMath`, and the weekly breakdown.
- `src/ui/DayCarousel.tsx`: week pager only, no continuous 49-day virtual track.
- `src/ui/MealSection.tsx`: meal card compact/expanded state and nutrient footer. The diary no longer embeds a second meal renderer.
- `src/ui/platformLayout.ts`: one web-only desktop breakpoint predicate. Desktop sidebar lives in `Shell`; native tablet uses the standard app shell.
- `src/ui/CameraCapture.tsx`: real preview, capture, gallery and barcode scan. Logging owns only library lookup and save.
- `src/ui/VoiceRecorderModal.tsx`: recording interface separate from the Quick Log layout. Logging retains food interpretation and review.
- `src/ui/NutritionFacts.tsx`: shared sheet presentation reused by nutritional details and widget editing.
- `src/ui/TrendChart.tsx`: trend axes, bar presentation and target line shared at metric-detail level. Weekly meal-source stacked composition stays in GoalWeekSheet because its data and presentation are inherently different.
- `src/data/demoHistory.ts`: deterministic synthetic history fixture. Persist only user modifications and tombstones, not bulk fixture records.

## Source-check evidence (isolated candidate snapshot, not live main)
- `npm install`: PASS.
- `npm run typecheck`: PASS.
- `npm run lint` with max warnings 0: PASS.
- `npm run test:app`: PASS.
- `npm run build:web`: PASS.
- `npm run expo:deps:check`: PASS.
- `npm run agents:verify`: PASS, 8 agents/17 skills.
- `npm test`: PASS 5/5 after preparing Git metadata in sandbox.
- `npm run data:verify`: PASS, 12,682 USDA records and 37 tracked keys.
- `npm run audit`: PASS in isolated Git-initialized workspace with an origin remote. The sandbox's test Git SHA is not the actual GitHub main SHA.

## Honest remaining gates
- Playwright browser suite: BLOCKED by OS dependencies in Vercel sandbox (Chromium requires missing packages; apt-get unavailable). Not a browser pass or a demonstrated UI failure.
- Real device acceptance: not executed. Native iOS GlassView, camera permissions, live barcode stream, modal stacking, keyboard, Android build and installed-PWA install/offline behavior need hands-on platform checks.
- Mobile-web speech can use browser recognition where available. Native transcription is NOT connected; UI shows its limitation. Photo capture is real; AI image nutrition inference is NOT connected. Online barcode lookup and provider calls are NOT added.
- Current weight history remains absent rather than fabricated. The 365-day food-history fixture must not be described as real user nutrition data.
- No independent visual approval yet: USER REVIEW PENDING.
- No broad repository-wide redesign or architectural migration was performed; audit conclusions concern the touched Food Logs/Insights subsystems, not claims that every file in the project is duplication-free.

## Release method
Use Workflow A only: one checked fast-forward of GitHub main from a complete candidate tree; no force, no branch recreation, no changes in fitmacros-prod. Confirm deployed Vercel Git SHA equals published main before giving a READY status. READY remains distinct from UI/UX acceptance.
