# 03 — Product Requirements Document (PRD)
Version 1.0 planning baseline · 2026-10-18 · Design/implementation target: separate Experience Lab. No production changes.

## A. Vision, boundaries and product success
Create a complete, seamless, installable-looking FitMacros ecosystem that users can explore end-to-end with sample data: public marketing website → simulated login/onboarding → full authenticated experience → optional installed web PWA → local native iOS and Android shells. Reimagine information architecture and interactions freely while **preserving all existing functional capabilities** and correcting the intentionally approved domain flow.

Design thesis: **Minimal in layout, rich in meaningful color, fluid in motion, premium in execution.** Keep mobile screens visually consistent on web/PWA/iOS/Android; platform refinements should be subtle and grounded in controls, sheets, gestures, feedback and safe areas. Website branding can be more expressive; selective glass is not a requirement on every card.

Non-goals: changing production repo, data, Firebase rules, API/provider integrations, real AI inference, checkout, account deletion, real push notifications, payments, publishing to App Store/Play Store or claiming native QA without devices. They must be *represented through clearly labeled simulations* where product parity requires them.

Success requires: credible complete journeys, high-fidelity consistent experience in light/dark, working local state and feature interactions, no mock data contradictions, meaningful responsive web and installed PWA, separate native shell evidence, strict feature matrix, and independent visual review.

## B. User personas and journeys
- Curious visitor: understands value, reads Features/Pricing/Methodology/Articles, chooses signup, visits policy/support links.
- First-time user: tries mock sign-in, fills onboarding, sees sample or empty account and meaningful setup of targets.
- Daily logger: chooses date, logs saved food or one of four AI methods, corrects review, selects category/quantity, observes correct totals.
- Planner: creates definitions under Food, organizes saved foods/meals, sets schedules, edits old days, sees trends.
- Analytical user: explores insights/weight progress, edits a what-if simulator scenario, exports A4 report with matching values.
- Settings/entitlement user: switches theme, adjusts profile, examines Premium and quota feedback, manages notification/consent/account.
- Product reviewer: resets demo, switches scenarios, tests failures and inspects source-to-behavior parity.

## C. Global product behaviors
C01. Visitors access all public informational routes, CTA buttons, and example interactions. Navigation works as actual URLs, not an inert slideshow.
C02. Simulated auth supports visible Google/Facebook/Apple (only where relevant), email magic-link steps (no outgoing email), account return, sign-out, errors and expiry/retry states. Do not invent password auth unless real reference supports it.
C03. Onboarding preserves fields/validation and can resume draft in local demo; supports returning user.
C04. Authenticated mobile app uses Today / Food / central Add / Insights / More as top-level navigation. Desktop has expanded destinations; tablet adaptive. History not top-level; unique history browsing retained.
C05. Every mutation updates all dependent views using one ledger. Demo persistence is local, versioned, resettable; controlled seed dates relative to demo clock.
C06. Light, Dark and System preference; color semantics remain consistent, readable, beautiful and labeled.
C07. Analytics/AI statuses indicate whether calculated from local ledger, deterministic mock, or genuine input. No fake "AI confirmed" language or synthetic user food photographs presented as uploads.
C08. Handle empty, partial, loading, success, error, offline and permission-limited states proportionately.
C09. Accessibility: keyboard focus and labels, 44x44 or platform-appropriate touch targets, sufficient contrast, reduced-motion preferences, accessible charts.
C10. Demo-only identity and route guards protect Admin/review tools, with no production service reads/writes.
C11. All actions must do something truthful; blocked real integrations provide explicitly described simulation and recovery, not silent no-op or fake external success.

## D. Daily records and navigation
DAY01. Today has selected date (default user-relative today), previous/next/calendar picker, clear selected-date context and a return-to-today action. Future dates require intentionally defined empty state rather than deceptive populated history.
DAY02. Day overview displays target vs eaten/burned where applicable, macro summary, relevant guidance, recorded meals grouped by category, weight check-in and contextual Add / Adjustment actions. Values derived from selected-day ledger.
DAY03. User can open/review/edit/remove a logged item on its original date, with safe confirmations and undo where specified; no duplicate logs after repeated taps.
DAY04. Insights holds historical range filters, daily breakdown drilldown, macro/calorie/weight/adherence/consistency, relevant Brain-style cards and methods. No separate redundant History tab.
DAY05. Adjustment is dedicated and reachable from selected date and More/sidebar; it must represent both (a) changing individual records and (b) the production-specific day adjustment/override behavior distinctly. Do not conflate override totals with individual meals.

## E. Food definitions vs consumption
FOOD01. One Food Definition is a reusable identity with name, description, optional ingredients/details, **one base serving unit/amount**, numeric calories/protein/carbs/fat, optional user image, source, and favorites/enabled. No meal category or consumed-quantity attribute.
FOOD02. Creating a definition does not create a log; Saving Food and Save & Log are separate, explicit operations. Food creation and editing live within Food/Manage Meals, not Quick Log assisted actions.
FOOD03. Food Log is an independent dated event; references definition identity and immutable per-event nutrition snapshot or equivalent snapshot model, chooses meal category, positive servings, time and optional entry photo. Editing an event never silently rewrites definition or historical events.
FOOD04. Nutrition scales correctly for selected serving unit/quantity, reconciles calories/macros without making unsupported assumptions, validates precision and user-edited values; impossible values and units show inline errors.
FOOD05. Saved foods, system curated foods, favorites, recent, templates/composite meals, enabled/disabled, deletion limits and premium gates remain available in the new architecture. Source attribution and preservation of historical logs are explicit.
FOOD06. Quick Log optimizes search, recent and favorites and uses a light quantity/category composer for existing definitions. Four AI methods also accessible prominently here and from central Add.

