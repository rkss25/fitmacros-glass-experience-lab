---
name: fitmacros-incremental-delivery
description: "Safe scoped implementation and evidence prerequisite for the two existing unchanged GitHub workflows."
---

# Coherent implementation and delivery

## Authority and provenance

Read AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md and docs/ACTIVE_ENGINEERING_CONTRACT.md first. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical only where it conflicts. Workflow A is the default and Workflow B requires explicit user selection; preserve both exact upstream skills.

## Trigger

After scope and ownership are established, for an authorized implementation, test or documentation correction.

## Prerequisites

Read docs/ACTIVE_ENGINEERING_CONTRACT.md, docs/DEVELOPMENT_WORKFLOWS.md, docs/QUALITY_GATES.md and the selected upstream skill: github-direct-main-delivery by default (A), github-connected-local-delivery only on explicit user request (B).

## Procedure

1. Pin latest main for Workflow A; inspect actual local checkout and origin for explicitly selected Workflow B.
2. Design a minimal change with identified consumer impact, rollback path and appropriate meaningful regression tests. Preserve features and source authority.
3. Build one complete candidate; avoid incremental edits to main or accumulating multiple speculative visual implementation paths.
4. Run every available relevant source gate and review the full diff. Mark gates NOT TESTED when the execution environment is unavailable and block publication for known mandatory failures.
5. For A, create blobs/tree and one detached commit, recheck main, update once using guarded non-force semantics, and verify exact resulting SHA. For B, follow the unchanged local-Git skill. Never automatically switch.
6. Update the relevant docs/CURRENT_STATE.md, docs/HANDOFF.md and design/owner or decision records when their source truth changes.

## Output

Exact changes, confirmed source/gate results, remaining defects and published SHA or blocked-candidate reference.

## Acceptance

One traceable authorized delivery, no production or Vercel deployment, no false native or user acceptance claims.

## Recovery

On mandatory failure, leave main untouched; investigate and repair candidate. On a moved head, rebuild against newer validated state.

## Anti-pattern

Creating a new release workflow or GitHub Actions, PR/branch for default A, force-update, auto-B fallback or source-only claims of finished native UX.

## Example

A documentation/skill change is committed only after its complete candidate is compared to the pinned base and all available governance/source checks are reviewed.
