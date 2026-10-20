# fitmacros — Glass Experience Lab

**Status 20 October 2026:** Phase 0 engineering foundation; **no Expo app has been built in this repository yet**. The Lab, not `fitmacros-prod`, is the authorized development target. Live accounts, Firebase, billing, ads and production domains are out of scope.

## Start here
- [Agent contract](AGENTS.md) and [handoff](docs/HANDOFF.md)
- [Product contract index](docs/PRODUCT_CONTRACT.md) → seven preserved canonical specifications
- [Architecture](docs/ARCHITECTURE.md), [decisions](docs/DECISIONS.md), [quality gates](docs/QUALITY_GATES.md)
- [Cleanup ledger](docs/CLEANUP_LEDGER.md), [current state](docs/CURRENT_STATE.md)

## Local engineering foundation (Node 22+, git)
```sh
npm run agents:verify
npm run test
npm run audit
npm run agents:sync       # regenerate Claude Code adapters when editing canonical contracts
npm run release:preflight # on a clean checked-out main with origin configured
```

`npm run agents:verify` validates the eight roles, seventeen skills, exact generated adapters, doc links and forbidden stale Phase 0 assertions. `npm test` exercises validator failure paths. `npm run audit` inventories tracked files read-only. `npm run validate` runs all Phase 0 gates and, when an Expo app is introduced, requires its lint/type/test/web-export scripts rather than silently skipping them.

## How agents run
Run Claude Code from the repository root; use `/agents` or explicitly ask for the `fitmacros-02-experience` agent. Skills are exposed as `/apple-hig-ux` etc. Files in `.claude/` are generated mirrors of `.agents/`; CI rejects drift. When CLI/subagent invocation is unavailable, follow the sequential role handoff contract; these files are configuration, **not proof that agents were launched**.

## Deployment
Only the Vercel **fitmacros-glass-experience-lab** project is authorized. A project listing succeeded but scoped project/deployment inspection returned 403 on 20 October 2026. Do not publish or claim Git linkage until scope, Git repo/production branch, output mode, build and commit attribution are verified. `verify-deploy.yml` will require credentials and route evidence once real `app/` and `src/` exist.

Next milestone (not implemented yet): an integrated login → onboarding → food logging vertical slice with safe deterministic fixtures and real rendered QA on mobile + desktop web, followed by native evidence when available.
