# Complete implementation master plan — clean reset
Status: all phases requested by user; all **pending** after clean-slate deletion. No old Phase 1 source is accepted. Implementation order is dependency-aware; work may be parallelized where ownership permits, but no phase can claim success without its acceptance evidence.

## Governing scope and gates
All phases are explicitly requested. Execute dependency-aware and continue until full completion or a genuine access/approval blocker. Do not mistake a visual design checkpoint for an instruction to stop after Phase 1. Every phase consumes [102 traceable requirements](08_FEATURE_PARITY_MATRIX.md), [production behavioral trace](09_SOURCE_AUDIT_AND_NONREUSE.md) and [platform acceptance criteria](10_PLATFORM_ACCEPTANCE.md). Use one source owner and at least one executable acceptance scenario for each feature; separate source/browser/visual/PWA/native/provider evidence. The old branch `main` is NOT the new implementation foundation.

## Phase 0 — Contract and architecture
Finalize current docs, inventory protected production capabilities (read-only), map all 102 capability rows to routes and owners, preserve historic adjustment semantics, identify known unknowns, settle mock provider boundaries, create acceptance checklist. Gate: conflicting historical docs absent, decisions consistent, user-approved visual direction captured.

## Phase 1 — Design the whole product
Produce coherent high-fidelity visual system, light/dark palettes, responsive phone/tablet/desktop navigation, populated Today, Add Food/Review, Nutrition Facts, Insights, Library, secondary tool patterns, public/auth/onboarding. Define transitions, sheets, error/empty states and icons. Gate: capture a coherent design review checkpoint, not isolated cards; implement all authorized phases and obtain user visual acceptance before treating the resulting app as finished. No app build can substitute for a real design review.

## Phase 2 — Shared engineering foundation
Fresh monorepo/workspaces or verified equivalent; typed nutrient/serving/unit/provenance schema, food/recipe/log/schedule domain, deterministic persistent mock ledger, derived selectors, targets, design tokens, navigation, accessible controls and theme engine. Tests: unknown vs zero, scaling, history snapshots, totals, theme and route ownership.

## Phase 3 — Public site, authentication and onboarding
Build full public marketing/support/legal/pricing surfaces and meaningful simulated auth/onboarding/profile targets. PWA foundation. Gate: coherent public→demo sign-in→onboarding→Today flow, honest mocks, browser tests.

## Phase 4 — Food Log and Library
Implement date strip, diary categories, calories/macros, food details, history editing, save/reuse Foods/Recipes/Meals, favorites/search, explicit definition vs log, Manage Meals. Gate: every log mutation reconciles totals across Today and Insights; responsive visual QA.

## Phase 5 — Unified capture and Nutrition Facts
Implement Search or Ask, voice, barcode/meal camera modes, manual Quick Entry, nutrition-label scan, shared editable review, multi-food/recipe decisions, one comprehensive nullable Nutrition Facts form, portion/unit recomputation, source coverage and save/log. Gate: each capture route traverses complete working mock flow; user correction preserved; missing micronutrients never become zero, missing-conversion cases do not fabricate nutrient amounts.

## Phase 6 — Configurable Insights and weight
Implement metric catalog, add/remove/reorder widgets, seven-day views, drill-down week/month/year, weight check-in, tracking-only micronutrients and honest incomplete coverage. Gate: backdated log updates correct historic charts; targets only where explicitly established; weight is entered through the Insights widget/detail, not Today.

## Phase 7 — Advanced FitMacros functionality
Implement Auto-Log recurrence and exceptions, Adjustment/historical correction, Brain guidance and Burn/Activity surfaces, Simulator local-only scenarios, reports and real PDF generation, profile/targets/settings and remaining production feature parity in lab. Gate: tests for schedules, backfill, reset, PDF numeric agreement, no writes to saved targets from simulator.

## Phase 8 — Monetization and secondary experience
Implement mock entitlement/usage surfaces after commercial policy approval, subscription explanations, help/support, notifications, account/legal/privacy and remaining secondary screens. Gate: no invented prices or real charges, no dead-end buttons, inventory reconciled.

## Phase 9 — Platform completion
Finish responsive web, installable PWA and real native iOS/Android presentation using shared domain. Gate: actual browser, PWA install/offline, native build and device navigation evidence, each recorded separately; unavailable devices remain pending. A code-only repo cannot be called complete across platforms.

## Phase 10 — Independent QA, optimization and release decision
Full end-to-end acceptance, visual review of populated/empty states in light/dark, performance, accessibility, security isolation, cross-platform parity, tests, screenshots, Vercel source/deploy alignment, documentation/handoff. Gate: user accepts design and functionality; all unresolved tests openly listed; protected production unchanged. Only after a working, tested replacement exists may the old default-branch app be retired and deployed, with a source-to-deployment commit match. Never publish the intentionally docs-only branch as the new live app.

## Mandatory cross-phase scenarios
1. Create food without logging; then log 1.5 servings on one date and 2 on another; totals and snapshots correct.
2. Edit library definition; historic logs remain unchanged unless explicitly corrected.
3. Photo, barcode, voice, text, label scan and manual input all reach same editable Nutrition Facts/review.
4. Scan a label with only sodium and vitamin C; all other missing micronutrients remain unknown, never zero.
5. Change quantity/unit and recalculate every populated nutrient without repeated rounding drift.
6. Backdate a log and see matching Today, Insights and Adjustment.
7. Configure widgets, log weight via widget, view week/month/year without invented micronutrient limits.
8. Auto-Log repeated occurrences without duplicate logs.
9. Simulator edit/reset/export without mutating user profile.
10. Validate real responsive layouts, modal flows, theme, keyboard, motion, PWA/native evidence and mock-provider honesty.
