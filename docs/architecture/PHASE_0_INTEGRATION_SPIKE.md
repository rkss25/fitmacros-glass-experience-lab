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
