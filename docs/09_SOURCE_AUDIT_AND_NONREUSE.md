# Read-only product parity anchors

Historical production source pinned at `86d83e80d25dc0d50a86540606d21b313c5ad6b9` from the earlier audit; this is a *source presence and selected behavior* reference, not a complete real-device/provider audit. Do not import production code, `.env`, Firebase keys, assets of unknown license, or obsolete modernization CSS/components into this new Lab.

Reference concepts: `src/domain/templates.js`, `src/domain/dailyLogs.js`, `src/features/quick-log/QuickLogScreen.jsx`, `src/features/templates/FoodLibraryScreen.jsx`, `src/features/history/HistoryScreen.jsx`, `src/features/history/components/HistoryAdjustmentEditor.jsx`, `src/features/insights/**`, `src/core/engine/**`, `src/features/projection/**`, `src/features/projection/lib/projectionReportPdf.js`.

Important discrepancies to preserve: food definition and food log MUST remain separate, no preview hard-coded Today date, one mutable ledger supplies Insights and history, historical Adjustment has separate override/delta semantics, AutoLog multiple independent occurrences, Simulator never overwrites profile, and four AI-assisted inputs converge on one review. The former preview's manual fourth launcher, static chart totals and greenish card design are rejected.
