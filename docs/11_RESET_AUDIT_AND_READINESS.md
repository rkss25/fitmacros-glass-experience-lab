# Reset and implementation validation

## Baseline and isolation
The old Lab `main` from 2026-10-18 remains a rejected historical design checkpoint. Clean reset branch `experience-reset-20261018` was created and stripped of that source and conflicting docs. This rebuild is fresh code, not a modification of the rejected UI. Production `rkss25/fitmacros-prod` remains read-only.

## Locally verified after fresh rebuild
- Zero external runtime JavaScript dependencies; core model and UI authored from scratch.
- `npm test` passes pure domain regressions (serving, missing nutrients, partial aggregation, conversions, immutable snapshot, recipe coverage, recurrence/dedupe and seeded log consistency).
- `npm run check` validates JS syntax and scans for accidental direct production-provider endpoints.
- `npm run build` creates a dependency-free static bundle/PWA assets and runs independent bundling.
- Real browser *rendering* through an inline Chromium harness: phone 402×874, desktop 1440×900, overlays, comprehensive Nutrition Facts, review, Insights widgets, Weight, Library recipe composition, AutoLog, Simulator and dark theme. No pageerror or console warning encountered in covered interactions; no horizontal overflow in tested phone width.
- A4 PDF actually generated and parsed by a PDF renderer with correct projection text.

## Known incomplete work and blockers
- Host Chromium administrator blocks navigation to localhost, file and other URLs. Inline browser rendering bypasses that **for testing only**, not a deployed-site smoke.
- Vercel deployment of this exact branch, PWA installed behavior, native iOS/Android build and real-device test pending.
- Real AI/image/voice/barcode/OCR/billing/auth/health integrations intentionally absent per Lab isolation contract.
- Full 102-capability parity with the protected production app has not been certified. Public-site catalog and Wiki/advanced legacy workflows need further dedicated audit.
- Final visual approval for this source, performance profiling, accessibility audit and real product release still open.

Never call this a finished cross-platform product until those gates pass. The user asked all phases; continue rather than mislabeling deferred work passed.
