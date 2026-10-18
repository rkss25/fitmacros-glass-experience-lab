# FitMacros — Reimagined Experience Lab

**Status: Foundation checkpoint (NOT a complete app yet).**

Separate from protected production `rkss25/fitmacros-prod`. Our target is a full, color-rich, Minimal/Fluid/Premium demonstration of the public website, authentication, onboarding, authenticated flows, installed PWA, and eventually native iOS/Android shells, using mock data throughout.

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

These currently verify the foundation contract, not app screens. The web and mobile experiences are **not yet implemented or installed**.

## Publication
The separate Vercel project `fitmacros-glass-experience-lab` already exists. Do not redeploy its old visual design as accepted. Connect this repository to Vercel as a separate action only once a complete buildable web experience and verified output configuration exist. No production service configuration should be copied here.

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
