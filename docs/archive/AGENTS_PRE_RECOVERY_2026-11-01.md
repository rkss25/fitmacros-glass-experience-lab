# Historical snapshot — not current instructions

Original file AGENTS.md at pinned GitHub SHA f9a6d7fdc18adfab47a762eedf52e90a8b6472f6.

# fitmacros Glass Experience Lab — Agent Entry Point

**Canonical workflows:** [Workflow A — ChatGPT Direct GitHub](.agents/skills/github-direct-main-delivery/SKILL.md) is the default; [Workflow B — Local GitHub-Connected Repo](.agents/skills/github-connected-local-delivery/SKILL.md) is used only when the user explicitly selects it. Both skills are byte-for-byte copies from `rkss25/fitmacros-prod`. [Active Engineering Constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md) governs Lab-specific boundaries; the user's current explicit scope comes first. `WORKFLOW_A_STRICT_DIRECT_MAIN` is a legacy alias for the default Workflow A, not a third workflow. Never automatically switch to Workflow B when A has a tooling problem. Do not follow older "LATEST"/"ACTIVE" banners or conflicting task instructions in dated documents.

## Mandatory startup
1. Identify the user-selected workflow (A by default; B only by explicit selection). For A, pin live GitHub `main` commit and tree; for B, inspect the user's real local checkout, branch, status and live `origin/main`. Inspect actual source at the verified revision.
2. Read [the constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md), [shared UI experience contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [workflow](docs/DEVELOPMENT_WORKFLOWS.md), and current user ticket. The current UI contract overrides contradictory dated historical visual directions; read only compatible topic-specific locked contracts.
3. Route through `.agents/agents/01-orchestrator.md`; activate focused canonical skills. Read exactly the selected workflow skill (`github-direct-main-delivery` for A or `github-connected-local-delivery` for B) and its shared three prerequisites. Identify shared owner, affected consumers, permitted files and protected boundaries before modification.
4. Keep `fitmacros-prod` read-only. Do not create Vercel Sandbox, branch, PR, unapproved cloud development environment or multiple updates to `main`. An explicitly user-selected Workflow B local checkout is not an unapproved environment. A detached candidate commit (not a published commit) is required only by canonical Workflow A; Workflow B uses its own non-force local Git push.
5. For every UI change, first discuss **1–3 issues**, explain the proposed correction and await explicit approval. Audit canonical shared owner, equivalent consumers and **every touched platform-specific visual fork**; document justified exceptions and focused positive/negative parity checks. Then implement only that scope using the selected canonical workflow: A builds full pinned-SHA blobs, candidate tree and detached commit before one guarded non-force main update; B preserves local work, runs applicable local tests and uses one safe non-force push. Never run both workflows for one delivery. Report unrun tests honestly. GitHub Actions workflows are deliberately absent to protect free-tier minutes; never trigger hosted CI/build/browser/native runners automatically. Check the existing Git-linked Vercel deployment separately, and preserve independent user review.

## Canonical role routing
- `01-orchestrator`: scope, precedence and sequencing
- `02-experience`: user tasks, content and ergonomics
- `03-design-system`: shared visual and touch behavior, tokens, typography
- `04-cross-platform`: web/PWA/native boundaries and rendering
- `05-domain-data`: nutrition truth and data semantics, advisory unless authorized
- `06-backend-security`: protected integrations/security, advisory unless authorized
- `07-independent-qa`: negative cases, honest validation and regressions
- `08-repository-release`: exact tree, guarded `main` publication and deployment truth

The 20 focused skills under `.agents/skills` are the ONLY canonical ChatGPT agent skills. The retired competing release skill stays removed; the original upstream A and B delivery skills share the two existing Lab-specific prerequisites. The 8 roles remain under `.agents/agents`. There is NO `.claude` mirror or sync command. Run `npm run agents:verify` when executable.

## Active topic references (only when relevant)
- [Canonical compact date/task correction](docs/CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md) — current shared calendar/task and Copy All semantics; device QA pending
- [Shared bottom-task + modal visibility + canonical field correction](docs/SHARED_BOTTOM_TASK_AND_MODAL_CHROME_2026-11-01.md) — CURRENT authority superseding old FixedModal 96%, Copy/Move FixedModal, and floating no-X rule only for bottom-task
- [Copy Day / Native Calendar / FixedModal focused correction](docs/COPY_DAY_NATIVE_CALENDAR_MODAL_2026-11-01.md) — Copy Day snapshot duplication, native date pickers, inline Destination menu, responsive iOS modal, device evidence pending
- [Native-first Header and Menus](docs/NATIVE_FIRST_HEADER_AND_MENUS_2026-11-01.md) — CURRENT one-surface adaptive SwiftUI glass capsule and system selection menus; native QA pending
- [Native Glass and Library System Corrective](docs/NATIVE_GLASS_LIBRARY_CORRECTIVE_2026-11-01.md) — CURRENT source, QA limitations and native-first boundaries
- [Current Native Glass Header and Floating Menu Corrective](docs/NATIVE_FLOATING_MENU_AND_HEADER_MORPH_2026-11-01.md) — single adaptive header, native meal menus and anchored selection, device QA
- [Current Main Navigation and Shortcuts](docs/MAIN_SHORTCUTS_OUTLOOK_2026-11-01.md) — Logs/Insights/Outlook/Library controls, native menus and Settings
- [Native Floating Menu Phase 1](docs/NATIVE_FLOATING_MENU_PHASE1_2026-11-01.md) — native iOS header menu, fallback and real-device evidence gates
- [Current Blue Accent Policy](docs/BLUE_ACCENT_2026-11-01.md) — shared accent roles, nav selection and date/check tint; keep Plus neutral and nutrient/meal colors semantic
- [Canonical Shared UI Experience Contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md) — shared semantics, purposeful typography/density, justified platform exceptions and parity acceptance
- [Current parity source/evidence register](docs/CROSS_PLATFORM_PARITY_REGISTER_2026-10-30.md) — not standalone design authority
- [Current approved opt-in interaction reset](docs/APPROVED_INTERACTION_RESET_2026-10-26.md)
- [Interaction and theme background/historical RH-A](docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md)
- [24 October bounded correction scope](docs/OCT24_CONTROLLED_CORRECTIONS.md)
- [Compatible approved glass and meal behaviors](docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md)
- [Modal presentation taxonomy](docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md)
- [Product specification](docs/PRODUCT_CONTRACT.md)

The existing dated documents, session learnings, rejected attempts, prior statuses and handoffs remain historical evidence. They cannot independently authorize implementation, override the constitution or claim user visual acceptance.

## Release rule
Use only the user-selected canonical procedure: default A builds one pinned Git-object candidate and performs ONE guarded non-force main fast-forward; explicitly selected B validates in the real local checkout and uses a safe non-force push. Verify source and concurrency; report GitHub Actions as DISABLED (no workflows), verify existing Vercel status separately. Unexecuted tests are NOT TESTED. Never replace the user visual decision with build success.
