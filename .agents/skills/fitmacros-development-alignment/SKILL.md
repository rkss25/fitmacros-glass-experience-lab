---
name: fitmacros-development-alignment
description: Shared Lab prerequisite for both exact-copied upstream GitHub workflows; reconcile source and architecture without importing production Preview rules.
---

# Glass Lab development alignment

## Trigger
Before any implementation, bug fix, architecture or governance change. This shared prerequisite serves both unchanged canonical workflows and is NOT another release method.

## Prerequisites
Read `docs/dev-rule/engineering-constitution.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `AGENTS.md` and the explicit user ticket. Pin live Glass Lab `main`.

## Procedure
1. Identify repository, base SHA, approved scope and protected areas.
2. Declare responsibility, canonical owner, relevant consumers, any equivalent implementations, architectural layer and migration obligation.
3. Search-before-create; favor single responsibility-based shared ownership with migrated in-scope consumers.
4. Preserve Lab UI contracts, product/domain and data semantics; do not copy production-only Modernization Preview constraints.
5. Distinguish SOURCE CHECK, EXECUTED TEST, CI, DEPLOYMENT, NATIVE, USER REVIEW statuses; unrun tests are NOT TESTED.
6. Route publication to exactly one explicitly selected canonical skill: `../github-direct-main-delivery/SKILL.md` by default (A), or `../github-connected-local-delivery/SKILL.md` only if the user selected B. Never switch automatically.

## Output
Pinned baseline, ownership matrix, exact bounded paths and validation plan.

## Acceptance
No competing source owner, speculative feature change, false evidence claim or workflow change.

## Recovery
Stop if live `main` changes; inspect/reconcile newer valid work and rebuild from its source.

## Anti-pattern
No shell Git clone prerequisite for Workflow A, Vercel Sandbox, PR, branch, production migration rule, force push or automatic Workflow B fallback. Explicitly selected B follows its own local Git checkout requirements.

## Example
A governance change identifies its validators and consumers, changes only those paths, verifies candidate diff, then follows the user-selected canonical workflow (A by default, B only by explicit request).
