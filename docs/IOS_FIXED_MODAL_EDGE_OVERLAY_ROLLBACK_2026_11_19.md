# FixedModal optical overlay rollback — physical iPhone regression

**Pinned base:** `79ab33f0fa2ee0b9492f9cf7c14275f503ebc6ce`. This source recovery is based on user-provided iPhone screenshots showing severe large translucent top/bottom rectangles over Edit Goals. The earlier `79ab33f` edit claimed to restore soft scrolling but instead made the modal substantially worse.

## Confirmed origin

`src/ui/ModalPresentation.tsx` added a `ModalHeaderBlur` and `ModalFooterBlur` absolutely positioned above the existing RN ScrollView in the native SwiftUI `BottomSheet`. `src/ui/HeaderChrome.tsx` implemented each with an expansive native `GlassView` rectangle **and** an SVG `LinearGradient` with opacity against `fixedModalFill`. The result was not an Apple sheet-native scroll edge: two custom, filled-looking rectangular veils that covered content and produced hard horizontal boundaries. The bottom layer was especially excessive.

The blue-tinted panel visible through Quick Search in the supplied screenshot is separately explained by translucent native glass overlaying the underlying **Manual Entry** accent-tint button. The real glass bar itself is still visible and no keyboard-gap issue was reported in this screenshot. Do not touch the working Quick Search dock.

## Narrow recovery

- Restore `HeaderChrome.tsx` to the exact source from verified prior `0f8ae6ff` checkpoint, removing the new bottom-edge API and second SVG/Glass overlay. Preserve the existing shared `EdgeBlur` used by main-screen headers.
- Restore `NativeFixedModal` presentation logic to the prior checkpoint, removing both custom overlaid edge treatments, state and scroll event recomputation. Remove the **header's explicit solid fill only**; let the already-present `BottomSheet` `presentationBackground(fixedModalFill)` and `RNHostView` supply the same continuous sheet background without a separate painted band.
- Preserve `BottomSheet`, presentation detent, physical top position, 78pt header, native X/Check controls, ScrollView bottom-safe-area/internals, dirty-draft protection, transitions and content untouched.
- Keep the main Library code from `79ab33f` unmodified in this narrow rollback. Its persistent first-card/header collision remains an independently **OPEN** native geometry/scroll-state defect; no source-only claim of a fix. Do not modify the now-working Quick Search owners.
- Update tests/doctor to reject both custom rectangular optical overlays, rather than treating their presence as a success criterion.

## Explicit non-claims / acceptance

No Xcode build or physical-device rendering in the source environment. This rollback **removes the newly introduced visual disaster** but does **not** prove the earlier hard-scroll-edge issue or Library scroll-state overlap is fully resolved. Investigating a truly native soft scroll-edge treatment would require ensuring scrolling itself occurs within the SwiftUI sheet scroll hierarchy, rather than painting a custom rectangular `GlassView` above an RN ScrollView. Do not re-add synthetic gradient or backing layers as a shortcut.

**Required device acceptance:** Edit Goals at top/middle/end; no overlaid top/bottom veils, all rows visible and buttons reachable, full sheet width and approved vertical placement, scroll/touch/VoiceOver in light/dark; Library first row under header after tab switches and scroll; Quick Search bar visible resting/focused with preserved 16pt gap.
