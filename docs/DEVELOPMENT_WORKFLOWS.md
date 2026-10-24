# Development Workflows — Glass Experience Lab

**ACTIVE:** `WORKFLOW_A_STRICT_DIRECT_MAIN`. The user has selected ONE workflow. This document is subordinate to [the constitution](ACTIVE_ENGINEERING_CONTRACT.md) and explicit current user instructions.

## Workflow A — ChatGPT ↔ GitHub `main`
1. Read the current `rkss25/fitmacros-glass-experience-lab` `main` SHA and exact Git tree. Do not touch `fitmacros-prod`.
2. Prepare changes in ChatGPT's local working copy. The established GitHub Direct path, as used by `fitmacros-prod`, is valid for this SAME workflow: fetch complete affected source at pinned SHA, build final blobs and tree off-`main`, validate source locally in the ChatGPT working process, then perform a single guarded ref update.
3. Search before adding owners. Implement ALL and ONLY approved changes, inspect equivalent consumers, and preserve unrelated code/design/domain behavior.
4. Run all available required validation before publication. Do not invent a PASS for unrun npm, browser, native, device, provider, or user visual gates. A genuine critical blocker stops publication.
5. Examine the complete changed-file manifest and final tree; verify no unintended paths and no dirty or concurrent GitHub changes.
6. Create ONE commit object with the pinned commit as its sole parent, then re-read live `main`. Advance `main` exactly once, only by guarded non-force fast-forward when its SHA is unchanged.
7. Verify published GitHub SHA, Actions and existing Vercel Git-linked deployment at the identical SHA. User visual acceptance remains pending until the user explicitly approves.

## Prohibited deviations
NO Vercel Sandbox, cloud coding VM, temporary development snapshots, new development project, alternative preview deployment, feature branch, PR, extra main commits, unguarded `update_file` sequence, force-push, Codex/workflow substitution or production repository writes. Do not require a conventional clone when the established connected GitHub Direct transaction already provides pinned source and exact tree control. Equally, never claim full local repository tests passed when only GitHub-source assertions were possible.

## Scope-specific validation
Governance-only: check 8 role/17 skill inventory, exact `.agents`/`.claude` mirrors, active authority and negative conflict scanner, links/frontmatter, and audit inventory. Code changes: also typecheck, lint, unit/app tests, USDA/data checks, web export, and appropriate rendered desktop/mobile cases. Report every skipped/unavailable gate, CI state, deployment state and user review independently.

## Failure and concurrency
If `main` changes, stop and reconcile against its new tree; do not publish the stale candidate. If a mandatory check fails, correct the candidate without touching main. A failure does NOT authorize a different workflow or the weakening of validation. Never claim a detached object is a published commit. Do not use a branch merely to run CI.
