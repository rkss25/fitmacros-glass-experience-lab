# Lab development workflows — both retained

**Selection confirmed 20 October 2026.** The two working procedures are inherited from read-only `rkss25/fitmacros-prod`. **A — ChatGPT Direct GitHub is the current default.** **B — Codex Local GitHub-Connected Repo** is available, especially for native iOS/Android and harder debugging that benefits from Codex/local tools. Select at task start and switch intentionally when necessary; do not switch silently during a delivery.

## A — ChatGPT Direct GitHub (ACTIVE)

1. Pin live Lab `main` SHA/tree, read every full affected file from that same SHA; confirm scope, owner/callers, product contracts and protected prod resources.
2. Prepare full updated-file blobs, an isolated candidate tree on that pinned base, and **one detached candidate commit**. `main` must remain unchanged during development and validation.
3. Validate the full candidate before publishing a **Lab preview**: changed-file scope, agent mirrors, functional flows, tests/typecheck/build, real desktop/mobile browser smoke, obvious broken layouts and touched-scope console/accessibility. Correct critical candidate faults **off-main**. Label unrun native/device gates NOT TESTED. **Subjective aesthetic acceptance belongs to the user reviewing the deployed Lab**, not to tests or the maker.
4. Compare exact candidate vs base: one commit ahead, zero behind, only approved paths, no missing accepted behavior/secrets/unrelated code or generated output.
5. Immediately recheck live `main`. If moved, stop/rebase the *work* on new source after inspection; never force-update or discard concurrent changes.
6. Release Engineer performs **exactly one non-force fast-forward** of `main` to the complete validated candidate. No incremental per-file commits or repair/build-trigger commits.
7. Confirm published `main` SHA, GitHub Actions and the exact Lab Vercel Git project/deployment SHA, with honest independent visual/device evidence.

**A works entirely through ChatGPT + GitHub APIs**. It does **not** require a local clone, Codex, ChatGPT Work or Vercel sandbox. Testing environments are supplementary, not an alternative release workflow.

## B — Codex Local GitHub-Connected Repo (AVAILABLE)

1. In a **real, authenticated local checkout**, inspect repository root, branch, working-tree status, local HEAD and remote. Fetch `origin/main` and compare; preserve valid tracked/untracked user work.
2. Fast-forward local `main` only when safe. If divergence or other local changes exist, reconcile deliberately; no destructive `reset --hard`, `clean`, silent stash/rebase/merge or force-push.
3. Identify canonical owners and consumers, then implement the complete approved change locally. Use Xcode/Android Studio, emulators/devices and Codex tooling where needed.
4. Run actual local source, type/lint, test/build, functional/browser, visual/accessibility and native/device checks as applicable; fix before commit.
5. Review complete local diff, excluding unrelated changes, artifacts and secrets. Make **one coherent commit**.
6. Recheck `origin/main`, stop on conflicts, then perform **one normal non-force `git push origin main`** if safe.
7. Verify published SHA, Actions, Lab Vercel deployment and native/device evidence; clearly report any untested gates.

## Common non-negotiables

- The current Lab `main` is source of truth, never rejected branches or unfinished sandbox drafts. Production repo/data are READ-ONLY.
- Release **one complete functionally validated screen-scoped Lab revision** per review cycle, never incomplete main commits. The user visually evaluates the deployed version afterward; do not label it accepted until they explicitly approve it.
- Preserve 8 agents, 17 canonical skills, 7 product specs and mirrored `.claude` adapters.
- Source-only tests/CI do not establish acceptable UI. Foodnoms-inspired clean functional UX and a substantial genuine USDA catalog supporting all 37 nutrients remain the **open** product milestone.
- No invented nutrients/barcodes, missing-vs-zero conflation, silent workflow switches, destructive Git operations or third workaround workflow.
- Vercel is a deployment target, not the local coding environment required by B.

**Current selection: A** for one-screen-at-a-time Food Log revision. Use B later for native work or difficult bugs when deliberately selected.

## 20 October learnings — preserve the working process
- **Successful:** pin latest source, prepare complete detached candidate in GitHub, validate, non-force fast-forward once, verify GitHub Actions and exact Vercel SHA. Genuine USDA dataset import with 37-key null-safe catalog, Expo type/lint/build checks and 14/14 desktop/mobile browser tests passed.
- **Failed:** ad hoc workflow switches to a mandatory local Git clone or ChatGPT Work; assuming a Vercel sandbox is Workflow B; publishing incomplete edits; repeated screenshot extraction/tooling loops; calling green tests or deployment proof of aesthetic acceptance; stale documentation claiming only five USDA foods or an obsolete Vercel project ID.
- **Next loop:** study current Foodnoms and the live fitmacros Food Log → implement the **diary screen only** → run actual browser/functional/accessibility checks → one guarded Lab publish → user visually reviews → record approved/rejected items → revise that screen or proceed to Food Log search/serving. No speculative entire-app redesign.
- Use ordinary Playwright screenshot/CI evidence without custom transport loops. For React Navigation/Expo Router duplicate hidden elements, diagnose route lifecycle rather than blindly weakening tests.
- **PREVIEW READY ≠ VISUAL ACCEPTED.** Do not block functional Lab delivery indefinitely chasing subjective self-approval, but never ship material function or accessibility breaks. Production readiness remains a separate gate. Read [Session learnings](SESSION_LEARNINGS_2026-10-20.md) and [Handoff](HANDOFF.md).
