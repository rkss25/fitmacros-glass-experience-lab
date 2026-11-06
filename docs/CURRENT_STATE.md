# Glass Lab — Current verified status

**As reviewed on 4 November 2026:** Latest verified pre-governance GitHub main `aebf4e7449b66082a0d186ba7125a0b46c9eb005`. **Always inspect current main again** rather than assuming this SHA remains current. This document describes evidence, not an authorization to redesign.

## Verified from live source

- Expo SDK 58/React Native 0.88 Glass Experience Lab; real product/Firebase/billing and `fitmacros-prod` untouched.
- iOS uses one five-position UIKit `NativeTabs` bar (Logs / Insights / + / Outlook / Library) and one SwiftUI interactive Liquid Glass header capsule. Fallback header shares one capsule and route-aware action registration. No duplicate native glass buttons.
- Copy Food/Meal, Move Food/Meal and Copy Day use shared `FixedModal`. The top is measured from the persistent header capsule minus one logical point, clamped safely below camera inset; underlying header stays mounted, never forcibly hidden. Go to Date is content-sized `FloatingModal variant="calendar"`, no internal vertical scrolling.
- Header action regions and shared glass controls use the `usePressPop` feedback owner, shared 190ms fallback timing and native-system exception. The header's own capsule does not scale; browser Share is synchronous to retain user activation.
- Current 44pt X/Check positioning aims at matching 16pt fallback / 17pt native shell-to-action clearance, with original 68pt/78pt FixedModal header and 60pt calendar row **heights unchanged**. Continuous iOS corner roles are confined to outer modal shells.
- The native calendar uses actual graphical DatePicker/MultiDatePicker, compact native Toggle menu rows, no All Meals item, accurate copy/move semantics and recorded nutrient snapshots.
- Current neutral surfaces and blue fitmacros accent use [shared tokens](../src/ui/tokens.ts): light #F2F2F6 / #FFFFFF, dark #000000 / #1C1C1D, elevated #2C2C2D, accent #007AFF / #0A84FF. Nutrient colors are protected.

## Evidence classification

| Gate | Current known evidence |
| --- | --- |
| GitHub source ownership and pinned baseline | VERIFIED at the pre-governance checkpoint above |
| Prior Git-linked Vercel web deployment | Prior corrective commit reported READY; inspect **exact new SHA** on each delivery; not transferable evidence |
| Full npm audit, agent/workflow/parity verification, app/unit/browser tests for this governance change | NOT TESTED until executed |
| Swift compilation and physical iOS native glass/calendar | NOT TESTED in this governance review |
| Android, installed PWA, screen reader, safe areas and real rendered press/clearance comparison | NOT TESTED |
| User visual/interaction acceptance of November 4 motion/spacing | PENDING; do not call source or Vercel a visual PASS |

## Open work

- Independently verify rapid header-pill/single glass button pressed/released/reset behavior, real rendered FixedModal-versus-FloatingModal clearances and first-tap reliability, on relevant iPhones and fallback platforms.
- Keep any suspected mismatch as a finding, not a silent rollback or change during governance cleanup.
- [Current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) and [handoff](HANDOFF.md) own the present contract and follow-up.
- Historical daily status and release chronology are [archived intact](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md). Earlier source checkpoints remain in Git history.

## 6 November — header-only corrective source candidate
- Latest user-approved header-only correction targets visible fallback feedback and clipping, not navigation/modal/date/theme redesign. Fallback single-action header now scales one full existing glass material (icon, bloom, rim and halo) with overflow visible and a stationary 44pt hitbox. Four-action grouped header uses a 38pt inner animated visual, which remains within 44pt at 1.13x; the shared group capsule stays fixed.
- Fallback menu ownership now follows actual material availability: supported native SwiftUI uses its original system Menu; reduced-transparency/unavailable native glass uses the same RN popup as web/Android. Functional menu toggling handles rapid taps and route changes cancel queued stale press feedback; browser Share is still synchronous.
- The browser route regression test now expects only **current-route** actions on Logs, Insights, Library and Outlook, and checks the single/grouped fallback overflow bounds. The native SwiftUI header, navigation and modal code are unchanged.
- These are source-implementation claims; full npm tests and Vercel verification require separately observed results. Browser press-frame, native physical device, Android and user visual acceptance remain **NOT TESTED/PENDING** until recorded.
