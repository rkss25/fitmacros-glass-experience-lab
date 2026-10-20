---
name: git-main-vercel-release
description: "Use for every authorized Lab main commit, CI trace, deployment, smoke test or rollback."
---
# git-main-vercel-release

## Trigger
Use for every authorized Lab main commit, CI trace, deployment, smoke test or rollback.

## Select A or B before work

Read `docs/DEVELOPMENT_WORKFLOWS.md`. **A is active**: ChatGPT builds and validates one detached Git candidate, then updates `main` once by non-force fast-forward. **B is retained** for actual local Codex/Git native and difficult debug sessions: complete local validation, one commit and normal non-force push. Both have the same hard UX/QA gates. Do not silently switch workflows or publish fixes incrementally.

## Prerequisites
Workflow A: pin latest Lab remote HEAD; no local worktree required. Workflow B: inspect actual local Git worktree, remote and preserved changes. Both require approved scope, prepublication QA and verified Lab Vercel project.

## User-reviewed Lab preview publication
For the current screen-by-screen Food Log phase, release one complete, functionally tested, accessible **screen-scoped** candidate via active Workflow A. Perform critical desktop/mobile rendered smoke before the guarded main fast-forward; user visually accepts/rejects on the live Lab **after** deployment. Mark the release PREVIEW READY, not VISUAL ACCEPTED. Record separately: Vercel READY at exact SHA versus the deployment-verification GitHub Action result. No reactive half-finished main commits or changing execution workflow mid-task.

## Procedure
1. Run `npm run validate`, `npm run audit`, review `git diff` and `npm run release:preflight`.
2. Only Release Engineer fast-forward commits against latest remote with no `--force`; stop on head change.
3. Inspect GitHub Actions result for pushed SHA; validate exact Vercel team/project Git link and production branch.
4. Web app release requires attributed READY deployment, correct build output, direct routes and browser smoke; otherwise mark BLOCKED.
5. Record SHA, build/deployment URL and rollback strategy in handoff; never target fitmacros-prod.

## Output
Immutable commit+CI+Vercel evidence or explicit blocked reason.

## Acceptance
Correct branch and scope; deployment SHA provenance proven before calling shipped.

## Recovery
Use latest safe version restore/revert commit; never force-rewrite main; re-run checks.

## Anti-pattern
No Vercel project guesses, no bypassing prepush gates, no prod domain/service targeting.

## Example
403 inspecting `ronelkssanchez-9389s-projects` is access BLOCKED, not READY.
