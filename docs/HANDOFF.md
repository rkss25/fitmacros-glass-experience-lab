# fitmacros Lab — Phase 0 handoff (20 October 2026)

**Read this first**, then `AGENTS.md`, `docs/PRODUCT_CONTRACT.md` and affected original specs. Repo `rkss25/fitmacros-glass-experience-lab`, target main; read **live** HEAD with `git rev-parse HEAD` or GitHub branch API. Baseline checked before task: `17940615e2425f2c60b471639e983308f608667b`. Reference-only prod HEAD: `86d83e80d25dc0d50a86540606d21b313c5ad6b9`.

## Current phase and delivery
Phase 0 foundation source, generated Claude adapters and gated scripts are committed by the authorized execution step. No `app/` or `src/` is present; this does NOT constitute Expo/web/native/UI product delivery. All seven product specs are retained unchanged. See [cleanup ledger](CLEANUP_LEDGER.md). Latest release SHA cannot be embedded within its own commit: query Git HEAD and associate actual Actions run.

## Run / review
```sh
npm run agents:verify
npm test
npm run validate
npm run audit
npm run release:preflight    # local git checkout of Lab main with origin and network
```
Adapter sync command: `npm run agents:sync`; CI rejects manually edited mirrors. In Claude Code, invoke `fitmacros-02-experience` read-only and ask it to report the current UX/flow contract; capture transcript. If Claude is unavailable, mark subagent runtime NOT TESTED and follow sequential-role fallback in AGENTS.md.

## Release and open gates
- GitHub: record **actual commit SHA** and Actions validate/verify-deploy result, not merely workflow files.
- Vercel: project ID `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE`, team ID `team_xPcMj8sbulV4LPuyj942YEro`; list accessible but scoped GET /deployments gives 403. No verified Git link, team rights, build/output mode or attributed Lab deployment. Do not route to production.
- Expo compatibility, Playwright screenshots, native device, Firebase emulators: NOT TESTED/NOT APPLICABLE Phase 0.

## Next actionable ticket (Phase 1)
1. Verify Claude runner read-only delegation and Vercel team scope (without publishing).
2. Bootstrap minimal Expo Router with strict TypeScript and lockfile; run `expo install --check` and a static web export/deep-link spike; evaluate approved Skia/Victory direction before chart adoption.
3. Write one auth → verified-email onboarding → food-log flow contract and implement connected, typed, fixture-backed screens; **no production backend writes**.
4. Independent browser, accessibility and native gated evidence; trace Lab SHA/Actions/Vercel only after authorization and verified linkage.

Keep `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, and this file short and factual. Never relabel a planned feature or simulated sign-off as implemented.
