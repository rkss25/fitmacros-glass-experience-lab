# Native iOS repository cleanup implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. The user explicitly authorized inline execution and a single guarded Workflow A publication.

**Goal:** Remove confirmed native-iOS Lab legacy clutter and conflicting active instructions while preserving the hybrid app, all product functionality, and truthful evidence.

**Architecture:** Keep Metro iOS-specific resolution and shared domain models. Retire only code proven unreachable from active application imports; keep generic TypeScript compile-time guard companions and treat native SDK/Xcode behavior as untested until Mac acceptance.

**Tech Stack:** React Native 0.88.1, Expo SDK 58, TypeScript, SwiftUI/UIKit, Expo local native modules, GitHub Git object API.

**Spec:** [Cleanup mission and source of truth](../../ACTIVE_ENGINEERING_CONTRACT.md), [native architecture](../../IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [preservation](../../IMPLEMENTATION_PRESERVATION_REGISTER.md), [issue ledger](../../NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).

## Global constraints

- iOS only; no web, Android, PWA, Vercel, production changes, new workflows or PRs.
- Exactly three native tabs plus one system-prominent Plus; Simulator under Insights, same native segmented owner.
- Keep all 37 nutrients, stored state, Copy/Move/Copy Day, camera/voice, Simulator report and deep links.
- Workflow A default: one detached candidate, diff/concurrency checks, one guarded non-force main update.
- Do not claim Xcode/device/a11y/visual PASS without executed evidence.

## Review focus

1. Metro accidentally loading generic .tsx instead of .ios.tsx → explicit fail-closed guard, verify iOS bundle when runnable.
2. Local calendar bridge not linked → keep podspec/Swift, check actual CocoaPods and Swift on Mac.
3. Historical tests referencing deleted helpers → delete only their obsolete source-shape suites; verify remaining imports and active test script targets.
4. Feature regression from broad component deletion → restrict source deletion to orphaned import islands; keep active consumers and domain unchanged.
5. Governance routing conflict → preserve both upstream workflow skills, and validate file links and current governance error expectations.

## Task 1 — Pin source and inventory

- [x] Pin `main` at `13aafb998331cc7fb11a8363ac56fde060b574ad`.
- [x] Read root instructions, current policies, preservation register, quality gates, development workflows and relevant .agents/skills.
- [x] Inventory GitHub tree and inspect app/src relative imports, platform extension resolution and test categories.

## Task 2 — Retire unreachable platform source

**Files:** 6 detached-Plus family files, the fallback calendar and month wheel, the unused swipe helper; modify `DayCarousel.tsx`, `PeriodNavPill.tsx`, `DateCalendar.tsx`, `DateCalendar.ios.tsx`; create `DateCalendar.types.ts`.

- [x] Establish original consumer graph and retain canonical iOS owners.
- [x] Replace generic rendering fallbacks with fail-closed type-only companions.
- [x] Remove unused island files and preserve native picker/Plus functionality.
- [ ] Run full TypeScript/Metro checks (not available in this tool environment).

## Task 3 — Retire obsolete tests and browser dependencies

**Files:** Historical UI source-shape test paths enumerated in the [cleanup ledger](../../REPOSITORY_CLEANUP_2026-11-14.md), `tests/e2e/app.spec.ts`, `package.json`.

- [x] Classify each test against actual functional versus implementation-shape coverage.
- [x] Preserve domain/persistence/scenario/submission and governance test entrypoints.
- [x] Remove missing-fixture browser E2E and unused Playwright/server dependencies.
- [ ] Run `npm test`, `npm run test:ios:core` and dependency check (not available).

## Task 4 — Correct governance tests

**Files:** `tests/governance-consistency.test.mjs`, `tests/harness.test.mjs`.

- [x] Replace old five-tab mutated test input and error expectation with actual native three-plus-one governance.
- [x] Remove Vercel deployment validator check whose target no longer exists.
- [ ] Run actual Node governance tests after full-repo checkout.

## Task 5 — Reconcile documentation and skills

**Files:** AGENTS and current architecture/engineering/shared UI/state/decisions/handoff/quality files, archival snapshots, relevant editable skills and current cleanup ledger.

- [x] Preserve original active documents as archive snapshots / Git history.
- [x] Establish concise current iOS policy, owners, verification and handoff.
- [x] Remove misleading stale ‘latest’ authority headings from editable skills; preserve two upstream workflow skills unchanged.
- [ ] Execute full agent/governance/workflow link validation after checkout.

## Task 6 — Verify candidate and deliver

- [x] Assemble candidate Git blobs/tree with complete changed files and explicit deletions.
- [ ] Execute full TypeScript, lint, iOS JS bundle, domain and native checks (environment unavailable).
- [ ] Inspect exact candidate compare; verify one parent and no unrelated changes.
- [ ] Re-read main, guarded non-force publication if source/diff gates permit.
- [ ] Verify published SHA; record remaining P1/P2 and native/device gates.

**Ruling:** No speculative SwiftUI UI-owner migration, deletion of unverified Xcode assets, hand edits to Podfile.lock, package-lock fabrication or replacement pixel tests in cleanup. The missing execution environment limits claims and is reported, not hidden.
