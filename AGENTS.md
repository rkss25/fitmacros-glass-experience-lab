# FitMacros Experience Lab — Engineering Constitution

## Boundaries
- `rkss25/fitmacros-prod` is read-only; never modify production Firebase, credentials, billing, customer data or deployed services.
- This Lab is mock-only unless the user separately authorizes real providers. AI recognition, audio transcribing, barcode/OCR, payments, authentication and health data must be unmistakably simulated.
- Never restore the rejected Phase 1 UI or verbose explanatory dashboard. The clean-slate UI source is newly authored and matches `docs/02_EXPERIENCE_AND_LAYOUT.md`.

## Experience principles
- Minimal in layout; rich in meaningful color; fluid in motion; premium in execution. Near-neutral light/dark surfaces, selective translucent sheets/navigation and a single coherent navigation system.
- Food Log / Insights / Library are primary; contextual plus/Search or Ask/mic/scanner action. Advanced features remain discoverable. Never put needless explanatory cards or repeated giant titles in each screen.
- One concise food review and one Nutrition Facts form. Micronutrients are observational tracking; no invented user limits or adequacy claims. Unknown != zero.
- Original Lucide-style line icons, no filled backgrounds behind ordinary icons; compact P/C/F and calorie mark. Avoid 3D emojis, unnecessary images, duplicate CTAs and clutter.
- Adaptive mobile/tablet/desktop, not a stretched desktop version of an iPhone screen. Real 44pt/px+ touch targets where practical, keyboard labels, safe areas, reduced motion, no new console/a11y warnings.

## Domain contracts
- FoodDefinition has one base serving, units, nullable per-serving nutrient data and provenance. Separate dated category-scoped LogEntry snapshots, Recipe components, SavedMeal components, AutoLogSchedule occurrence IDs.
- All food quantities are scaled from base, no compounded rounding. Never convert mass/volume without explicit food density; partial source data must retain coverage. Historic logs never change silently when definition changes.
- Nutrition Facts label scan fills only fields available. Four assisted entry modes and manual Quick Entry converge on the shared verified review.
- Insights derives from the same ledger as Today/Adjustment, Weight logs live with Weight widget, Simulator cannot overwrite saved profile. Brain's Burn estimate remains authoritative relative to imported platform observations (which are external estimated signals).

## Delivery and evidence
- New implementation is dependency-free web/PWA source; its native Capacitor shell is not device-tested. Do not claim full iOS/Android or production parity before actual build, source audit, browser and native QA.
- Read `docs/08_FEATURE_PARITY_MATRIX.md` (102 planned parity requirements) and check statuses honestly. All phases are authorized product targets; source/visual/browser/PWA/native/external integrations have independent gates.
- Update code/tests/docs and exact commit SHA. Prefer smallest cohesive modules, no hidden external scripts, no duplicate business logic and no source copying from protected prod.
