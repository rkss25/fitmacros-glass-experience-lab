# Glass Lab — Governance reconciliation and repository-health audit

**Date:** 4 November 2026  
**Work type:** user-authorized documentation/skill/governance consistency cleanup, **not an application source rewrite**.  
**Starting pinned GitHub main:** `aebf4e7449b66082a0d186ba7125a0b46c9eb005`. Recheck live `main` before release.  
**Workflow:** A (direct GitHub detached Git objects + one guarded non-force fast-forward). `fitmacros-prod` unchanged.

## Findings reconciled

| Finding | Risk | Verified latest authority / action |
| --- | --- | --- |
| Dated modal contract directs 90% FixedModal, header hiding, 650pt Copy/Move floating tasks | P1 | **Current source and latest approval** use header-measured FixedModal for Copy/Move/Copy Day, no forced header hiding, Go to Date content-sized FloatingModal. Mark old records historical; no source revert. |
| Old 4-tab/detached Plus and later 5-tab ending in More | P1 | **Current source** `app/(main)/_layout.ios.tsx` has Logs / Insights / + / Outlook / Library. Mark old navigation reports historical. |
| Separate glass header buttons / whole-pill scale vs latest Apple glass | P1 | **Current source** `NativeAdaptiveHeader.ios.tsx` has one interactive system capsule; `Shell.tsx` fallback scales pressed action region only. Obsolete motion prescriptions marked historical. |
| FixedModal and FloatingModal mismatched 12pt/20pt button gaps in user screenshot | P1 | **Latest correction** uses common 16pt fallback / 17pt native target, with 44pt buttons and preserved modal row heights. Source checks are not rendered approval. |
| Dated native/device instructions pinned to SDK 57 | P2 | Actual `package.json` uses Expo SDK 58. Mark SDK 57 setup guides historical, keep for migration provenance. |
| Old green/glass/gray palette rules still declare “LATEST” | P2 | Current tokens preserve fitmacros blue #007AFF/#0A84FF and FoodNoms neutral surfaces. Old color reports marked historical. |
| PRODUCT_CONTRACT / ARCHITECTURE pointed to superseded material/modal and `.claude` mirror | P2 | Rewrite active routing and architecture. Preserve original document verbatim in historical snapshots. The live agent system remains eight roles and twenty skills without `.claude`. |
| Living state/decision/handoff/quality/cleanup files accumulated obsolete successive tails | P2 | Rewrite concise active versions; preserve full originals and their exact source blob identities in an archival file. |
| Repo-audit skill lacked explicit user-session/source conflict analysis and automated verification | P2 | Strengthen existing canonical `repo-audit-and-cleanup` skill, update existing three review roles, add source-aware `governance:verify` and positive/negative test coverage. No new skill or alternative workflow. |

## Preservation assurance

**Source paths protected, not modified by this batch:** `app/`, `src/`, `modules/`, `assets/`, `ios/`, `android/`, native SwiftUI, domain/data/auth/billing, production and the two byte-identical upstream Workflow A/B skills.

**Historical content:** the original `ARCHITECTURE`, `CURRENT_STATE`, `DECISIONS`, `HANDOFF`, `CLEANUP_LEDGER` and `QUALITY_GATES` are retained verbatim in [archive](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md), with original Git blob SHA values and the pinned commit. Selected dated files remain at their original paths with an explicit top-level `HISTORICAL / SUPERSEDED` banner; prior content beneath the banner remains unchanged.

**Deletion manifest:** NONE. No file removals or renames, no source rollback, no third workflow, no GitHub Actions, no new packages or CI infrastructure.

## Canonical active reading order

1. [AGENTS.md](../AGENTS.md) and latest user-approved named scope.
2. [Active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md).
3. [Current state](CURRENT_STATE.md), [decisions](DECISIONS.md), [quality gates](QUALITY_GATES.md), [handoff](HANDOFF.md), [cleanup ledger](CLEANUP_LEDGER.md).
4. Chosen canonical workflow skill (A default) and relevant specialists/roles; inspect complete current source owners at pinned SHA.
5. Dated docs and archives as **historical evidence only**. Do not elevate their old “approved” banners above later user decisions or live source.

## Automated consistency scope

`scripts/verify-governance-consistency.mjs` checks routing of active authority, relative active Markdown links, latest five-slot navigation source, one SwiftUI system glass capsule, current modal geometry and button-motion owners, blue/neutral palette, Expo SDK 58, historical top-level supersession banners, archived original documents and absence of obsolete mirror/hosted workflow. Its tests deliberately mutate these contracts to verify a failure is raised. The script is integrated into `npm run governance:verify`, `npm run agents:verify` and `npm run audit`. **A source-regex gate is never physical device QA.**

## Pending evidence / known limits

- Actual native Swift build, physical iPhone native Liquid Glass and DatePicker, fallback mobile web/Android/PWA, dynamic typography, reduced motion, accessibility and user visual motion/modal acceptance remain **NOT TESTED / PENDING** in this governance cleanup.
- Vercel web build checks are not equivalent to running the governance/agent/parity/full test suites; report each separately at publication.
- If an active source file is inconsistent with a late user approval, record a precise separately authorized follow-up rather than silently revising application source during documentation maintenance.
- Exactly one source/governance executor performed this review unless separate agent evidence is actually supplied; do not claim independent QA execution.
