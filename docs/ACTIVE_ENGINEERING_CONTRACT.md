# Glass Lab — Active Engineering Constitution

Status: ACTIVE. Authority: explicit user direction, 2026-10-24. Applies only to `rkss25/fitmacros-glass-experience-lab`.

## Instruction precedence
1. Newest explicit user instruction and exact authorized ticket.
2. This active engineering constitution for workflow, boundaries, and process.
3. Topic-specific APPROVED locks expressly named below, only in their still-valid scope.
4. Current source and tests for actual behavior (never evidence of visual approval).
5. Dated reports, previous handoffs, implementation plans, rejected attempts, and status snapshots are HISTORICAL EVIDENCE, not executable orders.

If two active instructions conflict, stop the affected change and identify the user's governing decision. Labels such as "LATEST", "NEWEST", "ACTIVE" in older documents cannot override the user or this constitution. Never append new high-priority preambles above conflicting old instructions.

## Exclusive workflow — WORKFLOW_A_STRICT_DIRECT_MAIN
Repository: `rkss25/fitmacros-glass-experience-lab`; target: `main`. GitHub is the single source of truth. Pin live HEAD and its tree. Inspect the complete relevant source at that exact SHA before editing. Prefer a ChatGPT-local working copy synced against `main`; where working with the authorized GitHub connector, use the already-proven Direct GitHub transaction: full affected-file reads from pinned SHA, complete updated blobs, exact candidate tree, source-level validation and diff check, one commit object with the pinned HEAD as its sole parent, concurrency check, then ONE guarded non-force `main` ref update. These are implementations of the SAME workflow, not alternate development workflows. Never claim a conventional git checkout or npm tests when they were not available.

All implementation, auditing, and validation occur in the selected ChatGPT working process before publication. Run executable checks when the working environment supports them, report missing execution gates honestly, and never mistake static assertions for runtime tests. Never create a Vercel Sandbox, remote coding session, temporary branch, PR, additional staged commit, Codex delegation, custom preview deployment, or independent infrastructure to work around inconvenience. If a critical mandatory check truly cannot be performed, do not publish; report it.

Recheck `main` immediately before publication and abort on SHA change. Exactly ONE guarded non-force commit on `main` per authorized delivery, never incremental edits or force pushes. After publication verify the exact GitHub SHA, GitHub Actions, and Vercel's Git-linked deployment at that SHA. Vercel is for deployment verification ONLY, never development. User visual acceptance is separate.

## Project boundary
`fitmacros-prod`, production Firebase, auth, Brain/domain calculations, persistent user data, subscriptions/billing, providers, ads, and store infrastructure are READ ONLY unless independently authorized. This repository is a Lab. Do not apply an unrequested design, feature, product-rule, dependency, or data migration.

## Design and semantic authority
Current interaction/material correction: `docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md`, with the approved scope in `docs/OCT24_CONTROLLED_CORRECTIONS.md`; older dated files are only supporting evidence where consistent. Preserve `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md` for compatible specific locks. Do not treat any implementation candidate or deployment as user visual approval.

Classification must be explicit:
- Genuine glass X, Back and header action controls: shared glass response/glow and approved elastic motion, not a generic pressed matte fill.
- Ordinary matte widgets, cards, menu items, neutral actions, Cancel and Delete: one shared visible surface-fill tap feedback, theme aware.
- Persistent matte selections and chart/Insights selectors: distinct resting selection fills with clearly perceptible selected state.
- Sliding navigation/period highlight: flat at rest everywhere; genuine native iOS glass only DURING movement where supported; web/PWA/Android remain matte throughout. Preserve 285 ms bottom navigation glide and separately animated central Plus.
- Food Logs selected calendar day uses authorized green exception.
- No indiscriminate press shrink, fake vertical lift, blue-gray artificial rim, or accidental surface dulling.
- Full `Carbohydrates`, `Total Fat`, `Net Carbohydrates` on spacious labels; compact `Carbs`, `Fat`, `Net Carbs` where space is genuinely constrained. One canonical semantic mapping; category `Fats` is not the nutrient `Total Fat`.
- Food logging uses g for solids and mL for liquids only with truthful basis/density; preserve entry identities, original nutrient snapshots, all 37 known-versus-null semantics and USDA data.
- Keep exactly FloatingModal, FixedModal, and dedicated FullscreenCamera; preserve safe dismissal, actual modal first-frame geometry and native-only platform mechanics.

## Ownership and orchestration
Canonical ownership is responsibility-based, not screen-based. Before creating/editing shared primitives, find existing owners and ALL equivalent consumers. One shared owner is not complete while parallel consumers knowingly remain on duplicates in scope. Prefer variants/slots to copy-paste implementations. Prove deadness before deleting. Never create a duplicate "shared" abstraction that simply hides per-screen forks.

`.agents/agents/` contains exactly 8 canonical role files; `.agents/skills/` contains exactly 17 canonical skill files. The `01-orchestrator` routes scoped responsibility; `07-independent-qa` challenges evidence; `08-repository-release` enforces Workflow A. Roles may review but cannot expand user authorization or move to alternate workflows. `.claude/agents/` and `.claude/skills/` are GENERATED byte-for-byte mirrors, not another authority. Update canonical files once, then sync and verify mirrors.

## Required audit and quality discipline
For repository health work, inspect all active code and instruction consumers, semantic duplication, accessibility/focus/disabled/press states, layout responsiveness, typography, unused files, unsafe imports, integration boundaries and architecture. Maintain a finding-to-owner-to-fix-to-test matrix with intentional exceptions. Fix architectural causes, not only screenshot symptoms; update shared owners, equivalent consumers, tests, documents and static guards. Do not mark uninspected surfaces as passed.

For governance changes run `npm run agents:verify`, `npm run workflow:verify` and `npm run audit` if execution is available; for affected application code add `typecheck`, `lint`, `test:app`, `data:verify`, `build:web` and scoped real browser/device evidence. CI status, deployed SHA, browser/PWA, native and user visual acceptance remain distinct PASS/FAIL/NOT TESTED gates. A documentation or governance-only change does not authorize application changes.

## New session startup and finish
Read this file, root `AGENTS.md`, `docs/DEVELOPMENT_WORKFLOWS.md`, live source, the applicable canonical agent/skills and relevant active topic contracts. State pinned SHA, ticket boundary, canonical owner, equivalent consumers and available evidence. No inferred new requirements. At completion state paths actually changed, exact commit SHA if published, actual tests, deployment status and pending user review. Do not say complete if required evidence or publication is missing.
