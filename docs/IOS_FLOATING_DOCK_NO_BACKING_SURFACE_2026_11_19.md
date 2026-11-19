# Native iOS floating Quick Search: no backing footer — 19 Nov 2026

## Physical screenshot failure

The prior 16pt keyboard-gap fix was visible, but the Quick Search glass pill sat on a solid rectangular band and the results were clipped at the dock boundary. Source-level spacing checks incorrectly treated this as done.

## Shared ownership correction

- `src/ui/BottomTaskDockTransition.tsx`: the **same** existing dock transition owner now positions its wrapper absolutely at the bottom of the screen, with `pointerEvents="box-none"`, no background, no border, no blur, and no new material.
- `src/ui/LoggingModal.tsx`: the existing dock child is also positioned as a transparent absolute overlay, preserving its two existing native glass controls, their dimensions, side insets, accessibility/actions, and `marginBottom:inputFocused?taskDockKeyboardPadding():0` for the physical 16pt keyboard clearance.
- `src/ui/taskDockGeometry.ts`: `taskDockScrollClearance` reserves sufficient **inside-scroll** bottom clearance for the existing 48pt floating dock, keyboard gap, and scroll affordance. Both Log Food content pages use this token. No opaque footer or view is reserved beneath the scrolling results.
- No native GlassSurface styling, Shell background, header, calendar, Library, nutrition, source data, native tabs or navigation was changed.

**Global rule:** structural layout owners (Shell, transition wrappers, safe-area and keyboard-avoidance containers) may manage geometry but must not create visible backing panels, borders, or rectangular cutoff edges behind native Liquid Glass. Actual content cards and deliberate app canvas backgrounds are not forbidden. Do not solve a glass appearance problem by adding another glass layer.

## Validation / open gates

Source assertions check transparent overlay ownership, absence of background/border/shadow in the dock wrapper, both pages' internal scroll clearance, preserved native glass controls, and the 16pt keyboard margin. **No Xcode, iPhone keyboard animation, screenshots, accessibility, or runtime build was available for verification**; these gates remain OPEN. Verify light and dark, keyboard closed/open, Search Page 1/2, scroll-behind, bottom-most item reachable, keyboard gap and side margins on the actual device before claiming visual acceptance.
