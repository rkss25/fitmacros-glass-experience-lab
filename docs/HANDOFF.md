# Handoff — native iOS Lab, after source repository cleanup

**Entry point:** re-pin latest GitHub main of `rkss25/fitmacros-glass-experience-lab`. The cleanup based on `13aafb998331cc7fb11a8363ac56fde060b574ad` is described in [the repository cleanup register](REPOSITORY_CLEANUP_2026-11-14.md). The old handoff has been archived at [the pre-cleanup snapshot](archive/HANDOFF_PRE_CLEANUP_2026-11-14.md).

## Read these in order

1. [root AGENTS](../AGENTS.md) and [Apple-standard reset](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md).
2. [iOS-only execution](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [architecture](ARCHITECTURE.md), [shared UX](SHARED_UI_EXPERIENCE_CONTRACT.md).
3. [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](QUALITY_GATES.md), [current state](CURRENT_STATE.md), [decisions](DECISIONS.md), [native issue audit](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).
4. Relevant .agents/skills/ instructions and actual source files at pinned main. The older [11 November shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical when inconsistent with current direction.

## Current boundaries

The app is native iOS only (Expo SDK 58 + SwiftUI/UIKit), with Logs/Insights/Library and a system-prominent Plus. Simulator remains under Insights. Apple's system components own native control appearance/feedback. Business logic, all 37 nutrients, persistent diary, Copy/Move/Copy Day, library, camera/voice, Goals, charts, Simulator and PDF report must remain intact.

Legacy custom date-strip, month-wheel and detached-Plus implementation islands were retired from iOS execution; generic TypeScript resolution guards remain where needed. Historical source-shape visual tests and a broken browser E2E fixture were removed without replacing them with premature geometry snapshots. This cleanup is a SOURCE action, not a device acceptance.

## Next engineering action

Reconcile the stale `ios/Podfile.lock` on a Mac by genuinely running `npm run ios:prepare`, verify local `FitmacrosCalendar` module registration, compile with Xcode, then exercise native date/month bounds, Copy/Move/Copy Day, Plus, native menus/lists/segments, camera/voice and Simulator export. The P1 Shell header/native toolbar, RN modal presentation and feedback ownership remain OPEN; address them as coordinated native migration, never by silent functionality deletion.

## Delivery and validation

**Workflow A is the default** [GitHub Direct Main](../.agents/skills/github-direct-main-delivery/SKILL.md); **Workflow B requires explicit user selection** [Connected Local Git](../.agents/skills/github-connected-local-delivery/SKILL.md). One complete guarded candidate; no browser/Vercel work and no production writes. Run TS, ESLint, domain/governance tests and iOS JS bundle wherever possible; native build, iPhone, Dynamic Type and VoiceOver have separate acceptance statuses. Do not promote unexecuted tests to PASS.
