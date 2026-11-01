> **1 November 2026 — canonical meal selector follow-up:** Retired unused `NativeDestinationMealPicker.ios.tsx` and `.tsx` adapters. All Copy/Move/Copy Day meal choices now use one `MealChoiceField` plus `NativeValueMenu` with identical Button/checkmark rows for single/multi on iOS; only native dismissal and caller options vary. Existing web/Android anchored fallback retained; tests guard against duplicated owners. Calendar and modal geometry are not changed by this follow-up.

> **1 November 2026 task recovery:** Removed the opaque bottom-task tab-bar cover, divergent bulk-Copy Destination suppression, alternate View Details presentation, bespoke red Clear Day action and no-scroll task constraint. Consolidated meal selection into one shared field for Copy Food/Meal/Day and Move; retained canonical Expo NativeTabs owner and date bridge. Updated the conflicting contract assertions. Older entries below are history; actual runtime device verification is outstanding.

# Phase 0 cleanup ledger (preflight 20 October 2026)

Baseline: Lab `17940615e2425f2c60b471639e983308f608667b`; original Git commit remains recoverable (no force push / no production change).

| Source | Action | Reason / blast radius |
| --- | --- | --- |
| Seven `docs/*_SPEC.md` plus reuse + architecture specs | KEEP all seven original files | Preserve approved product behavior and scientific caveats; no data migrations |
| `AGENTS.md`, `README.md` | REWRITE | Retire user-superseded design-only authorization and approval-loop text |
| `.agents/skills/apple-hig-ux/SKILL.md` | REWRITE | Implementation-ready HIG task/state guidance |
| `.agents/skills/cross-platform-consistency/SKILL.md` | DELETE | Superseded by adaptive-cross-platform-ui: strict pixel/structure parity contradicted user instruction |
| `.agents/skills/ux-quality-gate/SKILL.md` | DELETE | Merged into independent visual-accessibility-functional-qa, eliminates overlapping completion gates |
| `.agents/skills/icon-system-design/SKILL.md` | REWRITE | Preserve original editable-SVG-only intent when artwork explicitly requested; no artwork is approved |
| `.agents/skills/liquid-glass/SKILL.md` | REWRITE | Optional native-material expertise, not baseline style |
| New registry/adapters/CI/Node scripts/docs | ADD | No product runtime or dependencies affected |
| Rejected legacy implementation assets | NONE FOUND in Lab initial tracked tree | Only 14 tracked files, all docs/skills/entrypoints |
| Production repository | READ ONLY | No modifications, data, provider credentials or deployment access used |

Deletion proof: old paths exist in baseline tree; no code imports reference them because Lab has no app code. New entrypoints route only replacement skills. Inspect before/after with `git diff --name-status 17940615e2425f2c60b471639e983308f608667b..HEAD` and `npm run agents:verify`. Recover any deleted original from baseline commit.

## 25 October 2026 — approved ChatGPT Direct GitHub governance recovery

| Source | Action | Evidence / reason |
| --- | --- | --- |
| `.claude/agents/**` (8 files), `.claude/skills/**` (17 files) | DELETE | Exact generated duplicates of `.agents/`; user uses ChatGPT/Codex and expressly retired mirroring |
| `scripts/sync-agent-adapters.mjs` and `agents:sync` package entry | DELETE | Only generated retired Claude mirrors; all callers/tests updated |
| `.agents/skills/git-main-vercel-release/SKILL.md` | DELETE | Competing workflow authority; replaced by exact authoritative prod `github-direct-main-delivery` |
| `.agents/skills/github-direct-main-delivery/SKILL.md` | ADD UNMODIFIED | Copied source Git blob `e263f21eb5a1d83814d8f521f7df4a473f70558b` |
| Two prerequisite Lab skills + `docs/dev-rule/engineering-constitution.md` | ADD | Minimal path compatibility required by exact upstream skill; no production Preview rules |
| Role routing, active governance docs, checks/tests | UPDATE | Read canonical skill and fail on genuine workflow drift |
| Application and `fitmacros-prod` | KEEP / READ ONLY | No approved application or production changes |

## 25 October 2026 — GitHub Actions free-tier cost protection

| Retired path | Action | Reason and consumer impact |
| --- | --- | --- |
| `.github/workflows/validate.yml` | DELETE | Push-triggered npm install, full validation, Chromium/Playwright and uploaded artifacts consume included Actions minutes |
| `.github/workflows/native-android-apk.yml` | DELETE | Every main push initiated a costly Android APK build and artifact upload |
| `.github/workflows/browser-qa.yml` | DELETE | Chained browser QA duplicated web tests and used another GitHub-hosted runner |
| `.github/workflows/verify-deploy.yml` | DELETE | Chained hosted deployment check; existing Git-linked Vercel deployment can be verified directly |
| `scripts/verify-workflow-contract.mjs` / `tests/governance-contract.test.mjs` | UPDATE | Negative guard prevents reintroduction of `.github/workflows/` |
| Both exact-copied upstream workflow skills, application source, local test/build scripts, Vercel project | KEEP | Workflow A/B remain authoritative; local validation remains available; existing Vercel deployment is independent of Actions |

Deletion of repository workflow definitions does NOT erase historical GitHub Actions run records, saved artifacts, already consumed minutes or separate Vercel usage. Neither Vercel plan spending nor GitHub artifact deletion is claimed from this code change.
