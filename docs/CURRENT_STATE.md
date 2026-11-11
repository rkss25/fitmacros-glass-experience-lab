# Glass Lab - current state, 11 November 2026

**Approved architecture:** one premium cross-platform fitmacros experience; real Apple native iOS Liquid Glass; shared feature/data/design/ordinary motion; fallback polished without imitating Apple's glass optics. Read [master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) and [handoff](HANDOFF.md).

**Repository at start of governance batch:** `rkss25/fitmacros-glass-experience-lab` `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d`. Always re-pin live main before a new session. Previous web deployment for that SHA was READY, with typecheck/lint/build passing in Vercel logs; NOT native/device acceptance.

**Verified SOURCE:** 540 Git tree entries; current native `NativeTabs`, SwiftUI header, native date/menu wrappers; current RN fallback glass capsule/press owners, page-list/popup coupling, and old UI-regex enforcement. User's four screenshots document gray rows/icons and floating menu disagreement; cause requires rendered reproduction.

**This batch:** architecture/governance docs and skills reconcile latest direction; obsolete fallback visual-contract tests and oversized parity verifier targeted for retirement. **No UI source migration in this batch.** Some active fallback code still violates the *target* by design, and is scheduled in Phases 2–5 rather than silently declared fixed.

**NOT TESTED / PENDING:** full actual local npm suite, visual browser behavior on new commit, native iOS compile/physical iPhone/actual Liquid Glass optics and interactions, Android/PWA, accessibility, user acceptance. Web Vercel build status if available must be recorded after release. See [quality gates](QUALITY_GATES.md) and [cleanup ledger](CLEANUP_LEDGER.md).

## Phase 2 source checkpoint (11 November 2026)
Phase 1 source-backed audit was completed and Phase 2 implementation was approved. Native-first work is now **partially implemented**: secondary PageHeader create control uses the existing native SystemGlassAction adapter on supported iOS and FixedModal dirty dismiss uses the native Alert with fallback unchanged. See [Phase 2 ownership checkpoint](PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md). No Xcode/iPhone/browser/device validation has yet established acceptance. All other pending phases and the fallback glass cleanup remain pending; published commit must be recorded after Workflow A publication.
