# fitmacros Lab — implementation checkpoint (20 October 2026)

## Objective
Real UI/UX-first interactive application with genuine local state and deterministic USDA-linked working catalog, not static mockup screens. All eight agents, 17 skills and original seven product specifications remain active. No live Firebase/advanced caching/production data.

## Checkpoint
- Source baseline for new app: Lab main `5b56f79b6c7e0f4da018ca899d112adbd0c54d5e`; inspect live HEAD after this app commit.
- Previous successful harness/agent CI at baseline is not proof Expo app builds or good visual quality.
- New source in `app/` + `src/`: demo welcome, onboarding, Today, Food Log, configurable Insights, Library and Settings; local persistence, actual CRUD and catalog lookup logic. No live backend.
- Reject old branches `corrective-product-rebuild-20261019`, `experience-reset-20261018`, `phase1-experience-correction-20261018`; they are NOT source of truth, see `docs/REJECTED_LEGACY_ATTEMPTS.md`.
- App source quality, Expo installation/type/lint/export, browser rendering, iOS/Android runtime: **NOT VERIFIED** until real tests run. Never call a source-only milestone production-ready.

## External status
- Prod `rkss25/fitmacros-prod` SHA at inspection `86d83e80d25dc0d50a86540606d21b313c5ad6b9` — read-only.
- Lab Vercel project `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE`, team `team_xPcMj8sbulV4LPuyj942YEro` — project-scoped inspection 403, Git link/build/output/current deployed SHA not verified.

## Next
Resolve any CI issues on the exact code SHA; install and freeze dependency lock, test web export and screenshots on actual browser. UX issues return to implementer instead of being signed off by successful code checks. Test local storage on reload and barcode with real `016000275263`; expand authentic USDA catalog only with verified source. Native and Vercel remain NOT TESTED/BLOCKED without real proof.

## Verified browser checkpoint
GitHub Actions for `e3308d81d7336a3e4a14674b1bc5dfc20b50cb39`: PASS agents (8)/skills (17), 5 harness tests, 9 domain tests, TypeScript, ESLint, Expo dependency and web export, 10/10 browser interaction tests on desktop/mobile. Real screenshot QA exposed a stale food editor overlay during the Food Log → Today transition, now under correction. Follow `docs/HANDOFF.md`; do not claim corrected until new screenshot evidence. Vercel Lab verification failed due required credentials/scope, not a product deployment; iOS/Android not tested.
