# Glass Lab - active shared UI experience contract

**Authoritative from 11 November 2026.** See [architecture / phased plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md) and [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). Previously required fallback whole-glass capsule bloom, 1.13x scale, 190 ms hold and identical contextual-menu/page-list anatomy are **SUPERSEDED**. Historical source is preserved by Git.

## Shared fitmacros quality
Keep the same premium app: screen/section/content structure, consistent spacing and typography roles, blue accent, neutral surfaces, nutrient palette, accessible labels, identical data, feature outcomes, and polished purposeful non-glass motion. Share callbacks/state/components only when the abstraction makes sense; do not duplicate work to simulate native pixels. User-visible improvements must not regress the fallback to an unstyled prototype.

## iOS presentation
System-first SwiftUI/UIKit `NativeTabs`, `Menu`, `ContextMenu`, `List/Form/Section` (where integration is appropriate), `BottomSheet`, linked UIKit `UICalendarView` (with system graphical DatePicker fallback), `Toggle`, `Button`, native navigation/dialog primitives. Prefer OS-provided appearance, Liquid Glass, animations, press states, hover/selection, dismissal, gestures and accessibility. Don't hand-author system-material physics or override navigation backgrounds. Actual linked Expo/native support and real-device evidence required.

## Fallback presentation
Same polished brand experience and ordinary interactions. Use flat/opaque premium surfaces where glass is iOS-only. Remove imitation iOS glass blur, halo, rim/bloom and glass-specific scale/dwell. Preserve valuable shared screen/data transitions, expand/collapse, reorder, chart animations, standard tap and focus feedback, and responsive layouts. Contextual menus use distinct compact popup styles; page Settings/Library lists have grouped semantics and straight inner separators. Difference in system-owned interaction is expected, not a parity failure.

## Protected current source intentions and implementation gaps
Five iOS native tabs Logs/Insights/+/Outlook/Library. Task Copy/Move/Copy Day functionality and native graphical dates/native Toggle checked options remain. Fixed task modal must not hide original header or violate safe area; exact shell implementation must be reviewed for available native primitives. Preserve #007AFF light, #0A84FF dark, light #F2F2F6/white and dark #000000/#1C1C1D with elevated #2C2C2D, all metric hues. The old RN fallback imitation rims/halos and glass-command dwell were retired in Phases 3–4, and Phase 5 consolidated touch lifecycles at source level. Genuine rendered/browser/native interaction evidence is still **NOT TESTED**; see [Phase 6 report](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md).

## Acceptance
Review rendered same-data experience on actual platforms: visible controls, functional routes, click/tap reliability, dark/light, responsive, reduced motion/transparency, accessibility. Report real native/build/browser evidence independently from code presence. During exploratory UI no regex geometry test should freeze unapproved style. See [quality gates](QUALITY_GATES.md).

## Current Phase 2 source implementation roles (device validation pending)
- iOS genuine grouped Settings and Library page lists: `NativeGroupedList.ios.tsx` under non-scrolling `Shell` content; the selected destinations, category/recents data and edit actions share semantics with existing fallback RN grouped rows.
- iOS simple Notifications: native `BottomSheet` via `NativeNotificationsSheet.ios.tsx`; same content/data with fallback `FixedModal`. Native `NativeAdaptiveHeader` remains Apple system-owned under Reduce Transparency instead of synthetic RN feedback.
- Multi-step Copy/Move/Copy Day, Food Details, and scenario editors retain their measured `FixedModal/FloatingModal` for source/destination correctness, lifecycle retention, keyboard/safe area and original header. Native `Alert.alert` handles dirty-dismiss; native graphical `DatePicker/MultiDatePicker`, Menu/Toggle and segmented control remain the approved native owners. No blanket RN-to-SwiftUI rewrite of complex forms, and no claim of actual Swift device PASS until user tests.
- See [exact Phase 2 implementation and exceptions](PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md). Phase 4 source de-glassing is completed while premium ordinary motion remains; user/device visual acceptance is still pending.

## Source ownership clarification — 12 November Phase 4
`GlassSurface.tsx` is the one shared semantic material owner: `GlassView` only on supported native iOS, ordinary **opaque** role finishes plus conventional offset elevation on fallback. Avoid a second glass renderer, helper rim/halo SVG, translucent shadow glow or CSS backdrop filter. `HeaderChrome.tsx` keeps the shared scroll-readability role but uses native optical glass only for iOS; web/PWA/Android share a theme-aware neutral SVG veil. `FloatingModal` retains anchored/centered behavior with ordinary timing instead of native-glass-like spring presets. Keep all state/actions/data/labels shared; never reduce fallback to an unstyled flat prototype. See [Phase 4 ledger](PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md).

