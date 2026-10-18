# FitMacros — Reimagined Experience Lab

**Status: Phase 1 responsive app-shell foundation in progress. Full feature parity, PWA installation and native visual adaptation remain open.**

Separate from protected production `rkss25/fitmacros-prod`. Our target is a full, color-rich, Minimal/Fluid/Premium demonstration of the public website, authentication, onboarding, authenticated flows, installed PWA, and eventually native iOS/Android shells, using mock data throughout.

## Phase 1 experience foundation

- [Source ownership and honest validation gates](docs/architecture/PHASE_1_FOUNDATION.md)
- [New responsive Phase 1 preview](https://fitmacros-glass-experience-q02jw2mb2.vercel.app), deployed from tested source commit cf5869f0.
- Colorful live nutrition UI, shared mock ledger, dated Today, Food, Insights, theme and personas.
- Upcoming feature destinations are clearly labeled. The complete application is NOT done.

## Current verified evidence

- Lab GitHub Actions: [Phase 0 workflow](https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/39113936471) — shared tests, Next.js build, Expo TypeScript check succeeded.
- Vercel Git-sourced **preview**: [Pilot URL](https://fitmacros-glass-experience-d01rajoz3.vercel.app) — deployment `dpl_EiqYivg91pLyc8WYewLFRR7J9Dmw` READY; external interactive browser smoke not confirmed.
- Production Vercel URL is still serving the old separate experiment. Do not assume automatic Git push-to-production integration is connected.
- Installed PWA, actual Expo native compile and real-device screenshots are **pending**.

## Source organization
- `apps/web` — public website, responsive app, PWA (upcoming implementation).
- `apps/mobile` — Expo/React Native presentation and native shells (upcoming implementation).
- `packages/design` — visual tokens, shared themes and motion rules.
- `packages/domain` — shared product semantics and pure functions.
- `packages/mock-data` — deterministic sample ledger and fixtures (upcoming).
- `docs/product` — product structure, feature inventory and evidence gates.
- `.agents/skills` — focused process/quality instructions.

## Development commands

```bash
npm test
npm run check
```

These now verify the shared domain and theme contracts and an isolated Next.js/Expo technical pilot. The complete web/mobile application and installed PWA/native builds are **not yet implemented or verified**.

## Publication
The separate Vercel project `fitmacros-glass-experience-lab` already exists. Do not redeploy its old visual design as accepted. A single Git-source preview deployment succeeded, but automatic Git-connected production deployment is not verified. Keep the existing public site until a coherent build replaces it. No production service configuration should be copied here.

## Authoritative product planning
Read these in order before beginning application implementation:
1. [Read-only source audit](docs/product/01_SOURCE_AUDIT.md)
2. [Detailed feature-parity inventory](docs/product/02_FEATURE_INVENTORY.md)
3. [Product Requirements Document](docs/product/03_PRODUCT_REQUIREMENTS.md)
4. [Minimal, Fluid & Premium UX specification](docs/product/04_UX_EXPERIENCE_SPECIFICATION.md)
5. [Technical architecture](docs/product/05_TECHNICAL_ARCHITECTURE.md)
6. [Phased implementation master plan](docs/product/06_IMPLEMENTATION_MASTER_PLAN.md)
7. [Decisions and evidence gates](docs/product/07_DECISIONS_AND_GATES.md)

**Planning baseline committed 2026-10-18.** These documents describe a target experience, not implemented site/mobile features. Lab-only domain-contract tests passing do not mean preview production deployment or PWA/native builds are complete.

## Current Phase 1 implementation
- [Latest source](https://github.com/rkss25/fitmacros-glass-experience-lab/tree/main) has stable modal focus management, shared SearchField/SegmentedControl/ProgressRing, versioned mock data and bounded serving quantities.
- [Latest Vercel Phase 1 preview](https://fitmacros-glass-experience-q02jw2mb2.vercel.app) is Git-sourced from commit cf5869f06ddd3a96b4fcb2e50e2233695c8128e3. Deployment reported READY; interactive browser and real-device QA are still pending.
