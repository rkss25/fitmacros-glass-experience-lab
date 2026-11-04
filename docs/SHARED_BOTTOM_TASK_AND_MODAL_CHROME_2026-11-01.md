> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Previously approved 650pt bottom tasks, FixedModal 90% sizing and hiding the top header were superseded. Preserve compatible date and meal semantics, not those presentations. No source rollback, deletion or user visual acceptance is implied.

---

> **PRESENTATION SUPERSEDED (1 November 2026):** See [current canonical date/task contract](CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md). Old 650pt scroll, dual picker presentation, Copy All destination field, and unlimited inline Copy Day food preview are historical. FixedModal 90% and top-nav concealment remain binding.

# Shared bottom-task modal, canonical selection fields and FixedModal chrome

**Authority:** explicit user approval, 1 November 2026. **State:** source candidate; native build/device approval pending.

## Modal taxonomy (exactly two types plus fullscreen camera)
- Existing **FloatingModal** gains `variant="bottom-task"` with consistent fixed-height (650-point cap, adapted to available device size), bottom position, horizontal inset, system-safe bottom padding, X / centered title / blue 44-point Check, and internal scrolling. No third modal component. Outside-tap and X cancel; Check submits. This is an **explicit exception** to older default FloatingModal no-X guidance.
- **Copy**, **Move**, **Copy Day** and **Go to Date** now use the same bottom-task variant. The calendar uses the existing single-date or multi-date native adapter where linked; fallback remains functional elsewhere. Copy and Move retain original callbacks, original meal/destination options, submission gates and Copy multi-select vs Move single-select. Copy Day retains exact snapshots, multi-date selection, compact read-only meal-grouped preview, and one-pass gate.
- **Go to Date** is now draft-only until Check; X cancels, Today changes draft (not current Logs date).
- A bottom-task visually **covers the native bottom tab bar** with its modal panel, instead of toggling Expo NativeTabs.hidden: Expo documentation warns dynamically hiding the tabs may remount the navigator and reset state. The underlying tab structure/active selection does not change. FloatingModal centered and anchored variants remain unchanged.
- **FixedModal** returns to **90% of usable viewport** across platforms; do not increase height to cover top headers. A small shared registry `modalChromeVisibility.ts` hides the pre-existing main-screen title/subtitle and persistent native glass action pill **visually without unmounting or changing layout** while a FixedModal is active. Restore only after actual UIKit dismissal on iOS (or exit completed elsewhere). Full-height scroll, safe-area padding, modal's own X/title/Check, and top blur remain.
- Standard FixedModal corner token returns to `radii.fixedModalTop` (no width-based 38–48px override). This corrects the rejected 96% edge into status area.

## One canonical field / value menu
- `SelectionField.tsx` owns the complete one-row card: static label left, trailing value/select target right. It is reused by Destination and FormDropdowns (ordinary dropdowns and date field).
- `NativeValueMenu.ios.tsx` is the native iOS SwiftUI Menu owner; its **pure SwiftUI HStack label** contains selected value and SF Symbol chevron.up.chevron.down, avoiding the previously broken RNHostView measurement/overflow. It supports checked multi-select toggles that stay open and single-select buttons that dismiss. `NativeDestinationMealPicker.ios.tsx` is only an adapter into this shared primitive.
- Web/PWA/Android retain anchored FloatingModal option rows where appropriate and the same static card geometry. No duplicate per-field layout or unrelated full modal.

## Protected
Unified five-tab native Liquid Glass navigation, one header capsule (Logs four actions, other screens one), all icons, nutrient/food data handling, existing logging, Add/Copy/Move business semantics, scroll positions and other modal types.

## Validation required
- Positive/negative source owner checks, TypeScript, zero-warning ESLint, focused tests and full parity/browser tests where executable.
- Physical iPhone: FixedModal 90% + top header truly hidden and restored after dismissal without flash; bottom task obscures tab bar without resetting tab state; consistent fixed geometry for four workflows; X/Check; scroll to many foods; native picker actually draws selected meal and up/down icon in one card; menu selection/dismiss; Copy multi-select and Move single-select; dates across months; accessible actions; keyboard and orientation. Xcode/physical device evidence cannot be inferred from Vercel.
