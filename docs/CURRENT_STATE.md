# Current state — 20 October 2026

## Active objective
**UI/UX-FIRST, REAL INTERACTIVE LAB APPLICATION ON SAMPLE DATA.** Approved focus update: build fully functional end-to-end fitmacros behavior and premium Apple HIG-informed adaptive interfaces, with locally persistent demo state and a small authentic bundled USDA catalog. No static mockup screens, fake buttons or shells. Firebase/advanced caching, live food/AI APIs, commercial and production services are deferred. See `docs/DECISIONS.md` and `AGENTS.md`.

## Repository baselines and actual implemented state
- Lab original foundation before work: `17940615e2425f2c60b471639e983308f608667b`.
- Phase 0 foundation committed to Lab `main`: `3485c32ee65f1c9ebdc0e7029fb049a0d5e8320f`; foundation validation GitHub Actions run `39355804049` **PASS** (5/5 harness tests). Deployment workflow run `39355825400` succeeded but the *deployment check was NOT APPLICABLE*, since there is no app.
- The **current objective-governance commit is a later commit**: query live `main` HEAD; never invent a SHA in its own contents.
- Prod reference `main`: `86d83e80d25dc0d50a86540606d21b313c5ad6b9` (read only).
- Eight canonical role definitions, 17 skills and generated Claude adapters committed; validation passed. **Actual Claude runner/subagent invocation NOT TESTED**.
- **No Lab `app/` or `src/` yet**. Actual demo account, local state, Insights widgets, USDA catalog, onboarding, food log and cross-platform UI **NOT IMPLEMENTED**. This update changes goals only, not the application.

## Integration and runtime gate status
- Expo install, web export, browser screenshots, iOS/Android/PWA runtime: NOT TESTED (no app yet).
- Live Firebase/Firestore/USDA API/AI/caching integrations: DEFERRED by user; no production writes authorized.
- Existing Vercel Lab project: `prj_G1aTSVUtXPQSZMHi4M9XvQEaY3gE`, team `team_xPcMj8sbulV4LPuyj942YEro`. Project-scoped inspection/deploy listing returned 403 `ronelkssanchez-9389s-projects`; Git link, production branch, new deployment SHA and lab URL unverified.

## Next work
Bootstrap a true Expo/React Native strict TypeScript app with runtime tests, integrate **Continue as Demo User** and **Test Onboarding**, persistent demo store/reset controls, small attributed USDA food/verified barcode dataset and connected login→onboarding→food-log flow. Real rendered mobile/desktop QA is a release-critical gate; widget-driven Insights must be genuinely configurable when implemented. Preserve all existing skills/contracts and do not introduce production integrations.
