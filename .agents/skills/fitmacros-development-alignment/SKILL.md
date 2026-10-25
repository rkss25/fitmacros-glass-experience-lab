---
name: fitmacros-development-alignment
description: Lab prerequisite for the canonical GitHub Direct delivery skill; reconcile source and architecture without importing fitmacros-prod Preview rules.
---

# Glass Lab development alignment

## Trigger
Before any implementation, bug fix, architecture or governance change. This is a prerequisite, NOT another release method.

## Prerequisites
Read `docs/dev-rule/engineering-constitution.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `AGENTS.md` and the explicit user ticket. Pin live Glass Lab `main`.

## Procedure
1. Identify repository, base SHA, approved scope and protected areas.
2. Declare responsibility, canonical owner, relevant consumers, any equivalent implementations, architectural layer and migration obligation.
3. Search-before-create; favor single responsibility-based shared ownership with migrated in-scope consumers.
4. Preserve Lab UI contracts, product/domain and data semantics; do not copy production-only Modernization Preview constraints.
5. Distinguish SOURCE CHECK, EXECUTED TEST, CI, DEPLOYMENT, NATIVE, USER REVIEW statuses; unrun tests are NOT TESTED.
6. Route any authorized publishing to the unchanged `../github-direct-main-delivery/SKILL.md`.

## Output
Pinned baseline, ownership matrix, exact bounded paths and validation plan.

## Acceptance
No competing source owner, speculative feature change, false evidence claim or workflow change.

## Recovery
Stop if live `main` changes; inspect/reconcile newer valid work and rebuild from its source.

## Anti-pattern
No shell Git clone prerequisite, Vercel Sandbox, PR, branch, production migration rule, force push or Workflow B fallback.

## Example
A governance change identifies its validators and consumers, changes only those paths, verifies candidate diff, then uses one guarded GitHub Direct main transaction.
