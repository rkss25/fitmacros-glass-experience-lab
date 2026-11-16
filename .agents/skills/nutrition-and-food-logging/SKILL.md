---
name: nutrition-and-food-logging
description: "Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows."
---

> **ACTIVE iOS-ONLY LAB (16 NOV 2026).** Read `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md` and `CANONICAL_SHARED_COMPONENT_REGISTRY.md`. The current app target is iOS only: preserve all Expo/RN data, navigation, logic, persistence and native dependencies; render approved UI with genuine SwiftUI/UIKit. Android/web/PWA fallback UI and web release instructions in historical `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` are superseded. Use one canonical component per semantic role; the general calendar, Logs week, DOB wheel, contextual/bottom glass/fixed non-glass modal variants and glass Check/Today are intentionally distinct. Do not make page-level copies, custom parallel glass springs or unsupported native module assumptions. Record source verification, Pods, Xcode, iPhone install/QA and user approval separately.

## Current architectural authority (11 November 2026)

Read `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` before any UI or cross-platform change. The user approves one premium shared fitmacros structure/function/branding and useful ordinary motion/feedback, with standard Apple native Liquid Glass/system controls on iOS and polished non-glass fallback. Any older instruction to simulate Apple glass, duplicate native animations, force contextual menus into page-list anatomy or write premature fallback styling tests is **SUPERSEDED**. This skill's domain-specific guidance remains active where it does not conflict. Protect product data, genuine functionality and authorized workflow; do not call source review native visual acceptance.

# Canonical nutrition-and-food-logging skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks/status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use for manual search/add/edit/delete log, barcode and explicit AI-assisted capture flows.

## Prerequisites
Read exact 37-metric catalog, storage/lookup policy and meal-event category decision.

## Procedure
1. Use one nutrient inventory and per-log snapshot with provenance; store unknown as null and known zero as zero.
2. Food search: curated on-device USDA then shared curated online index; never Gemini or OFF general search.
3. Barcode: decode, local identifier index, shared indexed lookup, live OFF miss, manual entry.
4. Photo/text/voice call AI only after explicit mode selection; meal category is selected on logging event.
5. Test manual CRUD, duplicate/offline replay, portion edits, optimistic pending/error and date history.

## Output
Typed food view models, query routes, snapshots and full CRUD test matrix.

## Acceptance
37 metrics stay intact; routing boundaries enforced; no phantom successful log.

## Recovery
Replay fixture, inspect provenance and sync queue, roll back unsafe write.

## Anti-pattern
No generative barcode guesses, invented micronutrients, or UI recomputing Brain.

## Example
Offline lunch logging displays pending sync and retains the nutrient snapshot on retry.
