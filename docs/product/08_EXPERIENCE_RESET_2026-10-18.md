# FitMacros Experience Reset — Product & UX Decision Record
Date: 2026-10-18
Status: USER-DIRECTED RESET; design reference approved in principle, implementation NOT COMPLETE.
Branch: experience-reset-20261018
Scope: isolated FitMacros Experience Lab only. Production fitmacros-prod is read-only.

## Source of truth and rejected work
The former green/blue-tinted card-heavy Phase 1 visual direction and correction PR #1 are rejected. Do not merge or reuse their art direction, layout composition, dashboard density, carousel treatment or explanatory copy. Existing main remains an archival code baseline, NOT an approved UX baseline. The obsolete Phase 1 implementation is removed from the reset branch immediately, before new implementation. Do not restore or adapt old UI source. Preserve git history; do not force-push main.

This document overrides conflicting visual/interaction decisions in earlier product docs until those documents are reconciled. The old Phase 0–11 master plan is historical sequencing, not a mandate to preserve rejected layouts.

## Product north star
Minimal in layout, rich in meaningful color, fluid in motion, premium in execution. Advanced capabilities are revealed contextually, not explained in verbose dashboard panels. Inspired by the simplicity of Foodnoms, not a pixel clone or adoption of its orange brand.

## Navigation and composition
Mobile: food-first Today/Journal, configurable Insights, personal Library; one prominent contextual logging action. Keep Auto-Log, Adjustment, Simulator, Brain, Manage Meals, Profile, and other existing functional capabilities discoverable without turning main navigation into a feature catalog. Desktop must be deliberately composed rather than stretched mobile cards.
Use near-neutral off-white/gray in light mode and near-black/charcoal in dark mode; brand accent is selective, not a greenish/blue-tinted entire background. Restrained translucent material for navigation/sheets/menus. No emoji as production food imagery. Clear typography, concise labels, real nutrient values. Avoid stacked explanatory cards, redundant titles, gratuitous scrollbars and empty card grids.

## Food logging: one flow, multiple inputs
One compact Search or Ask text input for search and AI text assistance; microphone for voice; scanner opens camera with barcode and meal-scan modes; manual Quick Entry and other options accessible contextually. Four AI-assisted input routes (photo, barcode, voice, text) plus manual entry and nutrition-facts label OCR. Each route converges on the same editable review and save/log flow.
AI results should be shown as useful foods/recipes, portion and units, macros, available micronutrients, and optional ingredients. Keep technical reasoning/provenance secondary. No claim of live AI/camera/OCR when mocked.
Support saving a reusable recipe/meal separately from logging a dated food event. Keep food definitions, dated meal-category logs, and Auto-Log schedules separate. Quantity/unit changes recompute all available nutrients consistently.

## Unified nutrition model
One canonical Nutrition Facts form per food with base serving, units, calories, protein, carbs, fat, and supported micronutrients (e.g., fiber, sugar, sodium, potassium, vitamins and minerals). Available values populate from labels, barcode databases, manual entry or AI-assisted composition. Missing values are unknown/null, NEVER silently zero. Preserve value provenance (label/database/estimated/manual), units, and original serving basis. Portion scaling uses one central pure domain function; do not double-scale or change historic snapshots when a library definition changes. Food photos need not be permanently stored by default; privacy/storage policy to be verified.

## Insights
User-selected reorderable seven-day metric widgets, tap to detailed week/month/year trends. Weight check-ins accessible from Weight widget and details. Macro/calorie actuals vs established user targets. Micronutrients purely informational tracking: amounts/trends only; no invented personal limits, adequacy scores, deficit warnings or percentage-of-goal. Unknown does not equal zero. Longer-history premium gating is a product proposal requiring pricing/entitlement validation, not an implemented rule. Widgets use metric-appropriate charts, not one generic chart. Design original icon family for calories and P/C/F.

## Commercial
AED 12/month is user-observed competitor context, not a FitMacros price decision. Model inference costs and entitlement rules before committing prices or quotas. A simple shared allowance across metered AI methods is preferred exploration; free manual logging remains useful.

## Implementation and acceptance
User authorized all phases and requested removal of confusing committed UI artifacts. Execute as a coherent end-to-end rebuild, but report source implementation, browser QA, deployment, PWA, iOS/Android evidence separately. Never mark an untested route as finished. Rebuild AGENTS.md, README, product specs, feature inventory, skills, tests and code in lockstep. Old code/assets and conflicting docs were removed in the clean-slate commit. Avoid modifying protected production repo or services. No forced destructive history rewrite.
