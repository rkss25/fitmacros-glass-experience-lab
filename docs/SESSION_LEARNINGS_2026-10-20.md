# What worked and what failed — 20 October 2026

Implementation baseline: `8cd4ec69f4c6407fe8aa1285a8c4e3af53fc7214`, Lab `main`, deployed at https://fitmacros-glass-experience-lab.vercel.app. Vercel deployment `dpl_7Qd6MQSEcjBopWX9bmqpHazEZB77` was READY at that SHA.

## Completed and verified
- First functional Foodnoms-inspired Expo UI: demo entry and onboarding, Food Log with date selection and meals, add/search and serving editor, USDA Library, customizable Insights, Settings, persisted diary/widget/profile state. The user says progress has been made but **the design is far from accepted**.
- Official USDA FNDDS 2021–2023 + SR Legacy 2018 import generated **12,682** locally bundled entries, actual FDC identities and 37 nutrient slots. Null/unreported is not zero. Prepared-dish nutrient entries are NOT fully structured recipes. Only one previously verified demo branded UPC is present; do not invent barcode mappings.
- Typed source, lint, 10 domain tests, integrity verification and Expo web export passed. Full browser suite **14/14** desktop/mobile passed in prepublication QA.
- GitHub Actions for application commit: foundation validation **PASS** run 39383221817, rendered browser QA **PASS** run 39383488684. Deployment-verification Actions **FAIL** run 39383488670, because its required environment configuration was empty, despite separately verified Vercel READY at matching SHA.
- Web browser QA was run. iOS/Android native and installed PWA were **NOT TESTED**; the user's visual acceptance remains **PENDING**.

## What worked
1. Workflow A: pin Lab `main`, assemble full candidate tree/commit off-main, execute real tests, compare diff and concurrency, then one guarded non-force fast-forward to `main`. Vercel deploys automatically.
2. Read actual official USDA bulk data; use reproducible ingestion, numeric units, provenance, 37 nutrient slots, recorded unknowns, and integrity checks. Runtime normal search remains local, with no AI.
3. Real desktop and mobile browser tests found navigation/selector failures; fix candidate and retest before publishing.
4. Preserve existing domain logic, local demo persistence, add/edit/delete and Insights; redesign the presentation without disabling behavior.

## What failed and should not be repeated
1. Unwanted workflow switching, experiments with a supposedly required local clone/ChatGPT Work/Codex, and conflating a testing sandbox with a third development workflow. **Keep Workflow A active**; B remains available when specifically useful for native tools or complex debugging.
2. Generic AI-looking layouts despite a clear Foodnoms reference; Apple HIG skill references alone do not ensure visual quality. Study actual current Foodnoms screens and flows first; fitmacros retains its own branding and no proprietary artwork.
3. A tiny food fixture presented as a substantial catalog; the new 12,682 entries correct size, but source quality, prepared-dish versus recipe meaning, and search ergonomics still need scrutiny.
4. Endless screenshot transfer/tooling loops and repeatedly retrying failed environments. Use standard browser artifacts and deliver a tested Lab preview promptly; user does visual verification.
5. Calling a functional deployment visually accepted: **functional PASS and user visual approval are separate**.
6. Documentation drift describing obsolete Vercel project ID, uninstalled app, small five-item catalog and outdated unverified CI. Read live source and logs; keep current state accurate.
7. Hidden retained React Navigation/Expo Router screen copies caused strict-locator collisions. Visible-only selector changes made tests pass; do not mistake a selector workaround for a complete navigation-lifecycle audit.

## Operating rule for the next session
Work **screen by screen**, starting with the **Food Log diary/Today view**, then Food Log add/search, then food detail/serving editing. Preserve features and accepted components outside each focused ticket. For one screen, inspect real UI/reference, specify task interaction and responsive behavior, change complete files in one off-main candidate, run relevant real browser tests and basic accessibility/layout smoke, publish one coherent revision to Lab, verify SHA/CI/Vercel, then **ask user to review live design**. Mark the design VISUAL REVIEW PENDING until explicitly accepted. Do not hold back a working preview endlessly for subjective pre-approval. Stop on genuine functional/security/accessibility failures, and do not claim unrun native checks passed.

## Open technical details
- Correct Lab Vercel project ID: `prj_1lAX4B642GVtOON7h5TprFTNyHIO`; verify against live project on each release. Do not use older project ID.
- `Verify Lab deployment` GitHub Action still needs its configuration: `LAB_VERCEL_PROJECT_ID`, `LAB_VERCEL_TEAM_ID`, `LAB_DEPLOYMENT_URL` and confidential `VERCEL_TOKEN`. The verification workflow FAILED; don't misreport it as PASS.
- USDA JSON is built at fresh npm install and the builder downloads two fixed archive URLs; built app search is offline but a clean source build currently requires network access. JS web bundle observed around 5.7 MB; measure before optimizing.
- Live Firebase, Gemini assisted modes, OFF fallback, camera barcode, native device verification, and user final UX approval are not included.

## Correction: scope and QA ownership, 20 October
The published 51be87f6 candidate was only a partial navigation/icon update even though full Food Logs and Insights UX had been authorized. Several unnecessary full CI/USDA/browser cycles lengthened delivery. Do not repeat. User explicitly owns manual functionality and visual validation; executor owns completed scope, clean source/repo and prompt direct Lab release. Updated docs DEVELOPMENT_WORKFLOWS.md and APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md override previous narrow icon-only and one-small-screen delivery instructions.
