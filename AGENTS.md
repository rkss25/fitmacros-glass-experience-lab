# fitmacros Glass Experience Lab — Agent Entry Point

**Source of truth:** GitHub `rkss25/fitmacros-glass-experience-lab` `main`. This repository is an isolated cross-platform local-demo Lab, **not production**. Never modify `fitmacros-prod` or real customer data.

## Mandatory startup and authority
1. Pin latest `main` SHA and tree; read actual relevant source from that exact revision. Read [Active Engineering Constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md), [Shared UI Experience Contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [Quality Gates](docs/QUALITY_GATES.md), the current user ticket, then relevant focused skills. No older dated “CURRENT” or “LATEST” note supersedes these.
2. Select exactly one workflow: **Workflow A is default** using [`.agents/skills/github-direct-main-delivery/SKILL.md`](.agents/skills/github-direct-main-delivery/SKILL.md), a pinned Git-object detached candidate and ONE guarded non-force `main` update; **Workflow B requires explicit user selection** and uses [`.agents/skills/github-connected-local-delivery/SKILL.md`](.agents/skills/github-connected-local-delivery/SKILL.md), the real local checkout and safe push. Never switch automatically; preserve both upstream skills byte-for-byte.
3. Read [Development Workflows](docs/DEVELOPMENT_WORKFLOWS.md), [Lab engineering prerequisite](docs/dev-rule/engineering-constitution.md), and focused 20-skill canonical registry under `.agents/skills/`. Orchestrate via `.agents/agents/01-orchestrator.md`; independent QA is `07-independent-qa`, release reviewer is `08-repository-release`.
4. Normally discuss 1–3 UI issues, propose clearly and obtain approval. When the user explicitly approves a consolidated recovery ticket and says proceed now, implement that *named* scope without adding unrelated changes. Map canonical owner, consumers and all platform visual forks before writing new code.
5. Source candidate validation, npm tests, Vercel web deployment, native iOS/Android device, browser/PWA, accessibility and user visual acceptance are **separate**. Unrun tests are NOT TESTED. Build PASS is not visual approval.

## Current locked navigation and task UI
- One real UIKit Expo Router `NativeTabs` bar on iOS: Logs · Insights · + · Outlook · Library, retaining native Liquid Glass and current adaptive header. Never add a second bar or opaque tab-cover.
- All Copy Food/Meal, Move Food/Meal, and Copy Day actions use the existing 90%-height `FixedModal`, with its original X/title/Check and scrollable content. Expanding “Show Foods” scrolls within that fixed frame. Only Go to Date uses the large bottom-floating `FloatingModal` calendar variant: content-sized and **non-scrollable**, preserving the native graphical calendar and X/Check controls.
- Actual SwiftUI graphical `DatePicker` / `MultiDatePicker` on linked iOS with system month/year navigation, web/Android accessible fallback. No custom SwiftUI day grid, and no JS-drawn calendar fallback on iOS.
- One `MealChoiceField` with native `NativeValueMenu` compact **system Toggle checked rows**, not rejected oversized leading Button checkmark. Copy Day source filter defaults every populated category selected (no synthetic All Meals menu item); Copy target may be multiple; Move target one.
- Transparent Total outline matching Destination; meal divider separators and vertically stacked food name, quantity, macro strip. Preserve snapshot/nutrition semantics.
- [Canonical date/task implementation contract](docs/CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md). Historic rejected attempts remain only in `docs/archive/` and dated evidence, not active instructions.

## Release, costs and protected areas
- No branch/PR, force push, Vercel Sandbox, new cloud environment, Actions workflow or local clone for Workflow A. `.github/workflows/` intentionally absent. Vercel is existing Git-linked post-commit web build, not native QA.
- No unexpected package, backend, domain, app navigation, nutrition, auth, billing or production modifications. Preserve web/PWA/Android semantics, justified native visual forks and no new console/accessibility noise.
- Maintain current [State](docs/CURRENT_STATE.md), [Decisions](docs/DECISIONS.md), [Handoff](docs/HANDOFF.md), and [Cleanup Ledger](docs/CLEANUP_LEDGER.md); do not stack contradictory banners. Historical prior AGENTS is [archived](docs/archive/AGENTS_PRE_RECOVERY_2026-11-01.md).
