# fitmacros Glass Experience Lab — active agent instructions

**Effective 14 November 2026.** This is the isolated Lab repository, not the production fitmacros application. The only supported runtime and UX target is **native iOS**, using React Native / Expo SDK 58 with SwiftUI/UIKit. Apple's system controls, native Liquid Glass, animation, navigation and accessibility behavior are the design authority.

## Read order and precedence

1. The user's latest explicit decision.
2. This file and [Apple-standard native policy](docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md).
3. [iOS-only execution contract](docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [architecture](docs/ARCHITECTURE.md), [engineering](docs/ACTIVE_ENGINEERING_CONTRACT.md) and [shared UX](docs/SHARED_UI_EXPERIENCE_CONTRACT.md).
4. [Preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](docs/QUALITY_GATES.md), [current state](docs/CURRENT_STATE.md), [decisions](docs/DECISIONS.md), [handoff](docs/HANDOFF.md), and [native audit](docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md).
5. Relevant canonical .agents/skills/ files. The 11 November [native-first shared-experience plan](docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) and dated reports are **historical context only** where they conflict with current iOS policy.

## Protected implementation

- Exactly three native destinations: Logs, Insights and Library. One separate native system-prominent Plus activates the existing full-page Log Food flow. No fake glass overlay or fourth content destination.
- Insights | Simulator and metric detail periods use the same Apple system segmented-control owner.
- Native dates use the Apple DatePicker and MultiDatePicker. Do not recreate day highlights, custom picker wheels, glass physics, press feedback or system transitions.
- Keep React Native screen content and routing, native SwiftUI/UIKit presentation, and shared TypeScript domain logic in their correct layers. Maintain all 37 nutrients, persisted data, logging, Copy/Move/Copy Day, camera/voice, Goals, Simulator and export. Complete unfinished features; never delete them to simplify architecture.
- Source-only changes cannot certify actual Swift compilation, iPhone layout, native menu behavior, VoiceOver or user visual acceptance.

## Foodnoms-referenced visual recovery (14 November 2026)

The user's newer instruction elevates the ten user-supplied Foodnoms screenshots and their REFERENCE_MAP.md to **primary visual-structure references** for typography, content grouping, gutters, row anatomy, card proportions and sheet composition; `IMG_6736.jpeg` is a fitmacros comparator, not Foodnoms. Apply transferable patterns with real shared components and Apple-native behavior. Do not copy Foodnoms branding, assets, text, orange accent, navigation destinations or business logic. This supersedes earlier contradictory content-visual styling, **not** Apple-native system-control ownership or protected fitmacros behavior. See [visual recovery contract](docs/FOODNOMS_VISUAL_RECOVERY_2026-11-14.md). Screenshots are not runtime evidence.

## Verification and connector discipline

Follow the existing [development workflow](docs/DEVELOPMENT_WORKFLOWS.md) and [quality gates](docs/QUALITY_GATES.md). **Connected** never means **invoked**: record actual GitHub, Superpowers, Context7 and Figma calls separately. GitHub main and the approved user decisions are source authority, not tool-generated suggestions. Superpowers supplies process guidance when available, not a competing release workflow. For framework/API changes, use version-matched Context7 documentation and confirm Apple-specific behavior through official Apple documentation. Figma is optional and read-only for this engineering work: inspect a specific approved file/node only when actually supplied and accessible; no file means design reference NOT REVIEWED. Never make Figma a prerequisite for native Apple-standard system controls.

Before each meaningful implementation, identify the single owner, all consumers, data/event semantics, shared and native boundaries, and evidence that would prove the fix. Update source-owner docs when owners change, decisions only when approved choices change, status/handoff after every delivery, and tests only to protect durable behavior. Do not copy the same authority statement into every historical report. Keep future instructions at the current canonical file paths.

## Repository procedure

**Workflow A is the default**: follow [GitHub Direct Main Delivery](.agents/skills/github-direct-main-delivery/SKILL.md) exactly. **Workflow B requires explicit user selection** and uses [Connected Local Git Delivery](.agents/skills/github-connected-local-delivery/SKILL.md). Preserve both upstream skills byte-for-byte. Build and review one detached complete candidate, run available checks, re-pin main, and use one guarded non-force publication. Never incrementally edit main or introduce another release method.

Read [development alignment](.agents/skills/fitmacros-development-alignment/SKILL.md), [incremental delivery](.agents/skills/fitmacros-incremental-delivery/SKILL.md), the [engineering constitution](docs/dev-rule/engineering-constitution.md), and the relevant native/repository/accessibility skills. Keep eight canonical agents and twenty canonical skills. No duplicate agent mirrors or additional CI workflows.

**iOS only:** no web, Android, PWA or Vercel testing/deployment work. Retain the existing Vercel ignore guard. A source, TypeScript or iOS JS bundle check is not a real-device pass.

## Open risks and cleanup record

[Current audit and unresolved P1/P2](docs/NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md) · [Repository cleanup ledger](docs/REPOSITORY_CLEANUP_2026-11-14.md). In particular, the native calendar requires linked CocoaPods/Xcode verification; Shell/header, RN modal, feedback and keyboard/native accessibility ownership remain open. See [handoff](docs/HANDOFF.md).
