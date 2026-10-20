# Quality gates (evidence-driven)

Every gate has exactly PASS / FAIL / BLOCKED / NOT TESTED / NOT APPLICABLE and a command/log/screenshot/commit reference. **No author self-signoff substitutes for an independent review.**

| Gate | Phase 0 executable check | Phase 1+ extension |
| --- | --- | --- |
| Source roles & skills | `npm run agents:verify` | Agent CLI / read-only subagent invocation transcript |
| Regression tests | `npm test` with negative cases | Domain/integration/UI action tests |
| Git/code hygiene | `npm run audit`, `npm run release:preflight` | ESLint, TypeScript, import boundaries, touched-scope zero new warnings |
| Web output | NOT APPLICABLE (no app) | Expo web export, direct deep-link load, Playwright e2e+visual |
| Adaptive visual/accessibility | NOT APPLICABLE | Mobile/desktop viewport screenshots, focus, keyboard, VoiceOver/TalkBack, touch and contrast, reduced motion |
| Native runtime | NOT APPLICABLE | Actual iOS/Android simulator/device logs and Maestro or equivalent; otherwise NOT TESTED |
| Firebase/data/security | NOT APPLICABLE | Emulator deny/allow owner scopes, offline replay and date-effective target tests |
| Cost/performance | NOT APPLICABLE | Actual bundle, startup, render, reads/writes, cache and retry baselines |
| Direct-main commit | GitHub commit + fast-forward HEAD check | SHA lease/race safety; never force-push |
| CI | GitHub run for exact SHA | Required jobs pass |
| Deployment | NOT APPLICABLE without app; scope 403 | Exact SHA Vercel READY + Git link/branch + deep-link GET and rendered Playwright proof |

Phase 0 prepush: `npm run validate`, `node scripts/audit-repository.mjs`, clean source and remote HEAD compare. GitHub Actions on push **cannot block the commit already made**. When web publishing begins configure external protected Vercel deployment checks or a staged CI deployment; a smoke-test failure blocks calling a release complete and triggers rollback/fix.

Maker must record what it ran; QA reviews logs/builds/screens independently. One person sequentially filling roles is labelled sequential review, not an independent agent sign-off. Every regression includes a minimal test; runtime evidence belongs to the actual platform tested.
