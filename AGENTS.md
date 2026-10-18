# FitMacros Experience Lab — clean-slate agent instructions

1. Read `docs/README.md` then all authoritative documentation, especially `docs/08_FEATURE_PARITY_MATRIX.md` (102 tracked requirements), `docs/06_IMPLEMENTATION_PLAN.md` and the reset decision `docs/product/08_EXPERIENCE_RESET_2026-10-18.md`.
2. **Do not restore, copy, merge or build upon the rejected Phase 1 UI.** This is a ground-up implementation. The old app source, visual tokens and conflicting docs have been deleted from the reset branch.
3. `rkss25/fitmacros-prod` is READ-ONLY; do not alter production app, data, providers, authentication, billing or secrets.
4. Use one canonical food/nutrition domain with nullable micronutrients, serving-basis and provenance, and central portion scaling. Keep food definitions, historical dated logs, recipes, and scheduled Auto-Log separate.
5. Provide four AI-assisted inputs (text, voice, photo, barcode/meal scan) and manual Quick Entry including label Nutrition Facts capture; converge on one concise editable review. Mock integrations honestly.
6. Design native-feeling neutral light/dark modes; selective glass navigation, no tinted dark backgrounds, no card soup, no redundant explanatory text. Adapt layout to desktop/mobile rather than stretching mobile.
7. Insights widgets are user-configurable with 7-day views and detailed history. Micronutrients are tracking-only; never invent limits or treat unknown as zero.
8. Preserve all 102 parity-matrix capabilities, including Adjustment, Simulator, Brain, Burn, Manage Meals, Profile, public/auth/account/support and native functionality; simplified navigation may not delete features. Treat `docs/08_FEATURE_PARITY_MATRIX.md` as the acceptance inventory.
9. Validate functionality, accessibility, visuals, performance, PWA and native devices as distinct evidence classes. Do not claim device/browser verification without actual evidence.
10. Keep source, specs, tests, decision logs and deployment records aligned. All phases are authorized as a goal; incomplete work must be labeled incomplete. The reset branch is currently docs-only. `main` still contains rejected legacy UI and may serve a deployment; do not merge a blank app or declare deployment success. No browser/device QA is passed.
