# FitMacros — Reimagined Experience Lab

**Status: Foundation checkpoint (NOT a complete app yet).**

Separate from protected production \`rkss25/fitmacros-prod\`. Our target is a full, color-rich, Minimal/Fluid/Premium demonstration of the public website, authentication, onboarding, authenticated flows, installed PWA, and eventually native iOS/Android shells, using mock data throughout.

## Source organization
- \`apps/web\` — public website, responsive app, PWA (upcoming implementation).
- \`apps/mobile\` — Expo/React Native presentation and native shells (upcoming implementation).
- \`packages/design\` — visual tokens, shared themes and motion rules.
- \`packages/domain\` — shared product semantics and pure functions.
- \`packages/mock-data\` — deterministic sample ledger and fixtures (upcoming).
- \`docs/product\` — product structure, feature inventory and evidence gates.
- \`.agents/skills\` — focused process/quality instructions.

## Development commands

\`\`\`bash
npm test
npm run check
\`\`\`

These currently verify the foundation contract, not app screens. The web and mobile experiences are **not yet implemented or installed**.

## Publication
The separate Vercel project \`fitmacros-glass-experience-lab\` already exists. Do not redeploy its old visual design as accepted. Connect this repository to Vercel as a separate action only once a complete buildable web experience and verified output configuration exist. No production service configuration should be copied here.
