# Glass Lab — development workflow and plugin responsibilities

**Current native iOS-only operating procedure (14 November 2026).** Read [AGENTS](../AGENTS.md), [Apple-native design authority](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [architecture](ARCHITECTURE.md), [quality gates](QUALITY_GATES.md) and [preservation](IMPLEMENTATION_PRESERVATION_REGISTER.md). The historical [11 November shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is provenance, not current authority.

## Select exactly one GitHub publication workflow

**Workflow A is the default:** [GitHub Direct Main Delivery](../.agents/skills/github-direct-main-delivery/SKILL.md). The upstream procedure is immutable. Fetch real current main, pin source and review consumers; assemble complete updated Git blobs and one detached candidate; run available checks; compare the whole diff; recheck main; use one guarded non-force fast-forward; verify the published SHA. A shell checkout is not a prerequisite and a detached candidate is not a publication.

**Workflow B requires explicit user selection:** [GitHub Connected Local Delivery](../.agents/skills/github-connected-local-delivery/SKILL.md). The upstream procedure is immutable. It inspects the user's real local checkout and origin, preserves existing tracked/untracked work, verifies locally and uses a safe normal non-force push. Never automatically switch to B because A has limited execution capabilities.

Both workflows use the [Lab constitution](dev-rule/engineering-constitution.md), [development alignment skill](../.agents/skills/fitmacros-development-alignment/SKILL.md), and [incremental delivery skill](../.agents/skills/fitmacros-incremental-delivery/SKILL.md). No competing release skills, branches, PRs, partial main edits, GitHub Actions or production repository updates.

## Connected integrations and evidence

| Integration | Appropriate role | Proof of real use |
| --- | --- | --- |
| GitHub | Authoritative source; current SHA; full file/tree/diff; guarded candidate and publication | Exact returned SHA and changed-file list |
| Superpowers | Optional installed process skills for planning, root cause, execution and verification | Name of skill successfully loaded and actual steps followed |
| Context7 | Version-matched Expo SDK 58, React Native, Expo UI, Expo Modules and other library documentation | Library ID/version, query and referenced upstream URL; verify against installed dependencies |
| Figma | Read an actual user-approved design file/node for shared layout/tokens when available | Exact file/node and inspected result, or NOT REVIEWED / unavailable |

Do not infer invocation from a plugin tag. Do not claim a Figma file was reviewed if no file key or accessible approved node exists. Figma never overrides Apple's native material, controls, system motion or accessibility. For Apple-specific APIs cross-check the official [SwiftUI documentation](https://developer.apple.com/documentation/swiftui) and [adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass). Expo version-matched sources include the [SDK 58 Expo UI tutorial](https://github.com/expo/expo/blob/expo@58.0.22/docs/pages/tutorial/build-a-screen.mdx) and [local module autolinking](https://github.com/expo/expo/blob/expo@58.0.22/docs/pages/modules/autolinking.mdx). A documentation example does not establish a working native build.

## One engineering cycle

1. **Ground:** pin main, read canonical docs, source files and all consumers, classify requested behavior and protected state.
2. **Diagnose:** record root cause, exact existing owner, duplicated responsibility, negative/edge cases and API compatibility.
3. **Implement:** make the smallest safe coherent change; share app/domain semantics and delegate genuine system UI to SwiftUI/UIKit.
4. **Verify:** inspect changed files and full diff; run available TS/ESLint, functional/domain, governance/agent/workflow and iOS JS bundle checks. For native gates run CocoaPods, Xcode and actual iPhone interactions where available. Never infer a later gate from an earlier one.
5. **Deliver:** use one selected upstream workflow; record exact commit and all unexecuted gates; update current state, architecture only when ownership changes, decisions only when a decision changes, and handoff.
6. **Continue:** preserve pending P1/P2 and feature gates without duplicating historical handoffs.

## iOS-only and cost boundaries

The active build/UX target is native iOS; fallback web/Android/PWA and Vercel preview/deployment are deferred. Keep the existing `vercel.json` ignore guard; do not start a deployment or rely on an old browser preview. GitHub-hosted Actions workflows intentionally remain absent for cost control; this absence is not a passing test.

Use `npm run agents:verify`, `npm run workflow:verify`, `npm run governance:verify`, `npm run typecheck`, `npm run lint`, `npm run test:ios:core`, `npm run ios:bundle` and other relevant gates when an executable environment is actually available. Follow [quality gates](QUALITY_GATES.md) for separate iOS device/visual evidence. A connector-only session may establish source checks but not build or device PASS.

## Governance maintenance

The repository has exactly eight canonical agent files and twenty canonical skill directories under .agents/. There is no .claude mirror and no generated agent adapter. Improve only repository-owned skills; never modify the two byte-identical upstream GitHub workflow skills or third-party plugin skills. Historical audits stay recoverable under docs/archive or Git history. Current rules must point to AGENTS, not another dated override.
