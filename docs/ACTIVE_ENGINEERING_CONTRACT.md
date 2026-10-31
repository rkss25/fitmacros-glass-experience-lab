# Glass Lab — Active Engineering Constitution

Status: ACTIVE. Authority: explicit user direction, 2026-10-24. Applies only to `rkss25/fitmacros-glass-experience-lab`.

## Instruction precedence
1. Newest explicit user instruction and exact authorized ticket.
2. This active engineering constitution for workflow, boundaries, and process.
3. Topic-specific APPROVED locks expressly named below, only in their still-valid scope.
4. Current source and tests for actual behavior (never evidence of visual approval).
5. Dated reports, previous handoffs, implementation plans, rejected attempts, and status snapshots are HISTORICAL EVIDENCE, not executable orders.

If two active instructions conflict, stop the affected change and identify the user's governing decision. Labels such as "LATEST", "NEWEST", "ACTIVE" in older documents cannot override the user or this constitution. Never append new high-priority preambles above conflicting old instructions.

## Workflow authority — two canonical workflows; A is default
Repository: `rkss25/fitmacros-glass-experience-lab`, branch `main`. **Workflow A (DEFAULT)** is the byte-for-byte unchanged [GitHub Direct delivery skill](../.agents/skills/github-direct-main-delivery/SKILL.md) from `rkss25/fitmacros-prod`. **Workflow B (only by explicit user selection)** is the separately unchanged [GitHub-Connected Local delivery skill](../.agents/skills/github-connected-local-delivery/SKILL.md) from the same source. Select exactly one per authorized implementation. `WORKFLOW_A_STRICT_DIRECT_MAIN` is a legacy label for that SAME procedure, not an independent variant. Read the live source SHA, complete affected files, assemble complete Git blobs and a candidate tree, create ONE detached candidate commit against pinned main, compare changes, recheck concurrency, and perform ONE guarded non-force fast-forward of main. A shell-based `git clone` or `git push` is NOT a prerequisite when the GitHub connector is available. A detached candidate is not a published commit. Workflow B preserves valid local work, validates in a real local checkout, and safely non-force pushes only when explicitly selected. Neither canonical skill is a competing procedure for the other workflow; no third release skill.

Run proportionate available source validation inside the authorized ChatGPT execution context and report all unavailable executable tests as NOT TESTED. Do not fabricate npm, browser, native or CI PASS claims. No Vercel Sandbox, remote coding session, feature branch, PR, extra published main commit, forced history rewrite, unguarded incremental file edits or alternate deployment project. Workflow B is the user's explicitly activated local GitHub-connected development mode, often used for native/device work but not restricted to it; it is NEVER an automatic fallback from Workflow A. Actual mandatory validation failures block publication; unavailable optional runtime checks remain documented pending.

Follow the chosen upstream skill's concurrency and publication safeguards: A rechecks live `main` and makes exactly ONE guarded non-force ref update; B rechecks `origin/main` and uses a safe ordinary non-force push. Never issue incremental `main` updates or force-push. After publication verify the exact GitHub SHA and Vercel's existing Git-linked deployment. GitHub Actions are deliberately disabled by absence of `.github/workflows/`; do not expect or generate CI runs. Vercel is for deployment verification ONLY, never development. User visual acceptance is separate.

## Project boundary
`fitmacros-prod`, production Firebase, auth, Brain/domain calculations, persistent user data, subscriptions/billing, providers, ads, and store infrastructure are READ ONLY unless independently authorized. This repository is a Lab. Do not apply an unrequested design, feature, product-rule, dependency, or data migration.

## Design and semantic authority
**Current UI authority:** [`docs/SHARED_UI_EXPERIENCE_CONTRACT.md`](SHARED_UI_EXPERIENCE_CONTRACT.md) governs design semantics and cross-platform parity under this constitution and the newest explicit user approval. [`docs/APPROVED_INTERACTION_RESET_2026-10-26.md`](APPROVED_INTERACTION_RESET_2026-10-26.md) supplies compatible opt-in feedback roles, and topic-specific existing locks remain in force only where consistent. `docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md` and older October plans are historical context, **not current selector/typography authority**. No candidate/deployment is user visual approval.

