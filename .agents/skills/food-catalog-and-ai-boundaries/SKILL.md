---
name: food-catalog-and-ai-boundaries
description: "Use when editing USDA local data, online index, barcode or provider AI invocation."
---

> **Current authority:** Follow docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, AGENTS.md and pinned native iOS source. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical where conflicting. Preserve the domain expertise below; no current web/Android/PWA/fallback or Vercel work.

## Historical architectural context (11 November 2026; superseded by current Apple iOS policy)

The earlier `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is retained for provenance only; do not follow its cross-platform visual requirements. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical food-catalog-and-ai-boundaries skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use when editing USDA local data, online index, barcode or provider AI invocation.

## Prerequisites
Read storage/food architecture and provider attribution/licensing requirements.

## Procedure
1. Define and inspect the actual curated catalog schema/version/hash and existing native iOS index; preserve download/integrity lifecycle without introducing a new web index.
2. Implement deterministic local name search and online curated fallback, no AI.
3. Barcode uses local cache of licensed sources before online shared indexed USDA, then OFF live on miss.
4. Limit Gemini to explicit Photo, Text or Voice with consent, quota and server-side credentials.
5. Test duplicate GTIN, missing data, stale catalog and offline modes.

## Output
Lookup state machine, licensing/provenance metadata and call-count tests.

## Acceptance
Never call Gemini for normal search/barcode; offline catalog usable and version validated.

## Recovery
Roll back corrupted catalog version and retain cache last-known-good.

## Anti-pattern
Do not put API keys in client, silently substitute OFF for general search or invent nutrition.

## Example
GTIN found locally yields zero network calls; missing GTIN may query OFF only after shared-index miss.
