---
name: auth-and-onboarding-flows
description: "Use when building sign-in, verified email, profile setup or target editing."
---

> **Current authority:** Follow docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, AGENTS.md and pinned native iOS source. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical where conflicting. Preserve the domain expertise below; no current web/Android/PWA/fallback or Vercel work.

## Historical architectural context (11 November 2026; superseded by current Apple iOS policy)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is retained for provenance only; do not follow its cross-platform visual requirements. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical auth-and-onboarding-flows skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use when building sign-in, verified email, profile setup or target editing.

## Prerequisites
Read onboarding, BMR engine and historic target canonical specs; no production auth credentials.

## Procedure
1. Model verified email, birthday, explicit BMR sex, height, current weight, activity, goal and target weight as typed fields.
2. Keep profile, computed recommendation and applied target history separate; never rewrite earlier target versions.
3. Implement accessible validation, user controlled edit, back, retry/resume, offline/error states with test fixtures.
4. Test edge birthdays, target versions, user correction, auth failure and no unauthorized live writes.

## Output
Connected auth→onboarding flow with target contracts and deterministic tests.

## Acceptance
All mandatory inputs protected; every historical daily target remains as applied on that date.

## Recovery
Reopen failing step from saved fixture and add reproduction for resume/back policy.

## Anti-pattern
Do not interpret weekly goal pace as weekly weigh-in requirement.

## Example
Returning user resumes target review and can modify macros without changing previous days.
