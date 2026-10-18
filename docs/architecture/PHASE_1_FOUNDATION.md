# Phase 1 — Shared Experience Foundation
Date: 2026-10-18. Repository: rkss25/fitmacros-glass-experience-lab. Production fitmacros unchanged.

## Objective
A reusable, optimized Minimal / Fluid / Premium implementation foundation, not a restyling of an existing dashboard.

## Owners, not duplicate screens
- packages/domain/src/nutrition.mjs: one-serving food definitions, log snapshots and per-date nutrition.
- packages/design/src/tokens.mjs: one semantic source for web and React Native light/dark colors, spacing and motion.
- packages/mock-data/src/ledger.mjs: deterministic demo personas, selected-day selectors, versioned persistence validation and pure immutable commands.
- apps/web/components/DemoProvider.tsx: web persistence and theme resolution, no production services.
- apps/web/components/Primitives.tsx: reusable buttons, surfaces, tags, metric tiles, decorative food artwork and accessible modal.
- apps/web/components/Navigation.tsx: shared route registry, desktop sidebar and mobile bottom navigation.
- apps/web/views/: screen compositions for Today, Food, Insights, More and transparent upcoming destinations.
- apps/web/app/page.tsx and shell.css: full responsive app shell.

## Source-implemented interactions
- Desktop sidebar and five-item mobile navigation (Today, Food, Add, Insights, More).
- Light / Dark / System theme selection; theme persists in versioned local demo state.
- Active / New / Busy demo personas with reset.
- Relative-day sample data, Today date navigation and date-specific diary records.
- Food browse/search, recent filter, quick logging with category and quantity, and log removal.
- Insights seven-day figures/visualization derived from exactly the same ledger as Today.
- Four prominent AI entry points inside Add are explicitly labeled upcoming Phase 6 rather than fake recognition.
- Simulator, Adjustment, Auto-Log, Manage Meals and Settings have navigable, explicitly unimplemented destinations.
- Dialog Escape, Tab cycle, return focus, overlay dismissal and reduced-motion CSS.

## Not yet delivered
Full public marketing site, authentication, onboarding, actual AI review and providers, advanced food creation, weight editing, scheduling, daily adjustment, real Simulator/PDF, full settings/billing/support, installed PWA and native iOS/Android equivalent screens. Native remains the earlier technical shell. No production network calls permitted.

## Evidence and gating
- Phase 1 visual-shell Git SHA 4bf07bac446faf39a2d9668a21e0c6c5d53e71a8 had passing Next.js build, domain/mock/theme Node tests, and Expo TypeScript CI.
- Vercel Git-source preview from that exact SHA: https://fitmacros-glass-experience-lvr2exipu.vercel.app (reported READY).
- Hardening commits after this preview change source; the refreshed Vercel preview below corresponds to the latest functional source.
- Browser end-to-end, screenshots, installability, performance, actual iOS and Android device execution and independent visual quality approval are still PENDING.
- No automation should relabel a GitHub pass as real phone evidence.

## Follow-up
Complete shared controls and component states, flesh out typed schedule/adjustment/weight ledger, test storage restoration and modal focus with browser automation, improve licensed food visuals, validate user-approved style on actual phones, then advance the phased PRD without bypassing feature parity.

## Latest validated publication checkpoint
- Source commit b12fdf506cf2caa7e5741b1dcbffea688d166547. Shared search, segmented control and ProgressRing now consume central presentation primitives; modal focus is stable during input updates; maximum consumed servings capped at 100 to guard overflow.
- Vercel deployment dpl_G2LQupeD87gzVyWdorKhtZiB2U8q: https://fitmacros-glass-experience-q02jw2mb2.vercel.app — reported READY from that exact source SHA.
- GitHub Actions source gate: https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39115946086 . Check its final conclusion; avoid implying it passed before recorded success.
- External browser page opening through tool unavailable. No actual screenshot QA or installed mobile app evidence can be claimed. The old main public Glass Lab domain remains unaltered.

## Phase 1 refreshed passing checkpoint
- Last validated feature-source SHA: cf5869f06ddd3a96b4fcb2e50e2233695c8128e3. The updated bound keeps both positive and maximum-servings regression tests passing.
- GitHub Actions workflow 39116087535 completed successfully: shared unit tests, source checks, Next.js export, Expo shell TypeScript.
- Vercel Git-sourced preview dpl_AMZtEmEtuPSScHHpnh4d1oTowzWf reported READY, same feature-source SHA, URL https://fitmacros-glass-experience-q02jw2mb2.vercel.app.
- Full browser E2E and screenshot QA, actual Safari/Chrome installed PWA, native device builds remain open. The existing main Glass Lab public alias has not been overwritten.


## 2026-10-18 — Real iPhone review corrective increment
Screenshot feedback from actual iPhone Safari revealed six functional/UX gaps, distinct from earlier CI evidence:
1. Food search was too small: enlarge to at least 60px on touch screens, 16px input font to avoid mobile zoom.
2. Clear search control belongs inside input and appears only with content; remove the redundant empty-result Clear Search CTA.
3. Floating mobile bottom navigation obscured Quick Log sheet actions: shared Modal now marks document modal state and suppresses nav while open. Correct stacking order globally.
4. Quantity should prefer touch: shared ServingStepper increments/decrements 0.25 with bounded positive quantity. Meal category becomes tap-based chips too.
5. Food cards and Quick Log nutrition need calories + protein/carbs/fat with semantic colors. Log summary scales from canonical one-serving definition.
6. Recent items must be a horizontally scrollable snap carousel, not another filter tab. Only real recent logged food IDs appear; empty accounts do not fabricate history.

Evidence class: user screenshots show original defect; implementation source and automated build/testing separate; post-fix iPhone interaction and screenshots still require user verification. Keep Phase 1 source and CI commits separate from production.

## Phase 1 comprehensive experience correction — 2026-10-18

The initial visual shell was rejected after user desktop/iPhone evaluation. See `docs/quality/PHASE_1_EXPERIENCE_CORRECTION.md` for the new semantic palette, responsive composition, shared nutrition component ownership, browser screenshots and explicit still-open physical device gates. The correction is **not Phase 2 acceptance** and does not retroactively certify prior visuals.
