# Full-phase plan and honest current state

User authorized the complete FitMacros revamp, *not* merely a design sketch. The present commit implements a broad functional **mock-data web experience** but cannot be relabeled as complete cross-platform shipping work. Continue from this new clean source, never reintroduce rejected Phase 1 visuals.

| Phase | Objective | Source state | Outstanding acceptance |
| --- | --- | --- | --- |
| 0 | Full protected production audit, 102-capability parity, contracts | Planning rebuilt, source behavior partly mapped | Independent current production and provider lifecycle audit |
| 1 | Original neutral visual system, layouts, modal patterns, phone+desktop | Implemented in CSS and UI; screenshot-rendered | User visual signoff, full viewport matrices |
| 2 | Shared nutrition ledger, tokens, date/schedule/serving math | Implemented + Node tests | Complete source provenance / unit-policy audit |
| 3 | Public pages, simulated auth/onboarding, session and PWA foundations | Basic functional demo built | Complete full public articles/SEO/support catalog and real PWA installs |
| 4 | Food Log and Library (Foods, Recipes, Meals) | Implemented responsive demo | Expanded CRUD and rich sample edge-case coverage |
| 5 | Text, voice, barcode, meal, label, manual capture + one review | All mock capture flows in source | Real provider integrations, native capture permissions, full user acceptance |
| 6 | Configurable Insights, micronutrient tracking, Weight check-ins | Implemented in source + browser harness | More coverage scenarios, monthly/year entitlement decision |
| 7 | AutoLog, Adjustment, Brain/Burn, Simulator and PDF | Implemented source-level demo flows | Production Brain/Burn parity and real import integration |
| 8 | Premium, settings, support/legal/account and rest of parity | Mock states implemented | Final billing/consent/legal/provider decisions and missing Wiki/marketing detail |
| 9 | Responsive web, installed PWA, native iOS/Android | Web/PWA output, native Capacitor config/scaffold | Actual PWA device install, generated native projects, builds and real-device QA |
| 10 | Independent performance, a11y, visual/product acceptance | Static/Node and isolated browser tests | Normal deployed browser smoke, device evidence, final user acceptance |

## Mandatory regression scenarios
Create food without logging; log 1.5 servings on historical date; immutable snapshots; all capture methods share editable review; nutrition label with missing fields; change amount/unit without rounding drift; past-day adjustment matches Today and Insights; widget add/remove/reorder; weight capture from Insights; AutoLog dedupe; Simulator local edits and PDF numerical agreement; both themes without accidental tinted dark surfaces; no real-provider calls.

**Release gate:** code test success is not native release, actual AI support, PWA installation or screenshot quality approval. Merge/publish only a verified running branch with source-to-deployment SHA matching the live preview. Production `fitmacros-prod` remains protected.
