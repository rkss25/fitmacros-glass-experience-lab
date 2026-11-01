# Glass Lab — Durable Decisions (1 November 2026)

- **One canonical owner:** iOS Apple system components for calendar and meal menus; shared RN layout with platform fallbacks. No custom competing native calendar/selection menu.
- **No oversized checks:** iOS Source Meals and Destination both use compact native `Toggle` selection marks in the same `NativeValueMenu`; menu dismissal differs only for single/multiple.
- **Dates:** system graphical single DatePicker and MultiDatePicker for true iOS month/year behavior; accessible web/Android fallback is not misrepresented as native.
- **Copy vs Move:** same sheet, one date/meal selection only for Move, multiple destinations for Copy. Copy Day defaults to every populated source category selected (no All Meals command), original category preserved.
- **Modal:** one fixed-height bottom-task for Copy/Move/Copy Day/Go to Date, bounded scroll to last food on “Show Foods”; Total outlined like Destination, small separators and vertical name/quantity/macros. FixedModal remains 90%.
- **Navigation:** keep UIKit NativeTabs five positions, natural Liquid Glass behavior and single header capsule, no dummy strip or new Plus bar.
- **Workflow:** GitHub A direct-main default, B explicit only; prod read-only and Actions disabled. Tests/native/user acceptance are separately reported.
- Prior superseded decisions: [archived](archive/DECISIONS_PRE_RECOVERY_2026-11-01.md).
