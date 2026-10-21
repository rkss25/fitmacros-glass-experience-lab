# Persistent Chrome and Chart Axis — Corrective Implementation Plan
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans task-by-task, systematic-debugging and verification-before-completion.

**Goal:** Correct the five user-approved navigation motion, blur geometry and chart-axis defects without altering the main screens' approved design.
**Architecture:** Keep the top-action glass surface mounted once in the root NavMotionProvider. Screens register route-specific handlers but render only labels and stable spacing; the root surface animates its width and middle action. Share a compact edge-mask geometry, constrain weekly highlight springs, and fix chart baseline and label rows in TrendChart.
**Tech Stack:** Expo Router 57, React Native 0.86, Reanimated-free React Native Animated, TypeScript, Expo glass effect, Playwright.
**Spec:** User-approved 5-item next corrective delivery list, 2026-10-21.
**Constraints:** Lab repo only, guarded GitHub main, Vercel auto-deploy. No separate demo, no force push, no changes to fitmacros-prod. Cross-platform functionality remains.

## Review focus
- Route transitions: Food Logs→Insights preserves one glass pill and cross-fades middle icon; Insights→Library smoothly contracts; Library→Simulator stays unchanged.
- Header actions: Edit opens only Insights Widget Manager; Share, Notifications and Settings remain functional.
- Week navigation: highlighter spring does not spill across weekly pages, including Monday/Sunday boundaries and week swipes.
- Fade mask: top blur ends at bottom of shared pill, avoiding a hard band overlapping date navigation.
- Detailed bar chart: zero baseline visible, bar bottoms touch line and X-axis dates sit below it in Weekly/Monthly/Yearly.

## Task 1 — Persistent top actions
- [x] Add browser regression covering single DOM pill identity through all four major routes.
- [x] Diagnose independent header mount opacity/width animations as flicker source.
- [x] Move physical pill host to NavMotionProvider with persistent Animated.Value state.
- [x] Explicit route registrations preserve onEdit/share handlers and avoid stale screens.
- [ ] Verify rendered route transitions and all actions using Chromium mobile and desktop.
## Task 2 — Fade, weekly highlight, bottom highlight
- [x] Add browser assertions for fade-to-pill geometry and per-page overflow.
- [x] Bring top blur edge to exactly the bottom of the persistent pill; concentrate mask near bottom.
- [x] Clamp weekly spring translation and clip each page to stop the opposite-week spill.
- [x] Replace timing with spring for bottom indicator, avoid duplicate spring kicks, clamp at boundaries.
- [ ] Verify motion manually in browser at both first and last weekday.
## Task 3 — Chart axis geometry
- [x] Add browser regression for visible baseline, bar-bottom alignment and separated labels across periods.
- [x] Draw explicit zero baseline at end of bar layout and place labels in a reserved row 8px lower.
- [ ] Verify bars, labels and tick positions in desktop and mobile rendered QA.
## Task 4 — Release gate
- [ ] npm run typecheck, npm run lint, npm run test:app, npm run agents:verify, npm run build:web.
- [ ] Browser QA run & inspect failures rather than claiming green from a deployment alone.
- [ ] Guarded non-force update of Lab main, verify public Vercel SHA.
- [ ] Record native/device tests as pending without inventing their result.

## Evidence & provenance
Previous SHA: d5648530175a5b6fb74fa38dcb7f9af0778a89a1. Its GitHub Actions source gate passed but rendered-browser gate FAILED with 13 pre-existing failures (stale selector expectations, duplicate elements kept by Expo Stack and barcode flows); do not treat that prior CI as fully passed. The corrected browser regressions should be assessed separately from those existing failures.

**User visual approval remains pending until reviewed on the deployed Lab.**
