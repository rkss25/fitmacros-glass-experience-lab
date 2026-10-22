**22 OCT 2026 — CANONICAL MODAL SOURCE IMPLEMENTATION CANDIDATE:** Shared `FloatingModal` and `FixedModal` presentation primitives are implemented in `src/ui/ModalPresentation.tsx`, with standalone `FullscreenCamera`. The previously duplicated OverlaySheet presentation switches and affected call sites were migrated. Confirmation/menu/meal copy/detail, widget, logging, food serving, manual and notification presentations now target the two primitives. Header/date/Insights and reflective rims were revised. **This is source work, not verified browser/native visual acceptance.** Workflow A main release/deployment and user review are independent gates. Consult `docs/MODAL_SOURCE_IMPLEMENTATION_2026-10-22.md` for file map, evidence and outstanding issues.

# fitmacros Lab — strict development workflows

**22 OCT MODAL PRESENTATION — `TWO_MODAL_TYPES_PLUS_CAMERA`:** Read [Modal Contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) and [Implementation Plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md). FloatingModal/FixedModal + FullscreenCamera exception are design requirements, **NOT** additional delivery workflows or branches. Workflow A direct `main` remains binding. This ticket updates documentation and skills ONLY; no modal code changed.

**Binding design precedence — `NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT` (22 October 2026):** Before UI changes read [Native iOS First](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md). Design genuine supported iOS glass and native motion FIRST; build web/PWA/Android fallbacks AFTER. This is a platform design sequence, **not** a switch from WORKFLOW_A_STRICT_DIRECT_MAIN or a demand for signed-native testing in a ChatGPT GitHub-only workflow. The separate bottom blur-fade is rejected and must be removed during the next *authorized UI code* iteration; the gradual top fade stays but needs calibrated blur. This documentation-only change does not modify app code.
Updated 21 October 2026.

**WORKFLOW_A_STRICT_DIRECT_MAIN — BINDING EXECUTION CONTRACT.**
The user's current instruction overrides older session handoffs, agent preferences, planning templates and any default branching workflow. This is a **development Lab**, not a production release pipeline. The priority is **implement → run focused validation → ONE commit directly to GitHub main → let Vercel deploy → user validates quickly**.

There are **exactly two authorized workflows**. **A is active by default**. B is available only when the user explicitly chooses local Codex/native-device work or explicitly switches. **Never silently switch workflows.** Never change this policy because a tool is inconvenient. Repository: `rkss25/fitmacros-glass-experience-lab`; branch: `main`; Lab Vercel project: `prj_1lAX4B642GVtOON7h5TprFTNyHIO`. **`fitmacros-prod` is READ-ONLY.**

## Workflow A — ChatGPT working copy → ONE direct-main commit (ACTIVE)

1. **Pin main once.** Fetch the actual latest `main` SHA and complete relevant source/docs. Use the ChatGPT execution workspace as the working copy of GitHub main. When a normal Git checkout is available, work directly on the local `main` checkout. If only GitHub repository tools are available, maintain one coherent file/tree working copy using those tools. **Do not require the user's Mac, Work mode, Codex, a new connector, a different machine or another environment to use A.**
2. **Implement everything approved.** Inspect current ownership before editing. Extend existing canonical components and domain functions, consolidate demonstrable duplication in the *touched scope*, remove superseded implementations and update affected tests/hardening docs. Preserve functioning interactions, cross-platform parity and product decisions. No independent design-reapproval loop for an already authorized implementation.
3. **Validate once, proportionately, in the working copy.** UI/application changes: source/import review, focused regressions and, if already available, TypeScript, lint and web export. Run the essential full checks when needed, but do not repeatedly reinstall dependencies, rebuild the USDA catalog, bootstrap fresh VMs, install browsers, or run lengthy full suites to satisfy optional gates. Docs/workflow-only revisions require a contract/adapter check, not a full app rebuild. Fix any **known** material source error before publishing. If a test cannot run, record **NOT TESTED/BLOCKED**, never PASS. The user owns live visual and hands-on functional acceptance.
4. **ONE commit to `main`, no branch.** Re-fetch the remote `main` SHA immediately before commit/push; review final changed paths for approved scope, secrets and duplicate ownership. With a Git working copy: remain on `main`, stage the finished diff, make **one commit** and push with ordinary non-force fast-forward. With GitHub API tools: assemble final blobs/tree in the working copy, create **one final Git commit object with the pinned main as its single parent**, then guarded non-force update `main` exactly once. (The Git API necessarily creates that final commit object before its ref update; this is **not** permission to create extra candidate/rehearsal commits.) If main moved, rebase/reconcile safely *in the same workflow*; never overwrite another change.
5. **Ship immediately for user review.** **User visual acceptance** is always a separate gate from code and Vercel readiness. GitHub `main` commit and Vercel build are separate facts. Verify `main` now points to the commit. Let the connected Vercel project auto-deploy; confirm matching SHA and READY if accessible. If still BUILDING or deployment inspection is blocked, report that promptly **without inventing deployment success** or launching an alternative pipeline. Give the user the Lab URL and exact status so they can validate as soon as deployment is ready.
6. **Capture feedback without destabilizing current review.** Label **USER REVIEW PENDING** until the user accepts the experience. When they report changes, address them as the next bounded iteration using this *same* Workflow A. Do not modify or redeploy the app under active user validation for speculative changes.

