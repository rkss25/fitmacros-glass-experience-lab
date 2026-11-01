# Native Liquid Glass Floating Menu — Phase 1 (2026-11-01)

Status: source implemented as candidate; native Xcode/runtime and user-device acceptance NOT TESTED.

## Approved scope
- Keep the existing 158×44 native iOS three-action header pill, all three glyphs, selected blue accents, unified five-item tab bar and date navigation.
- Logs and Insights header ellipsis invokes the actual iOS SwiftUI Menu anchored to the existing 44pt ellipsis trigger. The system owns menu presentation, transition, anchoring, dismissal and native accessibility semantics.
- Only the menu presentation changes; registered business actions are unchanged. Logs: Edit Widgets, Go to Date, Clear Day (native destructive action, retains original explicit confirmation). Insights: Edit Widgets. No extra glass material or standalone floating button is added.
- `src/ui/NativeHeaderMenu.tsx` owns the Expo UI `@expo/ui/community/menu` adapter (supported SwiftUI Menu on iOS). `src/ui/Shell.tsx` uses it only for the iOS ellipsis. Header action subscription is scoped to the persistent header so late registration is available from the first tap without refreshing the page tree.
- Web, installed PWA and Android keep the existing manual RN floating menu, same appearance and callbacks. Other page header icons/actions do not change.
- **The reusable `FloatingModal` and editable `FixedModal` remain custom React Native presentations.** Their genuine native iOS glass surfaces are not equivalent to a complete native menu or native sheet. Migrating anchored/embedded Copy/Move, modal input, dirty-confirmation and camera/voice lifecycles needs separate iPhone evidence and further approval.

## Evidence gates
- Source: native Expo UI owner, original actions/IDs, destructive Clear Day, no nested glass, a bounded 44pt trigger, existing web fallback. Updated source contract checks are not runtime checks.
- Typecheck/lint/web build: actual executed evidence and connected Vercel deployment are separate from source review.
- iOS physical device: native opening/closing toward trigger, repeated tap and outside-tap dismissal without unintended underlying actions, clear-day confirmation, Edit Widgets/Go to Date sheet lifecycle, rapid reopen, all four tabs, light/dark/Reduce Transparency, VoiceOver, narrow widths and iPad.
- Cross-platform: existing non-iOS menu tap/dismiss/actions, no introduced accessibility or console warnings.
- Native Expo UI MenuView has no iOS open/close callback; don't simulate native gestures, claim native interaction verified, or mask a tap-through defect with timers.
