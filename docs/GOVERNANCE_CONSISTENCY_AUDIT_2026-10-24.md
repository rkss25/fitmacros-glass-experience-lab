# Governance Consistency Audit — 2026-10-24

## Starting evidence
Lab GitHub `main` commit `2ff11f71a46b7759d03a26863e693193396db07f`; base tree `210ae604398940c5f165f8645049de2de5c68b7e`. Inventory: 8 canonical roles, 17 canonical skills, with byte-identical `.claude` copies at baseline.

## Confirmed root causes
1. `AGENTS.md`, `docs/DEVELOPMENT_WORKFLOWS.md`, `docs/HANDOFF.md`, and `docs/QUALITY_GATES.md` had years-of-session-style layered "LATEST"/"ACTIVE"/"HISTORICAL" preambles, including mutually incompatible old authorizations and UI instructions. Resolve by replacing ACTIVE entrypoints, not prepending yet another banner.
2. Roles/skills repeated old policy preambles ahead of their stable role-specific content. Canonical source and adapters matched byte-for-byte, so duplication of **authority wording**, not adapter divergence, caused drift.
3. `scripts/verify-workflow-contract.mjs` previously verified positive phrases but not contradictory instructions. Replace with an executable negative-check authority, structural and mirror gate.
4. Earlier GitHub release errors confused missing `git clone` capability with unusable GitHub Direct workflow. Use existing connected GitHub transaction as demonstrated by production repo, and distinguish source-only validation from unrun local npm tests.

## Scope of this cleanup
Governance/documentation/agent orchestration and static policy validator only. No app screens, material rendering, Brain/domain calculation, store, provider, production or dependencies. Existing dated design notes remain historical evidence; UI design approval is not issued by this change.

## Acceptance checks
- One root and one active constitution; every canonical role/skill routes to it.
- No role/skill retains stacked dated directive preambles or divergent `.claude` text.
- Current workflow says ONE guarded, non-force direct-main commit; no Vercel Sandbox or branch/PR.
- Negative semantic checks catch reintroduced active-workflow drift, duplicate agent source and contradictory top-of-file instruction banners.
- Ordinary app tests, browser QA, native and user visual acceptance are distinct and not inferred from governance checks.

## 25 October 2026 — canonical workflow recovery

Explicit user instruction: Workflow A is **ChatGPT Direct GitHub**. Copy the upstream prod `github-direct-main-delivery/SKILL.md` unchanged, not a locally rewritten variant or a mandatory `git clone` procedure. Source verified from `fitmacros-prod` main `86d83e80d25dc0d50a86540606d21b313c5ad6b9`; upstream Git blob SHA `e263f21eb5a1d83814d8f521f7df4a473f70558b`, to be enforced by the Lab validator.

Remove all 25 duplicate `.claude` files, retired release skill `git-main-vercel-release`, and obsolete `scripts/sync-agent-adapters.mjs`. Preserve 8 specialist roles and 16 unrelated original skills; add the copied authoritative Workflow A skill and two small Lab-specific prerequisite skills at the exact paths required by the upstream skill. Supply the required `docs/dev-rule/engineering-constitution.md` pointer to the existing Lab constitution. No production Modernization Preview architecture is imported.

Workflow A source-level validation may be performed through GitHub connector Git objects; do not call it executable local testing. Native/mac Workflow B is user-invoked only. No application source files should change.
