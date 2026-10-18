# Phase 0 — Technical integration spike
Source implementation checkpoint. CI, real web runtime, PWA install and actual native device tests are separate evidence gates.

## In-scope
- Monorepo npm workspaces: apps/web (Next.js 16 React/TypeScript static export), apps/mobile (Expo SDK 57 / React Native 0.86), packages/domain (pure nutrition rules), packages/design (semantic color token source).
- Web and native consume same one-serving food definition, dated category/quantity log contract, and theme colors.
- Sample lab data in memory only. No production Firebase, billing, AI, auth or provider calls.
- Vercel manifest specifies root build command and static export output; connecting existing unlinked Vercel project to this repo remains a distinct operation.
- The engineering pilot is intentionally **not** the requested full premium design. Do not overwrite current publicly hosted Glass Lab production URL with pilot until a coherent new experience is available.

## Run on the user's MacBook
```sh
npm install
npm run check
npm test
npm run build:web
npm run check:mobile
npm run dev:web
# In another terminal:
npm run start:mobile
```
iOS/Android native compilation requires actual Xcode/Android setup; no such builds are verified here.

## Validation
- GitHub Actions source, shared domain tests, Next.js export build and native TypeScript gate: see repository Actions.
- Browser E2E, installed iPhone/Android PWA, Xcode / Android builds and quality visual comparison: PENDING until executed.
- Reconcile production history-adjustment model, legacy template category/default servings, Brain output and billing UI in subsequent phases as described in master plan.

## Live technical spike evidence — 2026-10-18

- Source checkpoint: `550e3f01a1fdaa7ded524e1bf66775896e2e72c0`.
- GitHub Actions run `39113936471`: **success** — install workspaces, pure source check, 8 domain/token unit tests expected (workflow passed; count should be read from logs), Next.js static export build, native Expo TypeScript check. [Workflow](https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39113936471).
- Vercel Git-sourced **preview** deployment `dpl_EiqYivg91pLyc8WYewLFRR7J9Dmw` reached `READY`. Source SHA matches checkpoint. URL: https://fitmacros-glass-experience-d01rajoz3.vercel.app . **Actual browser interaction and screenshots not verified; provider preview accessibility unknown.** This did not replace the existing public production alias.
- Expo binary compile, simulator launch, Android/iPhone install and device behavior: **NOT RUN** (no local Mac/native build environment available in this session).
- Deployment event log API returned `403`, despite project and deployment metadata reading correctly; this blocks independent build-log inspection via that endpoint, not the GitHub CI gate.
- **Still open in Phase 0:** exact production Adjustment semantics, legacy template reconciliation and quota/Brain cases, direct browser smoke, real native/installation evidence, and persistent Vercel Git autodeploy connection. Do not relabel the entire phase as accepted until these gates are documented.
