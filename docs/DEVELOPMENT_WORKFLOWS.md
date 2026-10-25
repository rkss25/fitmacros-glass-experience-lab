# Glass Lab — Development Workflows

## Workflow A — ChatGPT Direct GitHub (DEFAULT)

**Single authoritative procedure:** [`.agents/skills/github-direct-main-delivery/SKILL.md`](../.agents/skills/github-direct-main-delivery/SKILL.md), copied byte-for-byte unchanged from `rkss25/fitmacros-prod`. The label `WORKFLOW_A_STRICT_DIRECT_MAIN` is a historical alias for this procedure, not an additional workflow. `fitmacros-prod` is always READ-ONLY here.

Read its prerequisite paths in order: [Lab engineering alignment](dev-rule/engineering-constitution.md), [development alignment skill](../.agents/skills/fitmacros-development-alignment/SKILL.md), and [incremental delivery skill](../.agents/skills/fitmacros-incremental-delivery/SKILL.md). These are Lab-specific scope and architecture prerequisites, NOT rewritten versions of the upstream GitHub delivery skill.

Follow **the original skill's complete 11-step transaction**: pin live GitHub `main`; declare authorized scope and owners; read full relevant source at the pinned SHA; produce complete updated files and Git blobs; perform available honest validation; build a Git candidate tree; create one detached candidate commit with pinned `main` as sole parent; compare candidate and inspect exact changes; recheck remote `main`; perform ONE guarded non-force fast-forward of `main`; verify published SHA, Actions and existing Git-linked Vercel deployment.

A shell-based `git clone`, `git push`, or laptop is NOT required. GitHub Direct is the established ChatGPT Workflow A. A detached candidate commit is not a published commit. CI/build/browser/native/user visual checks are distinct evidence classes. Unrun executable checks are NOT TESTED, not PASS; an actual known mandatory failure blocks publication.

**Prohibited:** branches, PRs, Vercel Sandbox/development VMs, alternate preview projects, multi-commit partial publications, file-by-file main edits, force pushes, stale source overwrite, unapproved application changes or prod writes.

## Workflow B — Local GitHub-Connected Repo (EXPLICIT OPT-IN)

**Single authoritative B procedure:** [`.agents/skills/github-connected-local-delivery/SKILL.md`](../.agents/skills/github-connected-local-delivery/SKILL.md), copied byte-for-byte unchanged from `rkss25/fitmacros-prod`. Read its same three prerequisite paths in order: [Lab engineering alignment](dev-rule/engineering-constitution.md), [development alignment skill](../.agents/skills/fitmacros-development-alignment/SKILL.md), and [incremental delivery skill](../.agents/skills/fitmacros-incremental-delivery/SKILL.md).

Only select B when the user explicitly requests local GitHub-connected development. Inspect the real local checkout, preserved tracked/untracked work and live `origin/main`, implement and test locally, review the complete diff and perform one safe normal non-force push. B is often useful for native/device work but is not restricted to it. **NEVER switch to B automatically** because A's GitHub connector, tests or environment encounter a problem. The upstream B skill controls its own execution; no alternative local procedure is authorized.

## Agent routing

Root `AGENTS.md` routes the 8 canonical roles and 20 focused skills under `.agents/`. There is NO `.claude/` mirror or `agents:sync` generation step. Existing validation commands `npm run agents:verify` and `npm run workflow:verify` enforce the canonical source when an executable Node environment exists. Both copied upstream A/B skills are canonical for their respective selected workflows. No third release skill is permitted.
