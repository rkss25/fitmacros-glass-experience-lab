# Glass Lab — Durable Decisions (1 November 2026)

- **One canonical owner:** iOS Apple system components for calendar and meal menus; shared RN layout with platform fallbacks. No custom competing native calendar/selection menu.
- **No oversized checks:** iOS Source Meals and Destination both use compact native `Toggle` selection marks in the same `NativeValueMenu`; menu dismissal differs only for single/multiple.
- **Dates:** system graphical single DatePicker and MultiDatePicker for true iOS month/year behavior; accessible web/Android fallback is not misrepresented as native.
- **Copy vs Move:** same sheet, one date/meal selection only for Move, multiple destinations for Copy. Copy Day defaults to every populated source category selected (no All Meals command), original category preserved.
- **Modal:** one fixed-height bottom-task for Copy/Move/Copy Day/Go to Date, bounded scroll to last food on “Show Foods”; Total outlined like Destination, small separators and vertical name/quantity/macros. FixedModal remains 90%.
- **Navigation:** keep UIKit NativeTabs five positions, natural Liquid Glass behavior and single header capsule, no dummy strip or new Plus bar.
- **Workflow:** GitHub A direct-main default, B explicit only; prod read-only and Actions disabled. Tests/native/user acceptance are separately reported.
- Prior superseded decisions: [archived](archive/DECISIONS_PRE_RECOVERY_2026-11-01.md).

## 2 November — Batch 1 interaction policy

- Native Toggle change events are applied as `(meal, nextSelected)`, not inverted blindly. Duplicate desired-state notifications are idempotent; Move remains single selection; Copy and Copy Day remain multiple; source filtering never introduces an All Meals command.
- A mounted Go to Date sheet adopts the latest Logs date **on opening**, but does not overwrite a user-edited draft while still visible. The native Apple calendar and approved modal behavior are retained.
- No changes to native glass styling, tab navigation, or gesture recognizers without real device event evidence; actual tap reliability remains an independent acceptance gate.

## 2 November — Batch 1: stable header subscription identity

- Header action registration is owned once by `ScreenHeader` and `NavMotionProvider`. Scroll-only prop identity churn must not unregister/reregister the persistent native menu.
- A revision key includes displayed menu label, destructive role, system icon and share payload. Current callbacks are forwarded from a layout-synchronized ref so a stable registered action always runs the latest source handler.
- Preserve the approved single SwiftUI capsule, button roles, + route, animation and accessible menu entries. Expo's native tab bar-level dynamic `hidden` is supported; do not confuse it with changing individual `NativeTabs.Trigger hidden`, which may remount the navigator.

## 2 November — Batch 2 fallback-only visual behavior

- Pressing the web/PWA/Android header pill grows the **active icon only**; its single glass material remains dimensionally stable. The existing width spring still adjusts between one and multiple actions. Native iOS keeps its true system-drawn capsule unchanged.
- Fallback menu items are consistently left aligned in fixed icon/label columns; use existing `MatteAction` 150ms-equivalent feedback semantics and the `radii.floating / floatingInset / floatingOption` roles. No second bespoke press controller or global typography change.
- A header popup must close on navigation and stay closed when the prior route is revisited. Retain the current fixed popup anchor until actual browser evidence supports changing its presentation owner.
