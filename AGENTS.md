# fitmacros Glass Experience Lab — Agent Entry Point

**Workflow A execution authority:** [the unchanged `github-direct-main-delivery` skill](.agents/skills/github-direct-main-delivery/SKILL.md), copied byte-for-byte from `rkss25/fitmacros-prod`. [Active Engineering Constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md) governs Lab-specific boundaries; the user's current explicit scope comes first. `WORKFLOW_A_STRICT_DIRECT_MAIN` is an alias for **ChatGPT Direct GitHub**, not a separate procedure. Do not follow older "LATEST"/"ACTIVE" banners or conflicting task instructions in dated documents.

## Mandatory startup
1. Pin the live GitHub `rkss25/fitmacros-glass-experience-lab` `main` commit and tree; inspect actual source at that exact revision.
2. Read [the constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md), [workflow](docs/DEVELOPMENT_WORKFLOWS.md), and current user ticket. Read only topic-specific locked contracts applicable to the ticket.
3. Route through `.agents/agents/01-orchestrator.md`; activate focused canonical skills. For any Workflow A publication, read `.agents/skills/github-direct-main-delivery/SKILL.md` and its three prerequisites. Identify shared owner, affected consumers, permitted files and protected boundaries before modification.
4. Keep `fitmacros-prod` read-only. Do not create Vercel Sandbox, branch, PR, alternate environment or multiple updates to `main`. A detached candidate commit (not a published commit) IS required by canonical Workflow A.
5. Implement the authorized scope with complete files at pinned SHA; run available proportionate validation, report unrun tests honestly, check the exact candidate tree/commit and perform ONE guarded non-force update to `main` using the canonical skill. CI/deploy/user review are separate.

## Canonical role routing
- `01-orchestrator`: scope, precedence and sequencing
- `02-experience`: user tasks, content and ergonomics
- `03-design-system`: shared visual and touch behavior, tokens, typography
- `04-cross-platform`: web/PWA/native boundaries and rendering
- `05-domain-data`: nutrition truth and data semantics, advisory unless authorized
- `06-backend-security`: protected integrations/security, advisory unless authorized
- `07-independent-qa`: negative cases, honest validation and regressions
- `08-repository-release`: exact tree, guarded `main` publication and deployment truth

The 19 focused skills under `.agents/skills` are the ONLY canonical ChatGPT agent skills. The previous competing release skill is retired, replaced by the exact upstream `github-direct-main-delivery` skill and its two minimal Lab prerequisites. The 8 roles remain under `.agents/agents`. There is NO `.claude` mirror or sync command. Run `npm run agents:verify` when executable.

## Active topic references (only when relevant)
- [Current interaction and theme authority](docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md)
- [24 October bounded correction scope](docs/OCT24_CONTROLLED_CORRECTIONS.md)
- [Compatible approved glass and meal behaviors](docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md)
- [Modal presentation taxonomy](docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md)
- [Product specification](docs/PRODUCT_CONTRACT.md)

The existing dated documents, session learnings, rejected attempts, prior statuses and handoffs remain historical evidence. They cannot independently authorize implementation, override the constitution or claim user visual acceptance.

## Release rule
One pinned source, one scope, Git blobs and candidate tree, one detached candidate commit, compare and validate, concurrency recheck, then ONE guarded non-force fast-forward of `main`; verify GitHub Actions and Vercel at the exact published SHA. Unexecuted tests are NOT TESTED. Never replace the user visual decision with build success.
