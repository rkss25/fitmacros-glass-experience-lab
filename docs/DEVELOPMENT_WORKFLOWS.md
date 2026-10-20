# fitmacros Lab — working development procedures (revised 20 October 2026)

There are TWO workflows, no third. A = ChatGPT Direct GitHub (ACTIVE). B = Codex Local GitHub-Connected Repo (AVAILABLE for native/device work or complex debugging). Do not demand a clone, Work mode or a new publishing path when executing A. Fitmacros-prod is READ-ONLY.

## A — direct GitHub, complete request, user-led acceptance
1. Pin current Lab main SHA/tree; inspect the actual current repository, product constraints and COMPLETE approved scope in APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md. Create internal checklist. Never quietly shrink a fully approved request to icons, isolated components or one subfeature.
2. Assemble full updated affected-file blobs as ONE internally coherent candidate tree and commit based on pinned main. Preserve existing USDA/37-nutrient, source snapshots, date-effective targets, demo local history, logging/editor and widget CRUD. Review imports, types, navigation, accessible controls, state transitions and other callers before committing. No unrelated changes, new providers, generated assets, secrets or invented behavior.
3. Executor remains responsible for **code and repository hygiene**: reason through types and syntax, prevent new touched-scope warnings where feasible, maintain focused regression checks/documentation, keep features working. Tooling/type/lint/build/CI are diagnostic aids, not user acceptance. Avoid repeated long USDA-install/Playwright loops for trivial mistakes. Be explicit when a check is unrun or fails. Do not imply unverified source is clean.
4. Compare final candidate to base: exactly one complete coherent commit ahead, zero behind, approved-only paths. Recheck main and stop safely if moved. Fast-forward exactly once, guarded and non-force. No per-file main repair commits or destructive reset.
5. Confirm exact published main SHA and the linked Vercel Lab deployment (project prj_1lAX4B642GVtOON7h5TprFTNyHIO) has matching SHA and READY. Actions can run asynchronously. Deliver URL and clear actual completion/unverified statuses promptly, without blocking on repeated full automated suites.
6. **USER owns actual visual and functional validation.** Mark USER REVIEW PENDING until explicit approval. When user reports issues, correct real code efficiently in one bounded coherent new release. Tests and Vercel success do not override user feedback.

The user's testing responsibility is NOT permission to publish knowingly broken buttons, placeholder calculations masquerading as real, stale docs, or incomplete requested scope.

## B — local Codex GitHub checkout
Use an actual authenticated local clone with clean working tree/remote awareness. Preserve valid work, implement same full approved ticket, check and commit a coherent diff once, ordinary non-force git push only, then verify SHA/Vercel. Run relevant native tooling if this is explicitly chosen. User still performs final UI and functionality review. Never silently switch.

## 20 October lessons
- Failure: assistant interpreted full Food Logs/Insights approval as icons-only and published 51be87f6. Scope fidelity is mandatory.
- Failure: repeated heavyweight candidate CI/USDA downloads/Playwright runs for avoidable syntax, hooks, TypeScript and locator issues caused major delay. Code review/preflight should catch these; user does end validation.
- Success: GitHub direct tree/commit and guarded non-force main update, exact linked Vercel SHA. Keep this workflow simple.
- No invented independent agents or checks, no stale SHAs in authoritative source status, no new Workflow C.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.
