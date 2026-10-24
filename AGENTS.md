# fitmacros Glass Experience Lab — Agent Entry Point

**Single authority:** [Active Engineering Constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md). Follow the current user's explicit scope first. `WORKFLOW_A_STRICT_DIRECT_MAIN` is the exclusive delivery workflow. Do not follow older "LATEST"/"ACTIVE" banners or conflicting task instructions in dated documents.

## Mandatory startup
1. Pin the live GitHub `rkss25/fitmacros-glass-experience-lab` `main` commit and tree; inspect actual source at that exact revision.
2. Read [the constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md), [workflow](docs/DEVELOPMENT_WORKFLOWS.md), and current user ticket. Read only topic-specific locked contracts applicable to the ticket.
3. Route through `.agents/agents/01-orchestrator.md`; activate focused canonical skills. Identify shared owner, affected consumers, permitted files and protected boundaries before modification.
4. Keep `fitmacros-prod` read-only. Do not create Vercel Sandbox, branch, PR, alternate environment or intermediate commit.
5. Implement and test the authorized scope; check mirrors, instruction consistency and exact changed-tree integrity; make one guarded non-force direct-`main` commit when gates permit. CI/deploy/user review are separate.

## Canonical role routing
- `01-orchestrator`: scope, precedence and sequencing
- `02-experience`: user tasks, content and ergonomics
- `03-design-system`: shared visual and touch behavior, tokens, typography
- `04-cross-platform`: web/PWA/native boundaries and rendering
- `05-domain-data`: nutrition truth and data semantics, advisory unless authorized
- `06-backend-security`: protected integrations/security, advisory unless authorized
- `07-independent-qa`: negative cases, honest validation and regressions
- `08-repository-release`: exact tree, guarded `main` publication and deployment truth

The 17 focused skills under `.agents/skills` own implementation-specific techniques, never scope or workflow overrides. `.claude` is a generated mirror. Run `npm run agents:sync` then `npm run agents:verify` after editing canonical role/skill files.

## Active topic references (only when relevant)
- [Current interaction and theme authority](docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md)
- [24 October bounded correction scope](docs/OCT24_CONTROLLED_CORRECTIONS.md)
- [Compatible approved glass and meal behaviors](docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md)
- [Modal presentation taxonomy](docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md)
- [Product specification](docs/PRODUCT_CONTRACT.md)

The existing dated documents, session learnings, rejected attempts, prior statuses and handoffs remain historical evidence. They cannot independently authorize implementation, override the constitution or claim user visual acceptance.

## Release rule
One pinned source, one scope, one coherent validated candidate, one guarded non-force commit to `main`, then verify GitHub Actions and Vercel exact SHA. Unexecuted tests are NOT TESTED. Never replace the user visual decision with build success.
