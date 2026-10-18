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
- Hardening commits after this preview change source; a new preview is needed to sync latest source.
- Browser end-to-end, screenshots, installability, performance, actual iOS and Android device execution and independent visual quality approval are still PENDING.
- No automation should relabel a GitHub pass as real phone evidence.

## Follow-up
Complete shared controls and component states, flesh out typed schedule/adjustment/weight ledger, test storage restoration and modal focus with browser automation, improve licensed food visuals, validate user-approved style on actual phones, then advance the phased PRD without bypassing feature parity.
