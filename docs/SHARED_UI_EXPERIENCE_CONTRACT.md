# Glass Lab — Active Shared UI Experience Contract

**Single current visual authority (1 November 2026).** This follows [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md) and the user's latest explicit direction. [Archived prior contract](archive/SHARED_UI_EXPERIENCE_CONTRACT_PRE_RECOVERY_2026-11-01.md) is historical only.

## Canonical navigation and surface roles
- Native iOS: retain one UIKit `NativeTabs` system bottom bar with five positions (Logs, Insights, +, Outlook, Library), natural Liquid Glass material/selection/settling and original icon asset roles. No detached Plus, extra background strip, overlay mask or custom animated imitation. Non-iOS preserves accessible neutral fallback.
- Main header: one native glass capsule; scroll title shrink and subtitle reveal remain. Press response is slight icon pop/return, not glass-shape distortion. Preserve standard native period-selector behavior.
- `FixedModal` owns all Copy Food/Meal, Move Food/Meal and Copy Day presentations, remaining at 90% usable height with the established X/title/Check header and internal scrolling. “Show Foods” expands and scrolls within the same frame. Only Go to Date uses the large bottom-floating `FloatingModal` calendar variant; its height follows calendar + header + Today content and it has **no internal vertical ScrollView**. Neither modal replaces the system-native calendar or tab owner.
- Calendar: *actual* native iOS `DatePicker` graphical calendar for single date, `MultiDatePicker` for multiple dates, with OS month/year wheel interaction. On unlinked iOS builds, Expo UI's built-in graphical DatePicker is used for single date and as a multi-date selector with removable selected-date chips until the native MultiDatePicker is installed. Web/Android/PWA use the accessible fallback.

## One selector, one detail layout
- `MealChoiceField` wraps `SelectionField` for Source Meals and Destination with identical neutral outline, row spacing, value alignment, menu anchor and feedback. iOS native `NativeValueMenu` renders one `Toggle`-based compact system check style for single and multi; only dismiss-on-select differs. Oversized leading checkmark icons are **rejected**.
- Source Meals (Copy Day) lists **only categories actually logged on the source day**; defaults to all available, optional multi-filter, preserves original meal categories. Destination lists all four valid meal targets. Copy allows multiple destination choices, Move only one.
- Total is a neutral, transparent bordered wrapper matching Destination. “Show Foods” reveals entries within the same scroll area, automatically scrolls to the final entry and keeps the sheet's height stable.
- Food details: subdued centered meal dividers with thin lines, small food-title typography, weight/volume on the second line, full existing macro strip on the third. Do not place quantity on the right of title.

## Platform, style and data parity
- Use semantic `tokens.ts` for typography roles and radii. Never apply a global font-size rule to compact widgets/food rows/chart labels. The existing blue accent/neutral surfaces remain unchanged in the modal migration. A FoodNoms-referenced orange/near-black/pale-gray light/dark palette is **under discussion**, not an approved token migration; preserve metric-semantic colors until separately approved.
- Preserve identical content, data values, snapshot/nutrition math, action semantics and state across web, mobile web, installed PWA, Android and native iOS, except OS-supported rendering/native gestures.
- Native glass is system-drawn, not hand-highlighted. Preserve 44pt touch targets where possible, safe areas, Reduce Motion/Transparency, dark mode, focus and VoiceOver. No new warnings in touched components.
- Require before/after positive/negative source checks and actual native/device/browser screenshots or interaction tests when available. User visual acceptance is separate from build passes.
