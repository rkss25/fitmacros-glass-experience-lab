---
name: repo-audit-and-cleanup
description: "Use before repo restructuring, instruction cleanup, dependency removal or any deletion."
---

# Canonical repo-audit-and-cleanup skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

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