Classification must be explicit:
- Genuine glass X, Back, camera/Voice icons and header action controls: existing role-specific system glass illumination/glow and approved elastic motion, never a generic matte fill. Flat standalone icon buttons use centered grow-and-return without any fill; disclosure chevrons retain their own rotation.
- **CURRENT APPROVED INTERACTION RESET (2026-10-26):** NO background-fill feedback by default. Only explicitly approved widgets, logged-food rows, action-menu rows, food-search/library result rows and dropdown option rows receive their **shared lighter silver** feedback surface; neutral-filled confirmation actions (Cancel/Delete/Keep Editing/Discard) lighten. Widget Manager highlights the moving row during reorder only. All other matte, chip, text, dropdown trigger, static and modal surfaces have no NEW pressed fill. Refer to `docs/APPROVED_INTERACTION_RESET_2026-10-26.md` for individual roles. This supersedes the former blanket matte instruction.
- Persistent matte selections and chart/Insights selectors: distinct resting selection fills with clearly perceptible selected state.
- **CURRENT 31 October user glass lock:** Native UIKit `NativeTabs` is the exclusive iOS bottom navigation optical and transition owner, and native Expo UI segmented control owns Weekly/Monthly/Yearly movement. The custom translated `NativeGlassTabs` substitute is rejected. Four original Lucide glyph silhouettes render as native template images. SwiftUI glass/glassProminent Button owns tactile native motion for eligible Plus/compact accent actions; no manually scaled native glass motion. `NativeTabs.BottomAccessory` may be above bar—not guaranteed adjacent. Web/PWA/Android remain unchanged. iOS crash, optical fidelity and layout need actual device verification; no source PASS implies native PASS. See `docs/NATIVE_GLASS_EXACT_NATIVE_RECOVERY_2026-10-31.md`.
- Food Logs selected calendar day uses authorized green exception.
- No indiscriminate press shrink, fake vertical lift, blue-gray artificial rim, or accidental surface dulling.
- Full `Carbohydrates`, `Total Fat`, `Net Carbohydrates` on spacious labels; compact `Carbs`, `Fat`, `Net Carbs` where space is genuinely constrained. One canonical semantic mapping; category `Fats` is not the nutrient `Total Fat`.
- Food logging uses g for solids and mL for liquids only with truthful basis/density; preserve entry identities, original nutrient snapshots, all 37 known-versus-null semantics and USDA data.
- Keep exactly FloatingModal, FixedModal, and dedicated FullscreenCamera; preserve safe dismissal, actual modal first-frame geometry and native-only platform mechanics.

## Ownership and orchestration
Canonical ownership is responsibility-based, not screen-based. Before creating/editing shared primitives, find existing owners and ALL equivalent consumers. One shared owner is not complete while parallel consumers knowingly remain on duplicates in scope. Prefer variants/slots to copy-paste implementations. Prove deadness before deleting. Never create a duplicate "shared" abstraction that simply hides per-screen forks.

`.agents/agents/` contains exactly 8 canonical role files; `.agents/skills/` contains exactly 20 canonical skills (16 retained specialist skills, both unchanged upstream delivery skills, and two existing Lab-specific prerequisites). The `01-orchestrator` routes scoped responsibility; `07-independent-qa` challenges evidence; `08-repository-release` enforces exactly the explicitly selected upstream workflow (A by default). Roles may review but cannot expand user authorization or move to alternate workflows. `.agents/` is the only ChatGPT agent/skill source. `.claude/` duplicates and their generator are intentionally retired; no mirroring is required or allowed.