### Non-negotiable anti-drift rules

- **No feature branches**, pull requests, branch recreation, temporary Git worktrees, detached *validation* commits or speculative intermediate commits.
- **No preview deployment, sandbox, alternate CI infrastructure, cloud VM, remote clone, new branch-based review pipeline or Codex handoff by default.** Use one only if the user explicitly requests it or an essential blocker is explained and the user authorizes that deviation. Do not convert a blocked optional check into a multi-hour setup exercise.
- **No multiple incremental main commits for one approved ticket** and no unapproved partial-scope delivery. Do not let a generic Superpowers or Git best-practice template override the user's exact direct-main delivery method.
- **No repeated permission/approval questions** after implementation is authorized. Stop for destructive/irreversible changes, sensitive data, actual security risk, unresolved conflicting product requirements or a changed shared `main` head.
- **No silent scope shrinking.** Keep all approved requirements in a checkable ticket; implement them together unless the user changes scope. Mark omitted functionality clearly as OPEN, not implemented.
- **No duplicate implementations.** Before handoff name canonical owners for touched UI components, state, domain logic and modal/navigation patterns. Remove superseded paths, update callers and tests; do not implement a second competing version as a quick fix.
- **No unverified claims.** `source checks PASS`, `Vercel READY`, `native NOT TESTED`, and `USER REVIEW PENDING` are distinct facts. Never call visual quality accepted without the user's approval.
- **No production impact**: `fitmacros-prod` stays read-only; no new live providers, backend writes, billing or Firebase deployment without explicit authorization.

### Locked cross-platform product contract

Mobile browser, installed PWA and Android native share the same mobile experience and task flows. Native iOS shares those flows but uses **platform-native Liquid Glass materials where supported**, with a safe fallback. Desktop **web browser** deliberately uses a distinct premium, spacious, coach-friendly laptop experience. Keep underlying functionality, state and domain logic shared, but do not shrink a desktop layout into mobile or force mobile navigation onto laptop users. Validate each surface when tooling/device access exists and label untested surfaces honestly.

### Fast validation checklist (not a new execution phase)

- Scope complete; repo-health/duplicate-owner check performed; no secrets or unrelated files.
- `npm run workflow:verify` and `npm run agents:verify` for workflow/skill changes; `npm run typecheck && npm run lint && npm run test:app && npm run build:web` for substantive app changes when a working dependency environment exists.
- No new touched-scope console/a11y warnings where checks are available.
- One normal safe main commit; publish exact SHA; Vercel result reported precisely; user review pending.
- If an optional browser/native runtime cannot be run, document it, do not spin up replacement environments by default.

## Workflow B — local Codex/native debugging (ON DEMAND ONLY)

Use B **only after explicit user selection**. In the user's authenticated local GitHub checkout: inspect `main` and dirty state, preserve existing work, implement the complete authorized task, run device/native checks as needed, create one normal commit on `main`, ordinary non-force push, and verify the Lab deployment. The user still owns final UI/UX validation. After B, A remains the default for subsequent work unless the user directs otherwise.

## If a tool or deployment check fails

State the specific blocker. Continue implementing within the chosen workflow if safe. Never invent branches, alternative hosting, substitute services, forced pushes or long setup rituals. A build blocked by missing browser dependencies is **NOT TESTED**, not proof of a broken app or an invitation to provision a new sandbox. If a known compile or functional defect exists, fix that actual defect in the working copy before the one allowed commit. If the deployment remains BUILDING, report it as BUILDING and let the normal Git-linked deployment complete.

## Change-control precedence

Current direct user instruction → this execution contract → `AGENTS.md` and canonical `.agents/` skills → current product specs → historical handoffs. Historical records may document what happened, but **cannot revive a rejected workflow**. A different workflow requires the user's explicit approval, recorded here first. There is **no Workflow C**.
