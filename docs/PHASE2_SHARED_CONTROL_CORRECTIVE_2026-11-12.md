> **12 November implementation and sequencing update:** The earlier instruction not to advance to Phase 3 is superseded by the user's development-first decision. Native corrective ownership is consolidated with Phase 3 shared ordinary motion and measured field layout: [consolidation ledger](PHASE2_PHASE3_SOURCE_CONSOLIDATION_2026-11-12.md). Swift/iPhone acceptance remains pending.

# Phase 2: shared-control corrective implementation (12 November 2026)

## Latest user sequencing override — 12 November 2026
The historical instruction not to advance to Phase 3 until iPhone acceptance is **superseded for sequencing**. Continue remaining Phase 2 source fixes and Phases 3–6 development/cleanup, maintaining engineering checks before one integrated device/visual acceptance. Swift calendar compilation and iPhone verification remain PENDING.

**Authority:** explicit latest user screenshots and feedback, `docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md`, `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`, active UI/engineering contracts and current `main`.

**Starting HEAD:** `8adf20f6db5aff96b4567d757282b21a53c14d6e`. **Workflow:** A direct guarded `main`. **Scope:** isolated Glass Experience Lab, not production fitmacros. This record describes source work only, not native visual acceptance.

## Screenshot-driven root causes and changes

| Failure shown on iPhone | Actual ownership problem | Corrective source |
| --- | --- | --- |
| Library quick-action menus lost icons | We attempted custom `RNHostView` icon content inside SwiftUI `Menu` item `Button`; Expo's native SwiftUI menu actions support `Button label` plus `systemImage`, whereas custom trigger content is different | `NativeAdaptiveHeader.ios.tsx` returns to native `Button` label/systemImage. `app/(main)/library.tsx` supplies each action's native icon and original shared Lucide semantic icon. This is one **shared menu action model**, platform-owned rendering; not duplicate callbacks. Native SF art can vary from Lucide shapes, so visual acceptability remains open. |
| Clear Day confirmation different from Discard | `FixedModal` used native iOS `Alert.alert` while Clear/Delete used custom `FloatingModal` | New `ConfirmationActions.tsx` shares message typography, row geometry, button styling and action semantics across Clear Day/Delete/Discard. For dirty edits a `FloatingModal embedded` stays INSIDE existing `FixedModal`, avoiding two competing UIKit Modal presenters; normal Clear/Delete use the same FloatingModal and shared actions. Keep Cancel and destructive behavior/data integrity. |
| Current day vs selected calendar day differ from desired | SwiftUI graphical `DatePicker/MultiDatePicker` does not expose arbitrary calendar day-cell styling; today may be displayed with a white-filled highlight even when it is not selected | Existing local module `FitmacrosCalendar` now uses Apple's native UIKit `UICalendarView` for **both** single and multiple selections, with native tint/selected-date controls and system month/year navigator. Date-only JS props and value callbacks retained. Web/Android fallback calendar explicitly renders **today** in accent text without a fill unless selected, and **selected dates** in blue with white numerals. The *exact native today/selected appearance must be checked on-device*, not assumed; Apple's system today styling is not freely overridable by this API. Older native builds without linked module continue using Expo's graphical DatePicker. |
| Copy Day field selection value floats above label and compresses awkwardly | A separately-sized SwiftUI Host rendered the value while React Native `SelectionField` laid out the left label; independent baselines/anchor ownership | `MealChoiceField.tsx` + `NativeValueMenu.ios.tsx`: a single SwiftUI Menu label HStack owns `Source Meals`, selected value and chevron within the same outlined 54pt field; fallback keeps the same one-row selection field, no 52pt compact variant. Shared choices, state, Copy Day source filters and destination semantics unchanged. |
| Notifications panel is too tall and individual cards are inconsistent | `NativeNotificationsSheet.ios.tsx` forced 90% sheet height regardless of content, while Shell rendered notification items as separate rounded cards | Native sheet detent height now derives from item count with a screen cap, preserving scroll for long lists. `Shell.tsx` uses one shared grouped notification body with consistent internal separators on both platforms and less aggressive text weight. Native sheet retains its own standard dismiss behavior; no duplicate data model. |
| Small button variants / inconsistent CTAs | Go to Date's Today CTA had a narrower 112x44 pill separate from the task action pattern; Source Meals had compact layout | Today CTA now uses a readable 168x50 role-specific pill, while fixed/floating header X/Check remain the protected 44pt circular controls. UI controls are role-specific, NOT arbitrary per-screen tiny variants. A global UI sizing redesign is NOT authorized. |

## Platform and functional ownership
- **Shared state/data:** food log, selected day, Copy/Move/Copy Day filters, notification list, confirmation semantics and callbacks, metric colors, seven Settings routes, navigation semantics and header menu definitions.
- **Native iOS:** Apple `Menu` and SF symbol action rendering, `UICalendarView` selection, UIKit-native month/year navigation, `BottomSheet` for Notifications, native Liquid Glass control material.
- **Fallback:** coherent screen hierarchy, selection/value row, accent/selection date grammar and meaningful ordinary motion; no newly added Liquid Glass imitation.
- **Preserve:** five native tabs, source IDs and nutrition math, simulator and demo data, dirty edit/cancel behavior, safe areas, original header visibility, 44pt modal header controls and user-approved menu semantics.
- **No dependency changes or new visual assertion tests.** Preserve engineering/domain tests. Do not reintroduce tests for provisional styles.

## Exit evidence: separate and honest
1. Source commit and diff (only after guarded Workflow A publication).
2. TypeScript, lint and web export (only if executed in Vercel and recorded for this SHA).
3. Swift/Xcode compilation of the changed local `FitmacrosCalendar` module (**PENDING / not performed in GitHub environment**).
4. Native iPhone screenshots and first taps: quick-menu glyphs/selection, Clear Day vs Discard matched confirmation, UICalendarView today and selected dates, Copy Day aligned field/real menu choices, Notifications compact sheet and grouped content, single-callback actions.
5. Fallback/mobile-browser and Android/PWA rendered checks, keyboard and safe area, VoiceOver and Reduce Transparency/Motion, user visual approval — **PENDING until evidenced**.

**Known limitation:** A native system picker does not offer fully arbitrary coloring of its special "today" cell. UIKit system behavior is closer to the requested semantics than the prior SwiftUI graphical picker, but this exact state must be judged on physical hardware; do NOT claim pixel-perfect styling before that test. If the device still shows unacceptable native today treatment, the next change must be explicitly reconciled against native-first Apple-control ownership rather than silently drawing a bespoke JavaScript picker.

**Do not relabel Phase 2 complete or move to Phase 3.** The source corrective is provisional until this device evidence and user sign-off.
