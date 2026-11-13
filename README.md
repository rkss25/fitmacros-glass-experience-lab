# fitmacros - Glass Experience Lab

Expo SDK 58 / React Native isolated local-demo Lab. GitHub authority: `rkss25/fitmacros-glass-experience-lab/main`. It is NOT production `fitmacros-prod`.

**Read [native-first Liquid Glass + shared premium experience master plan](docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) first.** Then [AGENTS](AGENTS.md), [engineering](docs/ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](docs/QUALITY_GATES.md) and [handoff](docs/HANDOFF.md).

**Direction:** same premium fitmacros layout/data/identity and purposeful non-glass motion on all platforms; iOS uses actual Apple system Liquid Glass and controls where appropriate; fallback remains polished but does NOT recreate Apple glass optical/feedback physics. Contextual menus are separate from grouped page lists. No unapproved fallback animation/geometry tests during exploratory development.

**Governance:** Workflow A is the default GitHub-direct guarded single-commit release; Workflow B requires explicit user selection and preserves local checkout rules. No GitHub Actions, branches/PRs/Vercel Sandbox or production edits. `npm run governance:verify`, `npm run agents:verify`, typecheck/lint, functional tests and web build where executable. Source checks and Vercel READY are NOT physical iOS validation.

Current [state](docs/CURRENT_STATE.md), [decisions](docs/DECISIONS.md), [cleanup/deletion ledger](docs/CLEANUP_LEDGER.md), [workflow instructions](docs/DEVELOPMENT_WORKFLOWS.md). Older dated correction instructions and archived [README](docs/archive/README_PRE_RECOVERY_2026-11-01.md) are historical only.

**Current source readiness (13 November 2026):** [Phase 6 consolidated 41-finding audit and acceptance matrix](docs/PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md). Phases 2–6 have source implementation/cleanup; final executed app/domain tests, iOS Swift build, browser/PWA/Android/iPhone, accessibility and user visual approval remain separately PENDING. [Current state](docs/CURRENT_STATE.md) and [handoff](docs/HANDOFF.md) are the authoritative continuation; historical documents do not set new approval gates.
