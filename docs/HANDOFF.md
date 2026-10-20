# fitmacros Lab — current objective & implementation handoff (20 October 2026)

**Start here:** `AGENTS.md`, `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, `docs/PRODUCT_CONTRACT.md` and only affected original product specs. Authorized repo: `rkss25/fitmacros-glass-experience-lab` on `main`. Fetch live HEAD; do not reset to an old handoff SHA. Prod reference only: `rkss25/fitmacros-prod` SHA `86d83e80d25dc0d50a86540606d21b313c5ad6b9`.

## New user-approved goal — objective correction ONLY
Build a **real, premium, polished, interactive fitmacros application** using sample data and local persistence. This is not a mockup/shell. Every action must work; screens must respond to shared data; adaptive desktop/browser/PWA/native interfaces need actual rendering QA. **The primary reason for Lab work is getting UI/UX right**. Keep all eight specialist agents, all seventeen skills, direct-to-Lab-main workflow, original seven domain specifications and modular Expo architecture. No agent rebuild.

User examples that MUST guide implementation:
- Insights widgets are real: add/rearrange/remove/configure, data updates, saved widget layout. Do not implement decorative stationary cards masquerading as widgets.
- Small, authentic curated **bundled USDA catalog**, with correct source IDs, metadata and genuinely verified barcode GTIN/UPC, powers working normal food search and barcode search. No fabricated associations.
- Food log is real CRUD, serving adjustments and meal events, updating Today and Insights.
- Demo account with completed sample onboarding, profile and logs, entered through **Continue as Demo User**. Also **Test Onboarding** real form/validation/goal flow. Persist changes across restarts; provide **Restart Onboarding** and **Reset Demo Data**.
- Local persistence necessary for these workflows is required. **Advanced caching, Firebase Auth/Firestore/Functions and cross-device sync are not in this milestone.** No production data, provider keys or commercial calls. Explicit AI/online lookup responses can be simulated and labelled simulated.

## Evidence and progress so far
Foundation commit: `3485c32ee65f1c9ebdc0e7029fb049a0d5e8320f`. GitHub Actions validate: `39355804049` PASS (5/5 unit tests, agent/adapter structure PASS); verify-deploy `39355825400` succeeded with deployment explicitly NOT APPLICABLE, not a deployed application. Current objective docs are to be committed after that foundation; inspect main for latest SHA. No app source exists yet, no Expo compatibility spike or runtime visual proof. Claude Code real subagent invocation NOT TESTED; use honest sequential fallback.

## Next implementation ticket
1. Bootstrap the smallest compatible Expo Router + RN + TypeScript strict app/lockfile; install, `expo install --check`, check web export/deep link. No live-service keys.
2. Create deterministic demo data domain/state adapter with local persistence, complete demo account and onboarding test/reset paths. No advanced cache/outbox.
3. Bundle a small verified USDA dataset (nutrients, attribution, barcodes only when verified) and implement local search, barcode lookup and food log full CRUD; shared state updates across screens.
4. Deliver one **end-to-end integrated** demo-entry/login→onboarding→food-log journey with refined, content-first actual UI. Extend Insights later with actual mutable widget behavior, not a visual fake.
5. Run actual desktop/mobile browser Playwright interaction/visual review, responsive/accessibility/no-new-warning checks and native validation when available. UX deficiencies fail the milestone even with green CI.
6. Release only to authorized Lab main; trace commit, GitHub Actions and verified Lab Vercel SHA (if access restored), document PASS vs BLOCKED.

## Commands and open gates
```sh
npm run agents:verify
npm test
npm run validate
npm run audit
npm run release:preflight
```

Lab Vercel project `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE`, team `team_xPcMj8sbulV4LPuyj942YEro`: scoped project/deployment inspection 403 on `ronelkssanchez-9389s-projects`. Git linkage/branch/deploy NOT VERIFIED; never divert to fitmacros-prod. Read `docs/QUALITY_GATES.md` for evidence and no self-certified visual passes. Keep handoff factual as work progresses.
