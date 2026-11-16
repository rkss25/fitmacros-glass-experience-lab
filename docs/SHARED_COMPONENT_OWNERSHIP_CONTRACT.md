> **ACTIVE 16 NOVEMBER 2026 — iOS-ONLY LAB DECISION (supersedes older platform/fallback language below).** The authorized repository scope is native iOS only, retaining Expo/React Native for routing, state, data, persistence and business logic, with genuine SwiftUI/UIKit presentation. Android/web/PWA UI, their visual tests and Vercel deployment are RETIRED from active development; they are recoverable in Git history, not to be synchronized or rebuilt now. ONE CANONICAL COMPONENT PER SEMANTIC ROLE, reused by all active consumers; retain distinct Logs weekly navigation, general SwiftUI calendar and native wheel DOB picker. Three native tabs Logs / Insights / Library plus system-prominent Plus; Simulator is inside Insights. Contextual floating glass, bottom floating glass and non-glass fixed task sheets are different modal variants. Accent icon/Today pill are **glass** variants, not matte. Do not add competing press overlays, animated long-hold label replacement or duplicate screen implementations. Preserve approved data, logging and simulator behavior. Consult `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, `CANONICAL_SHARED_COMPONENT_REGISTRY.md`, and `IMPLEMENTATION_PRESERVATION_REGISTER.md`; `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is a historical cross-platform design record where it conflicts with this decision. Native build, install and physical-device QA remain NOT TESTED absent actual evidence.

# Shared component ownership contract — ACTIVE (16 November 2026)

**User-approved invariant: ONE CANONICAL COMPONENT PER SEMANTIC ROLE, reused everywhere it serves that role.** This is a mandatory engineering and review gate, not a design preference. It applies to every future UI fix, audit and handoff in the isolated `rkss25/fitmacros-glass-experience-lab` repository.

**Authority:** latest explicit user instruction, this contract, [AGENTS](../AGENTS.md), [engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [quality gates](QUALITY_GATES.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), and [native-first master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md). Keep canonical upstream Workflow A/B skills unchanged. Historical contradictory statements are superseded.

## Current platform boundary

- **Only native iOS UI is being actively refined**, while keeping the Expo/React Native application foundation, navigation integration, state, data and business logic: **hybrid**, not a full Swift rewrite.
- **One authoritative iOS renderer per semantic role**, using native SwiftUI/UIKit system controls, materials, feedback and interactions where appropriate. A shared RN interface name does not establish single iOS rendering ownership.
- **No silent native-to-RN fallback on iOS** for a control assigned to SwiftUI/UIKit. Missing native module/autolinking/compilation is an integration blocker, not permission to switch native appearance during runtime.
- Android/web/PWA UI development is **retired** in the current Lab. Preserve Expo packages, source semantics and shared domain functionality required for iOS; do not reintroduce a second active iOS rendering path. A non-iOS compatibility implementation can remain only when documented and unreachable on iOS.
- Distinct semantic roles (fixed sheet versus floating popup; page list versus contextual menu) may use appropriate different presentations from shared owners. Different platforms may use adapters. Neither justifies duplicate components for the *same native iOS role*.

## Mandatory workflow — every UI change

1. **Pin live main and inspect real code**. Before editing, identify the defect, one canonical owner, every active consumer, competing/alternate implementations, relevant platform bridge and protected behaviors. Search existing components before creating anything.
2. **Fix the owner once.** No per-screen workaround, parallel renderer or independent variant for the same role. If an existing duplicate is active, consolidate callers on the canonical owner while preserving features.
3. **Migrate and verify all consumers together**, including date/selection values, appearance, press/hold, safe area, accessibility, gestures, disabled states, screen states and callbacks. Avoid hidden duplication in platform or fallback branches.
4. **Document justified exceptions** at the owner boundary. An unresolved visual mismatch is not an exception. Keep small-fix batches scoped to 1–3 user-reported issues.
5. **Separate validation classes.** Run available code/source/type/lint and meaningful functional checks; inspect genuine Swift/Xcode/native build, rendered iPhone UI, light/dark, a11y and real gestures when available. Unexecuted checks remain NOT TESTED/PENDING. A commit, regex, or Vercel deployment is not iPhone user acceptance. No premature visual-style tests for exploratory designs.
6. **Every UI delivery must report:** baseline SHA; canonical owner; all consumers; duplicate resolution; exact changed files/commit; checks actually run; and unverified native/device/user-acceptance gates. **If ownership and consumers are not accounted for, do not claim the defect is fixed.**

## Current canonical component registry

The **single source of truth for active owners, consumers, semantic-role distinctions, and code consolidation** is the [Canonical Shared Component Registry](CANONICAL_SHARED_COMPONENT_REGISTRY.md). Do not create a separate per-screen or per-agent owner list. Recheck each row against the live GitHub `main` before editing.

The current source-consolidation work retains the sole SwiftUI calendar renderer, adds Expo calendar autolinking checks, selects a native SwiftUI fixed task sheet on iOS, and routes all isolated glass action consumers through the existing UIKit GlassView family. Non-iOS compatibility code is inactive under the iOS-only app configuration. This **does not** establish native compilation or device acceptance. A missing calendar module now surfaces a visible integration error rather than silently substituting a second iOS calendar.

**Still open:** freshly installing CocoaPods, Xcode/Swift compilation, real iPhone calendar and Plus hold behavior, fixed/floating modal curvature, light/dark accessibility, and user visual acceptance. Treat every unexecuted native/build check as **NOT TESTED**.

**This policy names owners; the component registry inventories them. Neither is a substitute for actual native rendering, testing or evidence.**
