# Phase 1 Experience Correction — Design, Ownership and Gates

Date: 2026-10-18. Baseline main: 562a919bcf38f68aab1a0fd93f427bd246951d7d.
Scope: **Phase 1 corrective implementation only**. Production repo and services remain read-only / disconnected.

## Evidence prompting change

User-provided desktop Today, Insights and Food screenshots, emulated iPhone Food screenshot, and earlier physical iPhone Safari modal/search/empty-state captures were inspected. The former navy styling, isolated center column, excessive headings, native recent scrollbar, underweighted search, and diary rows showing calories without protein/carbs/fat were rejected. No screenshot constitutes approval of the corrected design.

## Design direction

- Warm paper in light mode and botanical charcoal in dark mode, using semantic nutrition colors rather than monochromatic teal.
- Forest, Apricot and Iris are personal accent choices. Calories/protein/carbs/fat retain stable semantic roles independently of accent.
- One simple page heading; small preview state in top bar; eliminate duplicated explanations and prominent phase copy.
- Generous fluid desktop grid (max 1600px), adaptive tablet columns, touch-oriented navigation and sheets.
- Selective glass on upper chrome and mobile nav only; product cards use stable opaque surfaces and restrained borders.
- Accessible scroll-snapping Recent carousel with explicit previous/next controls, arrow-key support and hidden browser scrollbar.
- Search as dominant Food interaction with 16px+ touch input, inline clear button only for non-empty query.
- Spring-like pop/grow press interaction; sheet enter animation; prefers-reduced-motion supported.

## Canonical ownership map

| Responsibility | Owner | Consumers |
| --- | --- | --- |
| Serving-scaled nutrition and immutable event values | packages/domain/src/nutrition.mjs scaleNutrition/createFoodLog | Food modal, Today log snapshots, mock ledger |
| Food row and nutrition P/C/F/calories visual identity | apps/web/components/NutritionUI.tsx FoodEntry/NutritionFacts | Today diary, Food library, Recent carousel, Quick Log |
| Recent keyboard/scroll/snap and affordances | apps/web/components/RecentCarousel.tsx | Food discovery |
| Touch serving and focus-trapped modal | apps/web/components/Primitives.tsx | Quick Log, Add |
| Semantic palette + mode | packages/design/src/tokens.mjs | Web theme + Expo pilot |
| Accent persistence | packages/mock-data/src/ledger.mjs | DemoProvider, More |
| Layout/composition/motion | apps/web/app/shell.css | All web screens |
| Common data source | packages/mock-data/src/ledger.mjs | Today, Food, Insights |

## Invariants

- Food definitions still hold exactly one base serving without meal category.
- Logging produces a distinct dated/time-stamped categorized immutable snapshot.
- Summary, modal preview, Recent, Food Library and Today use the same NutritionFacts primitive. No detached screen-local macro calculation.
- ±0.25 serving stepper persists with bounds [0.25, 100] and tactile category buttons.
- Inline search clear, sheet/nav layering, Escape focus return, valid date navigation and local sample persistence remain.
- Mock AI methods remain honestly unconnected. No production Firebase/auth, payments, customer data, or provider calls.

## Validation matrix

- **Source:** npm run check, npm test, npm run build:web, npm run check:mobile.
- **Real browser automation:** Playwright browser flow at 1440/1280/768/390/440 widths, with screenshots for Today/Food/Insights/Quick Log and appearance. Carousel controls, search clear, modal Escape/focus, data-scaled logging, P/C/F diary parity, desktop/mobile overflow.
- **Provider:** Verify new Git SHA against actual Git-sourced Vercel deployment, not just READY status.
- **Visual judgment:** Independent screenshot review of generated evidence, then real iPhone Safari and Android user/device QA.
- **Open gates until evidence arrives:** physical Safari keyboard/safe-area validation, installed PWA, React Native iOS/Android builds, real device animation/performance/accessibility, user visual approval.
- **Not Phase 2:** Public website and subsequent full functionality remain deliberately unimplemented.

## Post-implementation evidence (fill only after observed)

QA status and deployment IDs must be attached to this note only after the respective tools return successful checks. A successful source check or Vercel READY never qualifies as physical-device visual approval.
