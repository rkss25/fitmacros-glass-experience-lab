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
Current interaction/material correction: `docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md`, with the approved scope in `docs/OCT24_CONTROLLED_CORRECTIONS.md`; older dated files are only supporting evidence where consistent. Preserve `docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md` for compatible specific locks. Do not treat any implementation candidate or deployment as user visual approval.

Classification must be explicit:
- Genuine glass X, Back, camera/Voice icons and header action controls: existing role-specific system glass illumination/glow and approved elastic motion, never a generic matte fill. Flat standalone icon buttons use centered grow-and-return without any fill; disclosure chevrons retain their own rotation.
- **CURRENT APPROVED INTERACTION RESET (2026-10-26):** NO background-fill feedback by default. Only explicitly approved widgets, logged-food rows, action-menu rows, food-search/library result rows and dropdown option rows darken their own surface; neutral-filled confirmation actions (Cancel/Delete/Keep Editing/Discard) lighten. Widget Manager highlights the moving row during reorder only. All other matte, chip, text, dropdown trigger, static and modal surfaces have no NEW pressed fill. Refer to `docs/APPROVED_INTERACTION_RESET_2026-10-26.md` for individual roles. This supersedes the former blanket matte instruction.
- Persistent matte selections and chart/Insights selectors: distinct resting selection fills with clearly perceptible selected state.
- Sliding navigation/period highlight (2026-10-28 approval): translucent light-silver matte at rest everywhere; morph/stretch with native system Liquid Glass on supported iOS during motion and blurred glass fallback on web/PWA/Android while moving; return to flat on settle. Preserve 285 ms bottom-navigation glide, tab navigation semantics and Reduce Motion/Transparency. Central Plus uniquely owns anchored hold-drag stretch; ordinary accent Check uses the same `GlassControl` behavior as X/Back without the Plus gesture.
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

## 27 October 2026 — explicit native-iOS interaction expansion

The user subsequently authorized bringing the native Liquid Glass gesture/hold experience into the **actual iOS implementation**, rather than limiting work to the isolated pilot, while expressly preserving all established web/PWA/Android experiences. This later authorization supersedes only the earlier *pilot-only* migration gate; it does **not** constitute iPhone runtime or visual acceptance.

- On iOS only, bottom navigation and metric period tabs use the canonical `src/ui/NativeScrubTabs.ios.tsx` UI-thread draggable indicator. The selector is matte at rest; genuine un-tinted native `GlassView` is visible during movement/settle when supported and transparency is permitted. On gesture release, exactly one route/period update occurs; no route changes mid-drag. Reduce Motion/Transparency use simplified or matte fallback.
- Web/PWA/Android retain the exact existing `Shell.tsx` `Animated.timing(position,...duration:285)` bottom navigation, `SlidingSelectionFill`, and `app/metric.tsx` spring selection; the new non-iOS selector is a no-op fallback.
- On iOS only, compact `GlassControl` icon actions default to informative hold previews; release following a hold never executes the command. Header pill icons and Log Food Plus use their own specialized previews. Full-width actions do **not** expand into tiny icon pills. Accessibility names remain independent of hold.
- On iOS only, synthetic press-action dispatch dwell is removed for `usePressPop` controls and capped at 60ms for `useMattePress` controls. Other platforms keep their current 155/150ms defaults and existing feedback.
- The pilot remains accessible for visual A/B comparison; the full native app is the new interaction source, but **physical-device QA remains OPEN**. There must be no claims that native glass optics, real drag/drop, long-hold, crash prevention, voice or camera have passed solely because web tests or Vercel passed.

## 28 October 2026 — approved FoodNoms-grounded Plus/selector correction

This supersedes the 27 October selector optical appearance at rest, the web/Android moving selector material, and the former shared native accent gesture only; it does not change the navigation timing, destination semantics, other glass controls, data or native pilot. The native NativeScrubTabs.ios.tsx selector remains the only native gesture owner. The shared SlidingSelectionFill owns flat/rest and glass/movement on all platforms. Central Plus uses its unique anchored-blob drag gesture; Check is a normal solid-accent GlassControl action. Native iOS and visual fidelity are **not verified** until physical-device evidence is captured. See docs/PLUS_SELECTOR_MOTION_2026-10-28.md.
