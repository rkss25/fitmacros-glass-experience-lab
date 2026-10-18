# Read-only production trace and anti-reuse boundary
Audit basis: 2026-10-18; prod repository at `86d83e80d25dc0d50a86540606d21b313c5ad6b9` (2,065 source tree paths inspected as a tree). This audit confirms source presence and selected original observations only, not end-to-end real functionality. Do not import old screen designs, production environment or credentials.

## Reference entrypoints (read-only)
- Core protected navigation: `src/features/protected/universal/protectedFeatureRegistry.ts`.
- Food and templates: `src/features/quick-log/QuickLogScreen.jsx`, `src/features/templates/FoodLibraryScreen.jsx`, `src/domain/templates.js`.
- Historical log/adjustment: `src/features/history/HistoryScreen.jsx`, `src/features/history/components/HistoryAdjustmentEditor.jsx`, `src/domain/dailyLogs.js`.
- Brain, Insights and projection: `src/features/insights/**`, `src/core/engine/**`, `src/features/projection/**`, `src/features/projection/lib/projectionReportPdf.js`.
- Source assisted entry: `src/features/assisted-entry/**`, plus reusable platform capture adapter contracts; the original preview's UI is rejected.
- Weight data: `src/stores/weightLogStore.js`; Burn core and HealthKit/Health Connect future signals require an additional targeted audit.
- Public content: `src/features/public/modern/pages.web.tsx`, `src/features/public/publicNavConfig.js`; auth/onboarding in `src/features/auth/**`, `src/features/profile/**`.
- Provider configuration/secrets and billing implementation are not imported to the lab.

## Known source discrepancy classes to preserve during rebuild
1. Existing production and former preview disagree on whether creating food also logs it: keep these as explicit separate operations.
2. Preview's fourth launcher formerly created a food instead of AI text entry: make Search or Ask text-assisted instead.
3. The former preview used a hard-coded date for Today: reconstruct actual date-scoped ledger selectors.
4. Old static Insights/history fixture totals could disagree with log mutations: only real shared mock-ledger aggregation.
5. Historical Adjustment has unique override/delta semantics besides record edit; reconstruct after targeted source review.
6. Current production recurring template behavior and desired multiple independent Auto-Log occurrences differ; keep corrected target with explicit deterministic tests.
7. Present real Brain/Burn/Simulator logic must be referenced to preserve domain semantics, but no production implementation is copied.
8. Existing preview's approved camera shell concepts are functional UX references only; the rejected Phase 1 lab UI is NOT a source of components.

## Items not certified by this review
Full provider responses, paid plan quota rules, all current production math, external API capabilities, real iOS/Android runtime, actual PWA install, Vercel visual match, licenses and image retention. Pin a fresh prod SHA if these are audited later, and cite exact files and test evidence. This source audit is not a substitute for implementing or verifying the app.
