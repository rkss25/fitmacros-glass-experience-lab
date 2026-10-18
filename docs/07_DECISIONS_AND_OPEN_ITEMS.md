# Decisions and open items
## Locked directional decisions
- Reject the former Phase 1 visuals and source; delete them from reset branch, preserve Git history only.
- Clean neutral light/dark, meaningful accents, selective glass, minimal text and fluid grouped interactions.
- Food Log / Insights / Library primary IA with one prominent logging action.
- One unified Nutrition Facts form for macro and micronutrients; available values fill, missing remain blank.
- Portion/unit scales all known nutrient values; historical log snapshots protected.
- Four AI-assisted capture routes plus manual Quick Entry and nutrition-label scan converge on one review.
- Insights widgets user-selected, seven-day overview, metric drilldown; weight logged from Weight.
- Micronutrients informational tracking only; never invent user limits.
- Full FitMacros feature parity preserved in lab, not necessarily as top-level tabs; track all 102 items in `docs/08_FEATURE_PARITY_MATRIX.md`.
- Calorie represented with an original small flame/energy icon, macronutrients with compact labeled C/P/F cues, and full values always accessible.
- HealthKit/Health Connect activity/weight signals are future data inputs for Burn calibration, not a separate exercise tracker.
- Complete phased rebuild authorized; no implementation is presently complete.
- Production repo and real services are protected.

## Open for decision/validation
- Exact brand accent and approved complete screen family, including desktop layout and dark mode.
- Complete canonical nutrient field catalog, composition database provenance and licensed input coverage; unit basis/conversion and sodium-versus-salt labeling must be verified.
- Specific AI model, OCR/barcode sources, data licensing, provider cost and privacy/photo retention policy.
- Exact premium pricing, monthly allowance, eligibility, trial, free tier and history gate.
- Exact simulator/Burn/Brain parity after current production read-only audit.
- PWA/native installation evidence, store-specific policies and native permission behavior.
- Default branch `main` and existing Vercel deployment still reference the rejected experience; only retire them after a tested functional replacement is ready.
- Browser and mobile runtime validation, release configuration and actual visual acceptance.

## Anti-drift
A new decision updates these docs and affected tests before code; rejected visuals must never be silently reintroduced. No claim that documentation completion equals application completion.
