# Native iOS engineering knowledge and workflow hardening — implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans for inline execution, or the available subagent-driven method when supported. Every step must have a checkable result; a source check is not a native device acceptance.

**Starting GitHub main:** `d94c14644a619a59405af0c218df78f4566d810e`.  
**Goal:** make the existing repo-owned instructions, skills and checks mutually consistent with genuine Apple-native iOS development, without altering protected product functionality.  
**Architecture:** Expo SDK 58 / React Native + SwiftUI/UIKit, shared TypeScript business logic. Workflow A is default, Workflow B explicit; both upstream skills byte-identical.

## Task 1 — Ground and verify integrations

- [x] Pin latest GitHub main and inspect current AGENTS, policy, architecture, preservation, quality, workflows and active skills.
- [x] Invoke Superpowers skills, Context7 Expo SDK 58 docs, Figma account check; no approved Figma file was identified via repository search.
- [x] Verify Apple system controls/Liquid Glass guidance against official Apple documentation.

## Task 2 — Fix the actual governance root causes

- [x] Rewrite six repository skills lacking the sections required by scripts/verify-agent-system.mjs, preserving their original slugs and focused responsibilities.
- [x] Reconcile current policies in native integrations, development alignment, incremental delivery and handoff skills.
- [x] Add concise current Apple-native authority pointers to seven other existing domain skills without modifying their business rules.
- [x] Point scripts/verify-governance-consistency.mjs and the existing negative regression test at the current Apple-native policy rather than the historical November 11 plan.

## Task 3 — Consolidate active documentation

- [x] Improve AGENTS, README, the existing DEVELOPMENT_WORKFLOWS and engineering-constitution path; retain the canonical upstream Workflow A and Workflow B sources unchanged.
- [x] Document source-verified ownership, shared component review, Xcode/device evidence and plugin/tool invocation limits in ARCHITECTURE, QUALITY_GATES, CURRENT_STATE and HANDOFF.
- [x] Record the findings in the existing CLEANUP_LEDGER; retain historical provenance via Git and existing archives.

## Task 4 — Validate and deliver

- [ ] Build one complete detached Git tree off the pinned main, with only authorized docs/skills/governance test modifications.
- [ ] Compare full changed-file list, verify all 8 roles and 20 skill directories, unchanged upstream workflow blobs and all protected source paths.
- [ ] Verify skill-section contract, current-policy references, relative Markdown links, governance negative-test source and Workflow A/B routing on the candidate.
- [ ] Run npm/TypeScript/ESLint/domain/Expo native checks if executable; otherwise report NOT TESTED. Xcode/iPhone/VoiceOver are separate gates.
- [ ] Re-pin main, perform one guarded non-force Workflow A publication only when supported, and verify the exact resulting SHA.

**Rulings:** No new UI, no fallback or Vercel deployment, no Figma changes without an approved fileKey/node, and no new hosted CI, alternate release workflow or production writes. Keep the P1 native header/modal/feedback/calendar linking work OPEN.
