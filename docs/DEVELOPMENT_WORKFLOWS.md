# Lab development workflows — both retained

**Selection confirmed 20 October 2026.** The two working procedures are inherited from read-only `rkss25/fitmacros-prod`. **A — ChatGPT Direct GitHub is the current default.** **B — Codex Local GitHub-Connected Repo** is available, especially for native iOS/Android and harder debugging that benefits from Codex/local tools. Select at task start and switch intentionally when necessary; do not switch silently during a delivery.

## A — ChatGPT Direct GitHub (ACTIVE)

1. Pin live Lab `main` SHA/tree, read every full affected file from that same SHA; confirm scope, owner/callers, product contracts and protected prod resources.
2. Prepare full updated-file blobs, an isolated candidate tree on that pinned base, and **one detached candidate commit**. `main` must remain unchanged during development and validation.
3. Verify candidate scope, correctness, generated-agent mirrors, tests/typecheck/build as available, actual functional workflows and **rendered phone/desktop UX quality** before publication. Label missing runtime/browser/native checks NOT TESTED/BLOCKED. Correct failed candidates **off-main**.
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
- One fully implemented, validated, visually reviewed delivery **before** publication; no looping through half-finished `main` commits.
- Preserve 8 agents, 17 canonical skills, 7 product specs and mirrored `.claude` adapters.
- Source-only tests/CI do not establish acceptable UI. Foodnoms-inspired clean functional UX and a substantial genuine USDA catalog supporting all 37 nutrients remain the **open** product milestone.
- No invented nutrients/barcodes, missing-vs-zero conflation, silent workflow switches, destructive Git operations or third workaround workflow.
- Vercel is a deployment target, not the local coding environment required by B.

**Current selection: A** for establishing the Lab application. Use B later for suitable native work or tough debugging when deliberately selected.
