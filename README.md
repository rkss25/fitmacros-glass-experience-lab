# fitmacros — Glass Experience Lab

This repository is the cross-platform Expo SDK58 fitmacros UI Lab with **local demo data**, not the live production app. The authoritative source is GitHub `rkss25/fitmacros-glass-experience-lab` `main`.

## Read before changing anything
- [Agent entry](AGENTS.md) and [active engineering constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md)
- [Shared UI experience contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md) and [quality gates](docs/QUALITY_GATES.md)
- [Canonical current Copy/Move/Copy Day/date task behavior](docs/CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md)
- [Current state](docs/CURRENT_STATE.md), [durable decisions](docs/DECISIONS.md), [handoff](docs/HANDOFF.md), [cleanup ledger](docs/CLEANUP_LEDGER.md)
- [Implementation preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md) and [governance reconciliation](docs/GOVERNANCE_RECONCILIATION_2026-11-04.md): latest approved source vs historical documentation. Run `npm run governance:verify` where executable.
- [Development completion register](docs/DEVELOPMENT_COMPLETION_REGISTER.md): implemented Lab functionality, approved source boundaries and deferred full validation gates.
- [Development workflows](docs/DEVELOPMENT_WORKFLOWS.md): Workflow A GitHub Direct default, Workflow B Local GitHub-Connected only when explicitly selected
- [.agents 8 roles and 20 focused skills](.agents/agents/01-orchestrator.md). The two canonical upstream workflow skills remain byte-identical.

## Active design principles
iOS retains genuine UIKit `NativeTabs` and Liquid Glass, system native SwiftUI date and menu controls, one reusable task sheet, purpose-specific compact typography and consistent semantics across iOS, Android, web and PWA. Source implementation and real device/user acceptance must be reported separately. No modifications to production accounts, Firebase or real billing.

## Cost and release safeguards
There are **zero GitHub Actions workflows** by design. Do not recreate costly hosted CI, branches, PRs, Vercel Sandbox or multiple direct-main commits for one delivery. Vercel Git-linked builds are independent of native Xcode/Android validation. Run tests locally only when an authorized executable environment is available, and report unrun tests NOT TESTED.

Archived former README: [history only](docs/archive/README_PRE_RECOVERY_2026-11-01.md).
