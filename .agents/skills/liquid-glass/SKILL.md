---
name: liquid-glass
description: "Mandatory native-iOS Liquid Glass and shared UI ownership for tabs, menus, modals, calendars and interaction feedback."
---

# Canonical liquid-glass skill — current

**Governing authority:** `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, the actual pinned source, and the user's current approved task. Workflow A (`github-direct-main-delivery`) is default; Workflow B (`github-connected-local-delivery`) requires explicit user selection and never starts automatically. Old experimental contradictory rules are archived at `docs/archive/LIQUID_GLASS_SKILL_PRE_RECOVERY_2026-11-01.md`, not active. Do not modify `fitmacros-prod`.

## Trigger
For native and cross-platform Liquid Glass, navigation, menus, modal sheets, date selection or feedback work.

## Prerequisites
Read current engineer/UI contracts and the current pinned GitHub source. Inspect relevant `NativeTabs`, native header capsule, `GlassSurface`, `FloatingModal`, `FixedModal`, `DateCalendar`, `MealChoiceField`, `NativeValueMenu`, and platform fallbacks. Respect direct screenshot evidence.

## Procedure
1. Native iOS uses one UIKit Expo Router `NativeTabs` owner for Logs · Insights · + · Outlook · Library. Preserve native Liquid Glass motion, original icons and approved period tabs. Never add fake `Slot` glass, detached Plus, second bar or opaque mask; preserve the existing route/action behavior.
2. Preserve ONE adaptive native SwiftUI header capsule and its system-owned interactive glass feedback, without JS scaling or glass distortion. On fallback, use the canonical usePressPop motion to scale the complete pressed action region (icon and bloom together), while its 44pt hitbox and the shared capsule remain stationary. Do not restore glyph-only feedback. Preserve scroll-triggered title shrinking/tagline reveal.
3. Copy Food/Meal, Move Food/Meal and Copy Day use the header-aligned `FixedModal` with X/title/Check and scrollable Total; its top sits **1 point above the real header capsule**, clamped below the camera safe area. Do **not** hide the header; the sheet simply covers it. Total scroll-to-end remains functional. Only Go to Date uses a **content-height, non-scrollable** large bottom-floating `FloatingModal` `calendar` variant with X/Check, Today and the native system graphical calendar. Preserve safe areas and the existing header lifecycle.
4. Native iOS calendar is the actual system SwiftUI graphical `DatePicker` or `MultiDatePicker`, including native month/year selection, never a manually coded native 42-day grid. Web/PWA/Android retain an accessible date fallback. Unlinked iOS uses native Expo UI DatePicker with selected-date chips for multiple dates.
5. Native meal dropdowns use ONE `MealChoiceField` + `NativeValueMenu` with compact system `Toggle` checked items in both single and multi modes; only dismissal policy changes. No oversized leading Button checkmark glyph. Preserve Copy Day source filters, Copy destination multi and Move single.
6. Total has a neutral translucent-outline field role matching Destination. Meal divider text stays compact and food data stacks name → quantity → macros. Preserve exact source data semantics, nutrition and duplicate-submit protection.
7. Check touched iOS/Android/web/PWA rendering, dark mode, dynamic accessibility, keyboard, safe area, focus and reduced motion where executable. Clearly distinguish source tests, Vercel web deployment, native Swift build and user visual approval.

## Output
One owner/consumer map, exact changed paths, explicit positive/negative assertions, real test results and pending native/device acceptance.

## Acceptance
Native supported controls are genuine system UI; no duplicate renderer or rejected visual pattern remains; cross-platform behavior is preserved. Do not claim native PASS without actual device evidence.

## Recovery
Reinspect pinned source and actual screenshots, correct the canonical owner rather than adding competing exceptions, use the selected guarded workflow and maintain active docs/cleanup ledger.

8. Apple native `continuous` corners are reserved for `FloatingModal` / `FixedModal` shells; ordinary cards, wrappers, day selector, and header pill wrappers use circular rounding. All fallback surfaces use circular rounding. Set FoodNoms-inspired **theme surface colors** only: light `#F2F2F6` canvas / white cards, dark `#000000` canvas / `#1C1C1D` cards and `#2C2C2D` raised modal cards. Never replace fitmacros' blue accent (`#007AFF` / `#0A84FF`) or the nutrient/meal palette with FoodNoms orange.

## Anti-pattern
No native custom glass imitation, extra tab row, opaque modal occlusion rectangle, oversized menu check, duplicate calendar, Copy/Move floating task sheet, viewport-percentage-sized Go to Date calendar, automatic local workflow fallback or unapproved production changes.

## Example
When Copy and Move menus differ, repair `NativeValueMenu` once; maintain the same native Toggle row style for both and test only single/multiple selection semantics.

## 4 November modal action geometry contract
Modal X and Check controls retain 44pt layout/touch slots. Both FixedModal and calendar FloatingModal derive mirrored side clearance from visible shell-top clearance using modalHeaderSideInset(shellRadius,rowHeight,controlSize,topPadding), with an independent curved-corner containment floor. Native continuous and fallback circular shell roles stay unchanged. Rendered visual and physical-device checks are independent release gates.

## 4 November cross-modal and fallback press parity
A shared rule means matching **between** modal types as well as within each shell: FixedModal and calendar FloatingModal action clearance is 16pt fallback / 17pt native, with existing 44pt layout slots and respective circular/continuous curves. Use usePressPop.runAction to retain a visible fallback region/material press response before commands can unmount it. Scale 1.13, one capsule, no additional glass button backgrounds. Native SwiftUI header material/motion remains the real system's responsibility; do not alter it to simulate fallback.

Fallback glass press visibility uses the 190ms interactionMotion token in the existing usePressPop for both standalone GlassControl and header action regions. Keep native iOS genuine system effects immediate; when iOS falls back, use the same visible dwell as web/Android. Route-guard delayed actions to prevent stale header dispatch.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.

## 6 November — header-only bounded feedback clarification
Supported native iOS always owns the one SwiftUI interactive glass capsule and native Menu; do not layer JS scaling or multiple glass buttons over it. All fallbacks, **including iOS Reduce Transparency**, use the existing RN context popup (not a hybrid native MenuView) and the canonical usePressPop owner. Single-action fallback: the entire original glass material/icon/bloom/rim/halo may scale as one, overflow visible, 44pt hit slot fixed. Multi-action fallback: common capsule remains unscaled and its clipped 44pt row contains a 38pt visual that grows at 1.13x without clipping. Use functional menu toggles and cancel stale queued press feedback on route/material changes; preserve synchronous browser Share. Test current-route action lists, interrupted/rapid taps, and rest/press/release frames on actual devices where available; source validation never proves native animation.
