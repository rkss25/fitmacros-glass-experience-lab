# Historical snapshot — not current instructions

Original file README.md at pinned GitHub SHA f9a6d7fdc18adfab47a762eedf52e90a8b6472f6.

# fitmacros — Glass Experience Lab

This is an interactive cross-platform Lab using realistic **local demo data**, not the production fitmacros application. GitHub `rkss25/fitmacros-glass-experience-lab` `main` is the source of truth.

**Start here:** [Active Engineering Constitution](docs/ACTIVE_ENGINEERING_CONTRACT.md), [current Shared UI Experience Contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [AGENTS](AGENTS.md), [two selectable workflows (A default)](docs/DEVELOPMENT_WORKFLOWS.md), [current handoff](docs/HANDOFF.md), [current state](docs/CURRENT_STATE.md), and [product contracts](docs/PRODUCT_CONTRACT.md). Older [interaction/theme material](docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md), dated plans and rejected attempts are historical evidence, not alternative active instructions.

**Approved native iOS and personal Library corrective integration:** [Ten deliverables, architecture and open device gates](docs/IOS_APPROVED_TEN_DELIVERABLES_2026-10-27.md). Supersedes earlier iOS flat-at-rest selector behavior only where explicitly authorized. Non-iOS visual branches and both development workflows are protected.

**Native iOS F01–F12 corrective ledger:** [Engineering health, behavioral test evidence and remaining runtime blockers](docs/IOS_12_FINDING_CORRECTIVE_LEDGER_2026-10-27.md). The native device, reproducible dependency-lock and signing acceptance gates remain open.

**Native iOS live Liquid Glass interaction integration:** [Native scrub, hold, timing and evidence gates](docs/IOS_LIQUID_GLASS_LIVE_INTEGRATION_2026-10-27.md). iOS only; other platforms remain protected.

**Native iOS Liquid Glass interaction pilot:** [Research, architecture and iPhone acceptance](docs/IOS_LIQUID_GLASS_GESTURE_PILOT_2026-10-27.md). Access on iOS via More → Pages; the existing diagnostic pilot now reuses the live iOS selector owner while keeping its material comparison controls. Requires a fresh native build and a real-device review.

**Native iOS stabilization, 27 October:** [Native Quality Recovery Ledger](docs/IOS_NATIVE_QUALITY_RECOVERY_2026-10-27.md) and [Extended Native iOS Enhancement Gate](docs/IOS_NATIVE_ENHANCEMENT_IMPLEMENTATION_2026-10-27.md). The user's installed native iPhone build failed visual and functional acceptance. New source changes require a rebuilt signed app, crash/camera/speech verification and a separate user visual decision. Other platforms are protected baselines.

**Release methods:** [Workflow A — ChatGPT Direct GitHub](.agents/skills/github-direct-main-delivery/SKILL.md) is the default and uses complete pinned Git objects followed by ONE guarded non-force main update; [Workflow B — Local GitHub-Connected Repo](.agents/skills/github-connected-local-delivery/SKILL.md) is used only on explicit user selection and uses the user's real local checkout, local validation and safe non-force push. Both exact-copied original skills govern their own execution. Never use B as automatic A fallback. No required shell clone for A, Vercel Sandbox, feature branch, PR or production write. Vercel is only the existing Git-linked post-commit deployment. Browser/native tests and user visual acceptance are separate.

## Zero-automatic-Actions cost policy

This repository intentionally contains **no `.github/workflows/`**. Continuous Workflow A commits must NOT trigger GitHub-hosted npm/Playwright tests, Android APK builds, Actions artifacts, or deployment-verifier jobs. Workflow B uses the explicitly selected real local checkout for appropriate executable/browser/native validation. Retain useful npm test/build scripts for voluntary local execution; they do not themselves incur GitHub Actions charges. Do not recreate or manually trigger GitHub Actions workflows without explicit new user authorization. The existing Git-linked **Vercel production deployment** remains; it has separate plan limits and is not an Actions runner. Previously generated Actions artifacts/history may require separate cleanup or expiry.

## Local execution when available

```sh
npm install
npm run agents:verify
npm run parity:verify
npm run workflow:verify
npm run audit
npm run validate
npm run web
npm run build:web
```

## Current product capabilities (verify against actual source)

The Lab includes locally persistent demo onboarding and profile, food logging, configurable widgets and linked Insights, plus a bundled USDA catalog with 12,682 records and 37 nutrient slots. Demo experience is not production Firebase Auth. Barcode example support does not imply broad real-scanner or live-provider coverage. Preserve food-log identity and reported-versus-unknown semantics.

Web routes include `/`, `/onboarding`, `/today`, `/food-log`, `/insights`, `/library`, and `/settings`. Actual platform availability must be tested, not inferred.

## Agent ownership

The 8 canonical agent files and 20 canonical skills live under `.agents/`. `.claude/` mirrors have been retired. The orchestrator routes specialization, independent QA evaluates evidence, and release review enforces the selected canonical one-commit workflow. Run `npm run agents:verify` and `npm run workflow:verify` when Node execution is available.

**Status claims:** GitHub Actions are deliberately DISABLED, not PASS. Existing Vercel deployment, manually executed browser/PWA tests, native iOS/Android results and USER VISUAL ACCEPTANCE must be reported individually. Old commit-specific READY or visual rejection notes are not current evidence.