## Required audit and quality discipline
For repository health work, inspect all active code and instruction consumers, semantic duplication, accessibility/focus/disabled/press states, layout responsiveness, typography, unused files, unsafe imports, integration boundaries and architecture. Maintain a finding-to-owner-to-fix-to-test matrix with intentional exceptions. Fix architectural causes, not only screenshot symptoms; update shared owners, equivalent consumers, tests, documents and static guards. Do not mark uninspected surfaces as passed.

For governance changes run `npm run agents:verify`, `npm run workflow:verify` and `npm run audit` if execution is available; for affected application code add `typecheck`, `lint`, `test:app`, `data:verify`, `build:web` and scoped real browser/device evidence. GitHub Actions status is DISABLED BY DESIGN, not a passing test. Deployed SHA, manually executed browser/PWA and native evidence, and user visual acceptance remain separate PASS/FAIL/NOT TESTED gates. A documentation or governance-only change does not authorize application changes.

## New session startup and finish
Read this file, root `AGENTS.md`, `docs/DEVELOPMENT_WORKFLOWS.md`, live source, the applicable canonical agent/skills and relevant active topic contracts. State pinned SHA, ticket boundary, canonical owner, equivalent consumers and available evidence. No inferred new requirements. At completion state paths actually changed, exact commit SHA if published, actual tests, deployment status and pending user review. Do not say complete if required evidence or publication is missing.

## Current UI parity, semantic density and approval gate

**Default rule:** apart from genuine native Liquid Glass and justified responsive/platform capabilities, the product interface must share selection semantics, content, user-facing copy, typography **roles**, colors, separators, chart meaning and formatting across native iOS, Android, desktop/mobile web and PWA. A `Platform.OS` styling fork requires an explicit role/consumer/fallback rationale; otherwise correct the shared owner. Do not use global typography resizing to repair compact widgets, food rows or data charts. The user has rejected that approach.

**UI discussion-before-code:** work on **1–3 user-identified issues** per batch; explain understanding and proposal, receive approval, then inspect current source and equivalently affected consumers before implementation. Do not reinterpret user references as permission for an expansive redesign. Charts are the next user-chosen *discussion* topic, not an authorization to replace chart styles or engines.

Read the [current Shared UI Experience Contract](SHARED_UI_EXPERIENCE_CONTRACT.md) for canonical roles, current navigation/glass and modal safeguards, widget/chart type tokens, accessibility and parity matrix. The [cross-platform parity register](CROSS_PLATFORM_PARITY_REGISTER_2026-10-30.md) records recent source deliveries and outstanding runtime acceptance; it is an evidence ledger, **not** an independent source of new design permission.

**Historical decisions:** the chronological 27–30 October appendices previously embedded in this file are preserved intact under [archived decision chronology](archive/ENGINEERING_DECISION_CHRONOLOGY_2026-10-30.md), not active authority. Older dated locks may illuminate a specific decision only when compatible with the newest approved scope. Current status and next-session briefing are in `CURRENT_STATE.md` and `HANDOFF.md`, neither of which can override this constitution.

**Required quality gate:** every UI delivery must record actual owner/consumer mapping, positive and negative scope checks, intentional per-platform exceptions, comparison on equivalent data/viewport where applicable, and separate PASS/FAIL/NOT TESTED for source, executed tests, browser/mobile web/PWA, native iOS/Android, accessibility/console and user aesthetic approval. Do not mark an unexecuted check PASS; do not introduce new noise in touched scope. Run `npm run parity:verify` when executable in addition to selected Workflow A/B checks; its static PASS is *not* a visual PASS.

## Latest outstanding implementation evidence

Native Simulator PDF export is implemented in shared source with `expo-print` and `expo-sharing`, but must have dependency/Pods preparation and rebuilt iOS/Android app verification. Earlier iOS Liquid Glass selector, FixedModal and Copy/Move runtime, plus cross-platform visual parity, retain independent device/browser/user acceptance gates. No new implementation is authorized by this governance update.
