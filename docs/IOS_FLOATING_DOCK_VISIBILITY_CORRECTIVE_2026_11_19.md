# iOS Quick Search — critical visibility and sizing corrective

**Pinned base:** `318efe95d22f01b7f29a269aa3e14b390d6e451c`.  
**User evidence:** Real iPhone screenshot shows **no Quick Search dock whatsoever** over the open keyboard. This supersedes any previous source-only assertion that the floating overlay delivery was visually correct.

## Root cause

The previous patch made BOTH `BottomTaskDockTransition` and its child `LoggingModal` View `position:'absolute'` with `left:0,right:0,bottom:0`. The child had no explicit height; it was removed from the parent's intrinsic layout, collapsing the native 48pt glass row and its width calculation. The outer absolute view also failed to explicitly own the standard application horizontal gutter, making sizing ambiguous.

## Single-owner correction

- Only `BottomTaskDockTransition` owns `position:'absolute'`. It explicitly uses `left:spacing.screen,right:spacing.screen,bottom:0`, preserving the same standard outer screen gutter as the pre-overlay functional dock. The wrapper is transparent, `pointerEvents="box-none"`, and does **not** paint a card, shadow, border or blur.
- The `LoggingModal` dock child returns to **normal flow** inside that one absolute wrapper. It preserves `taskDockExtraSideInset(inputFocused||screen==='search')` for the narrow idle and full-width active variants, and `marginBottom:inputFocused?taskDockKeyboardPadding():0` (16pt) for keyboard separation.
- The existing Quick Search glass pill keeps `height:controlSizes.confirmation` (48pt), plus/microphone, text input, 48pt scan/close glass button and existing actions. No new glass surfaces, layout timers, background panels, opacity animation, or route behavior.
- The two page content `taskDockScrollClearance` reservations remain inside their scrollable content, not in an opaque footer. All other screens and calendar/modal styles are unchanged.

## Verified vs open

Focused source checks: exactly one absolute dock owner, visible row has a natural 48pt height and explicit horizontal width, no painted backing surface, keyboard gap and scan/voice/Ask paths preserved. Existing native-dock contract tests updated to explicitly reject a second absolute positioning layer.

**NOT VERIFIED:** SwiftUI / React Native compilation, Expo native mounting, actual physical 48pt size, keyboard clearance, taps, idle/active states, VoiceOver, screenshots and real iPhone. Real device evidence must supersede these source checks. No claim of final visual acceptance.
