---
name: git-main-vercel-release
description: "Use for every authorized Lab main commit, CI trace, deployment, smoke test or rollback."
---
# git-main-vercel-release

## Trigger
Use for every authorized Lab main commit, CI trace, deployment, smoke test or rollback.

## Prerequisites
Run in Lab repo main, clean worktree, latest remote HEAD and approved scope; Vercel team+project access must be proven.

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
