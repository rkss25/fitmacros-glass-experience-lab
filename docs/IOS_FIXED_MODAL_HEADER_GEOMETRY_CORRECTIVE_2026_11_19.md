# FixedModal scroll-header geometry corrective — 19 November 2026

**Pinned baseline:** `c4d2343961fe4b3296a449da0a6e81604c9890a6`

## Real iPhone evidence

The user's newest Edit Goals screenshot shows `Active Metrics` still visible through and above the title/X/Check header during scrolling. The optically hard edge at the bottom of the fixed title area remains distracting. The previous implementation (baseline `c4d2343`) gave the native FixedModal top `EdgeBlur` only `headerHeight=78` of vertical coverage, while the approved Logs header uses **`headerBottom+28`**: a feather extending **28pt below its header**. Both should use one calculation. Separately, a reused native fixed-sheet `ScrollView` could retain an older scroll offset on reopen even while its header-glass state was reset, leaving content misaligned before new scroll events.

## Shared geometry owner

`src/ui/headerMaterialMath.ts` now owns `SCROLL_HEADER_FADE_TAIL=28` and `scrollHeaderGeometry(headerExtent,contentGap=16)`, returning:
- `contentStart=headerExtent+contentGap` — normal visible initial content clearance
- `fadeBottom=headerExtent+28` — optical tail below the fixed navigation row

With a 78pt native fixed modal and 16pt content gap, that is **94pt content start and 106pt fade bottom**. This is *not* a new margin; it expresses the prior content inset and correct Logs fade length in one canonical function. Logs `Shell` now reads the same geometry with its own real safe-area+74pt header extent, preserving its exact previous visual numbers. Modal scrollable/non-scrollable content and compact-size sheet math use the same `scrollChrome.contentStart` (no extra padding or modal height added).

`src/ui/ModalPresentation.tsx` moves its existing one `EdgeBlur` out of the title/control row into the **same existing top header overlay owner**, with `height=scrollChrome.fadeBottom` and top-scroll gating unchanged. The existing native glass material itself remains its **prior 62pt height** (`headerHeight-16`) through the shared optional `HeaderChrome.EdgeBlur.glassHeight` prop; only its optical gradient feather continues to 106pt. There is **no second GlassView**, filled rectangle, bottom fade, new shadow, black backing wrapper, changed sheet detent, or independent scroll owner. The fade is zero at its final stop to avoid a hard bottom border.

`NativeFixedModal` also keys its inner native-hosted RN `ScrollView` by a session counter that increments on each fresh presentation. The content now begins with a fresh scroll position rather than retaining a previous sheet session's offset. The compact header and fade states reset with that same presentation, preserving interactive dismiss/save.

## Protected and open

Unchanged: Library seamless scroller, Log Food pages and new 44pt section headings, existing Quick Search glass/keyboard gap, fixed sheet top position and width, native SwiftUI `BottomSheet` detent and bottom container safe-area setting, fixed modal X/Check controls, data/goal editing, calendar, native tabs, food logging and other app features. Shared fixed header applies to all `FixedModal` consumers, never a screen-specific Edit Goals patch.

Source-level gates: exact 78/16/28 geometry, Logs parity, one top optical layer, unchanged native glass material extent, no bottom overlay, and fresh scroll-session behavior. Update prior assertions that mistakenly required a fixed header blur to end exactly at 78pt.

**NOT verified by code inspection:** Xcode compile/Expo native module linking, RNHostView SwiftUI positioning, real blur rendering, actual section/title occlusion on scroll and reopening, light/dark contrast, VoiceOver, logging save, or fixed sheet bottom/full-width behavior. Physical iPhone approval is required before declaring the fixed modal final. If text still ghosts or overlaps on device, collect native scroll offset, RNHostView frame and SwiftUI sheet safe-area frame; do not pile on another arbitrary blur/offset.