## F. AI-assisted logging — exactly four equal entry methods
AI01. Photo: camera/upload/cancel/permission/error; simulated processing from selected image (no real inference claims); optional retake.
AI02. Barcode: camera/manual code, simulated product identification and source details; optionally attach/take a product photo, never require it.
AI03. Voice: record/pause/stop/retry, editable transcript, permission/failure states, simulated interpretation. Corrected transcript is the input to review.
AI04. Text: prominent independent text entry with examples, multiline description, simulated semantic parsing, supports multiple foods. NOT a label for manual create form.
AI05. All four lead to a **single high-fidelity editable Review Composer**, preserving input source, source illustration by default and actual photo when user supplied one. Every method can take/upload/replace/remove a picture.
AI06. Review shows identity, edited description/details/ingredients, per-base-serving nutrition and uncertainty; meal category, date/time, servings, expanded fields, multi-item review, photo action and quick edit. Nutrition recalculates immediately on user corrections.
AI07. Two separate actions: Confirm & Log; Save to Library (or Save & Log explicitly). Draft state can be exited and resumed within demonstration.
AI08. Refine with AI is opt-in: user sends correction, revised proposal shown as diff/preview, user accepts or rejects changes. No overwrite of manual fields on a background reanalysis. Attaching photo does not automatically re-run estimates.
AI09. Use clear demo labels, deterministic responses, plausible but not magically correct estimates, error/retry, no fake provider badges. Confidence labels need to express uncertainty responsibly.

## G. Scheduling and Manage Meals
SCHED01. Dedicated Auto-Log page lists scheduled foods and active state with search/filter, start/end, weekdays, enable/disable, next occurrence.
SCHED02. Multiple occurrence rows per food: distinct time, meal category, servings and independent editing, plus days/date range; no auto-log quantity stored as a food definition.
SCHED03. Simulate scheduled occurrence application deterministically, protect against duplicates, preserve historical snapshots, resolve deleted overrides and missed runs, communicate disabled/expired state.
MANAGE01. Dedicated Manage Meals page includes reusable foods, meal composites/templates, tabs/filters, sources, favorite/enable, edit, duplicate and safe remove where supported. Reuse the Food Definition editor, not another parallel form.
MANAGE02. If a deleted/disabled food has past logs, history must retain independent snapshots. If a scheduled reference becomes unavailable, show a repair state.
MANAGE03. Premium quota restrictions are demonstrated clearly and tested under free and premium demo personas.

## H. Insights, simulator and weight
AN01. All ledger-derivable metrics use one selectors/aggregation layer; chart ranges are internally coherent and update when logging a historical item.
AN02. Trends use correct axes/units, target comparison, empty-data handling, tooltip or details, identifiable semantic colors, labels and color-blind support. Distinguish per-day intake, total, average, adherence and consistency.
AN03. Weight check-in input and history with editable numeric value, unit, date, notes/photo where supported. Recalculate progress and history on mutations. No invented precision.
SIM01. Simulator is a dedicated route with profile-derived initial **scenario copy**; edits never mutate saved profile/targets.
SIM02. Scenario composer: current/target weight, timeframe, calories/P/C/F, activity, execution and advanced biases/recovery; Update Simulation and Reset to Current.
SIM03. Render coherent projection chart, KPI cards, scenario summary, limitations/guide, comparison/feasibility and advanced influences, using the **same projection view model** as report.
SIM04. Export a real A4 PDF (Guide expanded) mirroring the current scenario and result values; mock-only engine limitations declared, never a toast pretending a file was generated.
AN04. Existing Brain-backed insights/coaching/targets from reference must be mapped to source-owned mock models or tagged deterministic examples. Do not counterfeit the Brain engine as a few arbitrary scores.

## I. Profile, commerce, safety and content
ACC01. Profile views and edits body details, goals, targets, onboarding snapshot, avatar, plan and account actions. Unit conversion and validation consistent.
ACC02. Settings: theme, accent, notifications, reminders, consent/privacy, cookie preferences, support, contact, feedback and account deletion confirmation.
ACC03. Premium marketing, trial/plan selection, quota comparison, gated features, subscription/manage/restore actions are interactive but unmistakably demo-only. Respect web Paddle vs native RevenueCat conceptual routing without real payment calls.
ACC04. Public pages maintain factual integrity: articles and methodology should not silently invent statistics, endorsements, product claims or verified user counts. Any illustration of quotes/ratings is marked as demo.
ACC05. About/careers/roadmap/FAQ/status/help/troubleshooting/terms/privacy/delete-account each have actual route content and consistent navigation, forms local only.
ACC06. Admin and Wiki/restricted operations: demonstrate available reference capabilities safely using mock states, separate from ordinary users.

## J. Definition of Done for the whole product
- Every row in \`02_FEATURE_INVENTORY.md\` has implemented location, scenario, acceptance evidence and explicit status.
- Complete public → auth → onboarding → log → selected day → historical edit → insights → simulator → report → settings journey on desktop and mobile browser, in light and dark.
- Installed iPhone/Android PWA acceptance, offline/update testing where supported; actual native iOS + Android builds and real device evidence separately.
- Layout fidelity to approved direction evaluated by independent visual QA, actual responsiveness/performance/accessibility tested, and no production data/service contamination.
- All honest provider-mock disclosures implemented; known limits documented, not hidden.
