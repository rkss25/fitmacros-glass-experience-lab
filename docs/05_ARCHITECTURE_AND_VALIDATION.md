# Engineering architecture and quality contract
## Separation
Only `rkss25/fitmacros-glass-experience-lab` may be written. `rkss25/fitmacros-prod` is reference-only. No production Firebase, auth, payments, user data, secrets or deployed backend. This branch intentionally starts without the rejected Phase 1 code.

## Rebuild boundaries
New web/public/PWA and mobile-native presentation, shared typed domain, mock-data ledger, design tokens and tests. Candidate baseline: TypeScript React web framework with SEO/SSR where useful (Next.js only after setup spike), and Expo/React Native native shells; share business/domain contracts without sharing web-only DOM components. Adopt the previously selected Victory Native XL + React Native Skia direction for native cross-platform charting where technically compatible, with explicit web fallbacks tested; do not assume identical renderer or behavior on each platform. Centralize nutrient scaling, aggregation, snapshotting, target rules, recipes, schedules and simulation math. Use platform-specific capture/navigation adapters behind stable feature contracts. No duplicated web/native business rules or hardcoded chart fixtures. Keep one source of truth for every displayed nutrition value.

## Canonical ownership and reference checks
Use the [parity matrix](08_FEATURE_PARITY_MATRIX.md) to assign each feature a code owner, route, state owner, test and evidence entry. Use the [source audit](09_SOURCE_AUDIT_AND_NONREUSE.md) for read-only behavioral reference, not copy/paste UI. Explicitly implement partial nutrient observations and missing-data coverage at the domain layer, not in charts. A production reference is NOT a permission to copy code, provider credentials or licensed assets.

## Verification matrix
Source typecheck/lint/unit tests; integration flows for Today→capture→review→log→Insights, library save/reuse, historical Adjustment, Auto-Log dedupe, Simulator→PDF, themes and entitlements. Browser E2E across desktop/tablet/mobile widths, keyboard/focus/safe areas, no new console/accessibility warnings. Visual screenshot review in both themes with populated data. PWA install/offline checks on actual devices; iOS/Android simulator/device builds when available. Provider mocks labeled as mocks. Never claim platform validation from TypeScript or Next.js build alone.

## Delivery
Every phase records input and output SHAs, files/ownership, user-approved decisions, tests and failures, screenshots, deferred device gates, and actual deployment commit/URL. No forced reset of main, no automatic deployment of a broken blank shell. Keep the clean branch until the rebuilt application and documentation are validated. Historic rejected code stays only in Git history.
