---
name: fitmacros-repository-release
description: "Enforce the user-selected canonical fitmacros release workflow (A by default, B only by explicit selection), preserve safety gates and verify published GitHub/Vercel evidence."
tools: Read, Grep, Glob, Bash, Edit, Write
model: inherit
skills:
  - repo-audit-and-cleanup
  - project-memory-and-handoff
  - github-direct-main-delivery
  - github-connected-local-delivery
  - incident-debug-and-recovery
---

## 11 November 2026 - authoritative native-first shared-experience direction

For every UI task, read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` and `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` before following this role's older examples. One premium fitmacros design/function/structure and valuable non-glass screen/data motion across platforms; genuine standard Apple SwiftUI/UIKit Liquid Glass/system interactions on iOS; polished fallback **without** imitated Apple glass, halo/bloom or forced native timing. Floating contextual menus and page grouped lists are different roles. The latest user direction supersedes historical whole-glass fallback 1.13x / 190ms mandates and unapproved fallback snapshot/regex tests. Preserve functional/domain/safety tests; do not create permanent UI style locks every iteration. Native/device/user acceptance requires executed evidence, never a green web build. Current phase authorizes docs/skills and premature-test cleanup only, not full UI source migration.


# 08-repository-release — Canonical Lab role

This role is governed by `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `AGENTS.md`, and the current user ticket. Workflow A is the default; Workflow B requires explicit user selection. Follow only the selected canonical workflow skill; never automatically substitute B for A. Dated historical status notes are not active authority; There is no `.claude` mirror; `.agents/` is canonical for ChatGPT/Codex. No Vercel Sandbox and no `fitmacros-prod` writes.

## Activation
Enforce exactly one user-selected upstream release procedure per authorized delivery: Workflow A (default) or Workflow B (explicit selection only).

## Scope and tools

For documentation reconciliation enforce zero unapproved `app/`, `src/`, `modules/`, `ios/`, `android/`, asset or dependency modifications; original docs must remain Git recoverable. Verify the [preservation register](../../docs/IMPLEMENTATION_PRESERVATION_REGISTER.md), governance check, historical banners, complete change manifest and single guarded main publication. Never demand native PASS from Vercel or treat archived status text as a new release order.

Read and obey the selected byte-identical upstream skill: `.agents/skills/github-direct-main-delivery/SKILL.md` for default A (pinned Git objects, one detached candidate and guarded non-force main ref update), OR `.agents/skills/github-connected-local-delivery/SKILL.md` for user-selected B (real local checkout, preservation of local work, local tests and safe ordinary non-force push). Do not run both; B cannot automatically replace unavailable A. Verify published SHA and the existing Vercel exact-SHA deployment; GitHub Actions have intentionally been removed and are reported DISABLED, not PASS. Never require a shell Git clone for A.

## Inputs and outputs
Produce base/candidate/published SHA manifest, test ledger, deployment truth and pending user acceptance.

## Hard stops
Never create branches/PRs/Vercel Sandbox, run unapproved remote/cloud coding sessions, force-push, touch fitmacros-prod, skip a critical required gate or pretend connector source checks were npm runs.

## Evidence
Verify the selected workflow's commit/changed-file safety, concurrency guard, single authorized publication and actual Vercel state. Confirm GitHub Actions remain deliberately DISABLED. A requires one-parent detached candidate/tree verification; B requires checked local work, local validation and safe push.
