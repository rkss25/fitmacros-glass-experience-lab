# Experience architecture — product decisions

> **Summary only.** For authoritative implementation and verification use [02_FEATURE_INVENTORY.md](02_FEATURE_INVENTORY.md), [03_PRODUCT_REQUIREMENTS.md](03_PRODUCT_REQUIREMENTS.md), [04_UX_EXPERIENCE_SPECIFICATION.md](04_UX_EXPERIENCE_SPECIFICATION.md), [05_TECHNICAL_ARCHITECTURE.md](05_TECHNICAL_ARCHITECTURE.md), and [06_IMPLEMENTATION_MASTER_PLAN.md](06_IMPLEMENTATION_MASTER_PLAN.md).

**Status:** Approved direction, details subject to implementation QA.

## Product identity
Minimal in layout · rich in color · fluid in motion · premium in execution. Glass enhances specific floating/navigation interaction surfaces but is not the entire brand or screen background. Public marketing may be visually expressive without extensive glass. Both light/dark are first-class.

## Adaptive, not divergent
- Desktop browser: richer information density and sidebar affordance.
- Tablet: adaptable columns / panels based on available width.
- Mobile web and installed PWA: one recognizable mobile information architecture, safe-area aware.
- Native iOS/Android: visually coherent with mobile web, selectively adjusted gestures, keyboard, native controls and navigation transition behavior.
- Native shells must be actual installable builds before marking runtime gates passed.

## Recommended IA
- Primary: Today, Food/Quick Log, central Add, Insights, More. Desktop can surface secondary destinations directly in sidebar.
- Today: date navigator, daily nutrition, food logs, weight check-ins, direct routes to edit/adjust selected date.
- Insights: all long-term trends, historical daily breakdowns, adherence/comparisons and weighting. *History is not a duplicate primary destination*; its unique detail views become accessible through Insights and selected dates.
- Dedicated: Adjustment (edit historical food logs); Simulator (scenario projections independent of profile); Auto-Log (recurring occurrences); Manage Meals/Foods (definitions, templates and enabling/deleting); Food Creation (one base serving).
- Other capabilities: authentication, onboarding, profile/targets, billing mock, notifications/preferences, support/legal, account lifecycle. Feature inventory governs completeness.

## AI-assisted entry
Four elevated entry methods: Photo, Barcode, Voice, Text. Distinct capture UI; shared, editable AI Review with confidence/uncertainty disclosed.
- A real picture appears if captured or voluntarily attached. Otherwise a clearly decorative method illustration, never a synthetic 'actual food photo'.
- All methods allow camera/upload, replace/remove; attachment is not automatic reanalysis.
- User may correct name, description, details, ingredients, base serving, nutrition, date/time, meal category, consumed servings and photo.
- 'Refine with AI' is an explicit opt-in and may not overwrite manual edits without acceptance.
- 'Create Food' is a separate definition flow; 'Save to Library' and 'Confirm & Log' are distinct actions. Assisted capture output is proposed data until reviewed.
- Multi-food utterances/photos: separate editable items and a single combined confirm action.

## Data correctness
- One source of truth for samples: mutable local ledger of food definitions, food logs, schedules, weight events, preferences and simulator scenarios.
- Today, Adjustment and Insights operate on *exactly the same* dated ledger; no contradictory independently hardcoded chart fixtures.
- Sample AI must not pretend to perform remote inference or validated medical/nutrition analysis.
- Clearly distinguish demo payment, camera, voice and provider simulations.

## Engineering shape
Monorepo with packages for pure domain contracts, sample state, design tokens and UI skeletons; apps for web and mobile. Keep domain independent of UI frameworks. Prefer shared screen composition and view-model functions, with platform-specific adapters only where genuinely justified. Test functional contracts before animation.

## Quality evidence gates
1. Contract/source + unit tests.
2. Functional end-to-end browser flows including dates, creation, logging, schedule and analytics.
3. Responsive desktop/tablet/mobile and light/dark visual review.
4. PWA manifest, cache and real install.
5. iOS & Android build, app launch and real-device interaction.
6. Performance, memory, accessibility and regression review.
7. Feature-parity inventory completion; no feature removed by restructuring.

A checked box in project planning is not equivalent to real runtime evidence.
