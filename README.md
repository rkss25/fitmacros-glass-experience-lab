# FitMacros Experience Lab — clean reset

**Status: old implementation removed; new application not yet implemented.**

This branch is the clean-slate source for the new FitMacros experience. The former Phase 1 web/mobile UI, components, tokens, tests, builds, and conflicting planning documents have been removed from the working tree rather than repurposed.

Read [the authoritative experience reset specification](docs/product/08_EXPERIENCE_RESET_2026-10-18.md) before rebuilding.

## Guardrails
- Separate repository from protected production `rkss25/fitmacros-prod`; no production changes.
- Build the complete functional demonstration with deterministic mock data; never imply real AI/OCR/billing/provider integrations exist.
- Neutral light/dark, clean food-first navigation, one shared Nutrition Facts form with nullable micronutrients, configurable Insights, and adaptive web/PWA/iOS/Android.
- Recreate code, tests, documentation, CI and deployment only against the new architecture; no old UI imports.
- Do not present this branch as a working or deployed application yet.

Git history remains available for audit, but rejected source is absent from this branch's HEAD.
