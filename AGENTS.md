# fitmacros Lab — engineering entry contract

**Mode:** Phase 0 foundation is authorized; later app phases require the scoped milestone ticket. Operate only in `rkss25/fitmacros-glass-experience-lab` on `main`. `fitmacros-prod` is READ-ONLY reference. Never connect previews to live users, production Firebase, billing or ads.

## Source of truth and startup
1. Fetch real Lab `origin/main`, record SHA, inspect status and [docs/CURRENT_STATE.md](docs/CURRENT_STATE.md).
2. Read [docs/PRODUCT_CONTRACT.md](docs/PRODUCT_CONTRACT.md), then only applicable original seven product specs. User's latest explicit authorized request supersedes stale **execution** prohibitions, not product contracts.
3. Start from [docs/HANDOFF.md](docs/HANDOFF.md), select one ticket and route skills below. Product decisions in specs supersede opinions in skills.
4. Use [docs/QUALITY_GATES.md](docs/QUALITY_GATES.md). Missing runtime or deployment evidence is NOT TESTED/BLOCKED, never PASS.
5. Report SHA, CI, URL/evidence, changed paths, unresolved gates; Release Engineer alone pushes Lab main for a delivery.

## Team and executor
Canonical eight role contracts: `.agents/agents/*.md`. Canonical workflows: `.agents/skills/*/SKILL.md`. Generated Claude Code adapters: `.claude/agents/` and `.claude/skills/`; run `npm run agents:sync`, then `npm run agents:verify`. Delegate in Claude Code if installed and permitted; ChatGPT/GitHub must use an **explicit sequential-role fallback** rather than claiming eight actual workers. No fabricated cross-review or agent sign-off.

## Routing
- Plan, audit, cleanup: `repo-audit-and-cleanup`, `project-memory-and-handoff`, `architecture-and-typescript`.
- Design/implementation: `apple-hig-ux`, `design-system-and-visual-craft`, `adaptive-cross-platform-ui`; for identity `auth-and-onboarding-flows`, for food `nutrition-and-food-logging`.
- Backend/catalog: `firebase-sync-security`, `food-catalog-and-ai-boundaries`, `native-integrations`.
- Review and release: `visual-accessibility-functional-qa`, `performance-cost-and-reliability`, `git-main-vercel-release`; failures `incident-debug-and-recovery`.
- Only explicit artwork tasks: `icon-system-design`; optional native material questions: `liquid-glass`.

## Non-negotiable implementation boundaries
One Expo Router + React Native TypeScript app is the target, **not yet installed in Phase 0**. Keep routes thin; pure domain contracts, ports/adapters and cross-platform task parity. No generated background art, decorative dashboards, indiscriminate glass or reusing production UI. Design ordinary details independently; obtain approvals only for changed locked behavior, cost obligations, irreversible data/security operations or documented conflicts.

All signed-in Free/Premium records are cloud-backed; offline work must be safe. Precisely 37 nutrient metrics, with unknown distinct from zero. Weekly *goal pace* does not restrict weight observations; applied targets are date-effective and immutable historically. Normal food search is local curated USDA then online curated USDA, never AI. Barcode: local indexed hits, shared online index, Open Food Facts on miss, manual fallback; no generative AI. AI only explicit Photo/Text/Voice assisted logging. HealthKit/Health Connect read-only for approved Burn calibration signals + weight observations. Consult original specs for details.

## Release protocol
Inspect → contract → isolated build → self-test → independent QA → single guarded fast-forward main commit → trace Actions + exact Vercel project/deployment → accurate handoff. Do not force-push. Direct-main CI runs *after* push and cannot protect it by itself: prepush checks and optional Vercel deployment checks are required. Never claim browser, iOS, Android or Vercel checks that did not run.
