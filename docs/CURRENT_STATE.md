# Glass Lab — Current verified status

**As reviewed on 6 November 2026:** Starting corrective GitHub main `e1f6cb2d5b20706ab89ef3d82bbbbc693103dfee`; the latest whole-capsule correction is a new Git-object candidate pending guarded publication. **Always inspect current main again** rather than assuming this SHA remains current. This document describes evidence, not an authorization to redesign.

## Verified from live source

- Expo SDK 58/React Native 0.88 Glass Experience Lab; real product/Firebase/billing and `fitmacros-prod` untouched.
- iOS uses one five-position UIKit `NativeTabs` bar (Logs / Insights / + / Outlook / Library) and one SwiftUI interactive Liquid Glass header capsule. Fallback header shares one capsule and route-aware action registration. No duplicate native glass buttons.
- Copy Food/Meal, Move Food/Meal and Copy Day use shared `FixedModal`. The top is measured from the persistent header capsule minus one logical point, clamped safely below camera inset; underlying header stays mounted, never forcibly hidden. Go to Date is content-sized `FloatingModal variant="calendar"`, no internal vertical scrolling.
- Header visual motion uses the existing `usePressPop` owner and shared 190ms fallback dwell: the **entire** capsule, its icons, rim/halo and bloom scale together on press for one through four actions. 44pt action hitboxes remain stationary and individually accessible; native system glass stays untouched. Browser Share is synchronous.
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

## 6 November — full-capsule corrective source candidate (supersedes previous 38pt design)
- **Latest user-approved corrective direction:** the previous grouped 38pt per-icon visual/glow treatment was rejected. Current source candidate uses uniform whole-capsule growth and full-surface bloom for any 1–4 fallback actions, separate fixed 44pt Pressables and the existing route-aware capsule-width morph. The change does not redesign native Liquid Glass, modal layout, theme, dates or navigation.
- Fallback menu ownership now follows actual material availability: supported native SwiftUI uses its original system Menu; reduced-transparency/unavailable native glass uses the same RN popup as web/Android. Functional menu toggling handles rapid taps and route changes cancel queued stale press feedback; browser Share is still synchronous.
- Browser checks cover current-route action lists and whole-capsule press scaling versus unchanged 44pt hitboxes. Source and build checks must be distinguished from real iPhone/web/Android motion and user visual acceptance.
- These are source-implementation claims; full npm tests and Vercel verification require separately observed results. Browser press-frame, native physical device, Android and user visual acceptance remain **NOT TESTED/PENDING** until recorded.
