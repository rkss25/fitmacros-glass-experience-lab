---
name: repo-audit-and-cleanup
description: "Use for whole-repository health checks, source-to-decision preservation audits, governance/instruction conflict cleanup, dependency or file removal, and safe restoration."
---

# Canonical repo-audit-and-cleanup skill

**Governing authority:** current explicit user instructions, `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` and `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`. Current pinned GitHub source is implementation evidence; old dated approvals are historical, **not automatic permission to revert code**. Workflow A is the default and Workflow B requires explicit user selection. Preserve both canonical upstream skills byte-for-byte. No `.claude` mirror, GitHub Actions workflow, new cloud environment, Vercel Sandbox, or `fitmacros-prod` modification.

## Trigger

Use before repository restructuring, broad audit/health check, instruction/documentation reconciliation, duplication removal, dependency cleanup, archive migration or deletion. Use when the user asks whether historical sessions conflict with current implementation.

## Prerequisites

1. Pin live `main` SHA + tree before any edits; inspect `AGENTS.md`, current active contracts, decision/preservation register, `QUALITY_GATES.md`, actual affected source/consumers/platform forks and chosen workflow skill.
2. Read latest explicit approvals/rejections from available session context when the task depends on them. Distinguish **approved desired behavior** from **source implemented**, **executed tests**, **Vercel build**, **device-validated** and **user accepted**.
3. Verify recoverability of all original Git objects and current branch concurrency. Never assume an older checkpoint is the correct implementation because older documentation calls it CURRENT.

## Procedure

1. **Inventory:** run `npm run audit` in an executable checkout when available. Otherwise inspect the current recursive Git tree and state that npm execution is NOT TESTED. Enumerate tracked source, tests, docs, active roles, all 20 canonical skills, dependency manifests, native modules, generated/ignored files and cross-references. Do not delete files solely because they were not in a prior inventory.
2. **Decision reconciliation:** create/maintain `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md` with latest user decision, superseded/rejected directions, canonical actual source owner(s), platform exceptions and honest evidence status. Check chronology **per feature**, not by global date. Verify contradictory descriptions against live source; record unresolved mismatches rather than rewriting implementation to satisfy prose.
3. **Instruction consistency:** check authority from `AGENTS.md` and the two active engineering/UI contracts through current `DECISIONS`, `CURRENT_STATE`, `HANDOFF`, `QUALITY_GATES`, product specs, role frontmatter, skill references and historical docs. Flag conflicting role ownership, duplicate motion/layout/release systems, dead relative links, stale `LATEST/APPROVED` banners, obsolete SDK references, old modal percentages, prior tab layouts and unsupported test PASS claims.
4. **Classify every candidate** as **KEEP / REWRITE DOCS / MARK HISTORICAL / ARCHIVE / DELETE / SOURCE MISMATCH — INVESTIGATE**. Assign owner, reason, blast radius, rollback object and test gate. A source mismatch is a **separate implementation ticket**, not permission to silently change code during docs cleanup. Keep domain/product rules even when their historic UI was rejected.
5. **Preserve provenance:** before replacing a living status/spec document, archive its exact old content with Git blob/commit reference. For historical documents, prefer an unmistakable non-destructive supersession banner and preserved path over moving/deleting a linked file. Do not destroy rejected experiments needed to understand regressions.
6. **Automated gates:** run `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run audit`, relevant actual tests and `npm run build:web` where available. Verify positive checks and negative mutation/regression cases. These gates inspect **source/governance**, not rendered glass or native device experience.
7. **Independent challenge and release:** request canonical 07 QA + 08 release scrutiny. Without a separate agent executor, label the work SAME-EXECUTOR review, not independently tested. For user-authorized publication, follow one selected Workflow A detached Git candidate and one guarded non-force main update (or explicitly requested B); compare full changed-file list against user scope, verify exact GitHub SHA and post-commit Vercel state.
8. **Status truth:** report each gate as PASS / FAIL / NOT TESTED / PENDING based only on observed evidence. Never convert Vercel READY into native Swift compile, iPhone rendering, Android, browser, accessibility or user visual acceptance.

## Output

- Current pinned GitHub commit/tree, full scoped inventory, a current decision-to-implementation preservation matrix and conflict register (severity, active-versus-historical status, source evidence).
- A KEEP/REWRITE DOCS/MARK HISTORICAL/ARCHIVE/DELETE/SOURCE MISMATCH ledger, **exact deletion manifest (including NONE)**, preserved rollback Git objects and changed-file list.
- A validation matrix with source, actual npm/test, web/Vercel, native/device and user acceptance separated; independent reviewer evidence or an explicit same-executor limitation.

## Acceptance

- Current approved implementation remains intact unless a separate named source correction was explicitly authorized. Dated history does not become active law by title or an old approved stamp.
- No loss of product domain semantics, no broken active links, no false test claims, no unapproved scope changes, no missing original Git evidence, no duplicate skill or release system.
- All active authority routing agrees on navigation, modal ownership/geometry, native glass, theme, motion, date/menu controls and release workflow; conflicting old docs are marked historical.
- Reconciliation and automated checks are reproducible; final candidate is reviewed before publication. Visual approval remains the user's decision.

## Recovery

Restore the exact original file from its pinned Git blob or the archived source snapshot; reconcile legitimate later work on current main before any restoration. Never force push or replace an entire working repository merely to remove stale wording. Rerun affected governance/source/runtime tests and re-evaluate links and active decisions.

## Anti-pattern

Do not run broad `rm -rf`, bulk-regenerate approved UI, replace functioning source from an older reference ZIP, infer current approval from a dated `LATEST` heading, conflate SOURCE with DEVICE PASS, collapse 20 complementary skills into duplicates or silently modify `fitmacros-prod`.

## Example

A 1 November document says Copy/Move is a 650pt bottom-task FloatingModal and hides the main header, while the latest approved source uses measured `FixedModal` without header concealment. **Keep** the actual FixedModal source, **mark historical** the old instruction, **correct** active pointers, and **record** device visual validation as pending. Do not restore the older bottom-task UI.
