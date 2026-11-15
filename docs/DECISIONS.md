# Current decisions — fitmacros Glass Experience Lab

This is the current decision index, not a rewritten history. Previous contents are preserved in [the archived November 14 snapshot](archive/DECISIONS_PRE_CLEANUP_2026-11-14.md) and Git history. The [11 November shared experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) is historical where it differs from later approved iOS behavior.

## D1 — iOS-only hybrid

React Native / Expo SDK 58 supplies app integration, routing and appropriate content; SwiftUI/UIKit supplies authentic Apple navigation, menus, pickers, lists, sheets, Liquid Glass, system feedback and accessibility. Domain, persistence and nutrition remain in shared TypeScript. No web, PWA, Android or Vercel implementation or testing now. [Active contract](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md).

## D2 — Apple system-native appearance

No app-authored Liquid Glass clone, custom glass spring, selected-day lens, color-forced date grid, faux picker wheel, synthetic native selection/highlight or custom navigation transition. Apple standard controls are the appearance and motion authority. [Approved reset](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md).

## D3 — navigation and content

Exactly Logs | Insights | Library as ordinary native tabs, plus a separate untinted native system-prominent Plus that opens the existing full-page Log Food flow. Simulator is an Insights section via the same native segmented owner used for metric details. Keep legacy Outlook redirects and all preserved features.

## D4 — cleanup versus unverified UI conversion

Retire demonstrably inactive source/tests and document older implementation decisions as historical. Preserve compatibility/resolver/native integration and [all feature semantics](IMPLEMENTATION_PRESERVATION_REGISTER.md). Following the 15 November source migration, do not interpret source ownership changes as device-verified header/modal/feedback acceptance; native compilation and iPhone/VoiceOver checks remain required. [Issue register](NATIVE_IOS_ENGINEERING_AUDIT_2026-11-14.md); [cleanup details](REPOSITORY_CLEANUP_2026-11-14.md).

## D5 — evidence and delivery

**Workflow A default**, [GitHub Direct Main Delivery](../.agents/skills/github-direct-main-delivery/SKILL.md), one guarded non-force publication. **Workflow B only on explicit user selection** using [Connected Local Git Delivery](../.agents/skills/github-connected-local-delivery/SKILL.md). No altered upstream workflow skills, additional branch, Actions or deployment. Tests not executed remain NOT TESTED; Xcode/iPhone/VoiceOver/user visual PASS requires separate evidence. [Quality gates](QUALITY_GATES.md).
