---
name: repo-audit-and-cleanup
description: "Use before repo restructuring, instruction cleanup, dependency removal or any deletion."
---
# repo-audit-and-cleanup

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA** means exactly two public modal primitives and one camera exception in the next implementation. Find legacy OverlaySheet presentation flags and independent LoggingModal/manager/menu hosts, retire duplicate geometry after migrating callers, preserve working state and history. Documentation changes alone do not count as migration. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` for scoped UI tasks. **WORKFLOW_A_STRICT_DIRECT_MAIN** active, current change docs-only.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Read `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion changes. Preserve one shared platform material owner, canonical source docs, 8 agents/17 skills and exact generated adapters; historical bottom blur reports are superseded. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays the active delivery policy and all untested native behavior remains NOT TESTED.

## Trigger
Use before repo restructuring, instruction cleanup, dependency removal or any deletion.

## Prerequisites
Inspect latest main SHA and dirty state; require a recoverable original Git commit.

## Procedure
1. Run `npm run audit` for tracked inventory; enumerate source/docs/skills/deps and cross-references.
2. Classify each path KEEP/REWRITE/ARCHIVE/DELETE with blast radius and owner; create `docs/CLEANUP_LEDGER.md`.
3. Only remove demonstrably obsolete paths; inspect `git diff --name-status <baseline>..HEAD` and run `npm run agents:verify`.

## Output
Inventory, decision ledger, exact deletion manifest, rollback commit and owner signoff.

## Acceptance
No product spec lost, no broken links, no untracked destructive surprises; diff explicitly reviewed.

## Recovery
Restore original file from baseline Git object; re-evaluate references; rerun validation.

## Anti-pattern
Never use blanket `rm -rf` of unknown trees or assume rejected styling means rejected domain rules.

## Example
Retire duplicate `ux-quality-gate` only after its checks appear in independent QA.
