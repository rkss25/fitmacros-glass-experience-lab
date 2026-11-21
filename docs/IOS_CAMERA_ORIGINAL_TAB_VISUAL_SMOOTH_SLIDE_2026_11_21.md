> **21 NOV 2026 — NATIVE MOTION SUPERSEDES ONLY THIS ANIMATION OWNER:** Real-device feedback confirms the React Native 190ms `Animated.timing` slider is not sufficiently fluid. The [UIKit-owned camera selection fill corrective](IOS_CAMERA_NATIVE_UIKIT_SELECTION_MOTION_CORRECTIVE_2026_11_21.md) now owns the white pill's movement using a local native ExpoView, while keeping **every original visual detail and all RN tap/long-press actions** in this document. The previous JS-timing assertions below are historical, not current implementation requirements.

# Camera — restore original tab visuals and smooth only the white selection pill

**Date:** 21 November 2026  
**Pinned main:** `566e9bc8cb59c281ee3a14e651791a3f1b99123c`  
**Actual device evidence:** The user's `IMG_6863.jpeg` screenshot shows the camera's Barcode | Meal Scan selector after the previous SwiftUI segmented-Picker replacement. The user explicitly rejected that visual change: **the initial selector interface was already correct** and the only desired improvement was a smooth selection movement. In the screenshot the original white Lucide Barcode icon is missing and the system Picker introduces its own dark/gray appearance.

## Scope and exact ownership

- Leave `CameraChrome.tsx` and its existing native `GlassSurface` **entirely unchanged**: same dark glass track, width `70%`, minimum `250pt`, maximum `360pt`, height `50pt`, radius `30pt`, padding `3pt` and bottom `30pt`. No second glass, no new wrapper, no resizing or moving elements.
- Replace **only** the unsuitable `src/ui/CameraModeSelector.ios.tsx` SwiftUI Picker internals with the **original** two React Native `Pressable` segments, using the existing Lucide `ScanBarcode` (18pt) and `Camera` (17pt), original Barcode / Meal Scan labels, active black `#151515` / inactive white `#FFFFFF` glyph/text colors, 15pt type, 7pt icon-label gap, 27pt pill corners, exact same click areas and original manual-barcode long press. This is intentional: the native material remains from the existing parent `GlassSurface`, but a SwiftUI system segmented control cannot be substituted without changing the user-approved UI.
- Move **only the selected white background**: one non-interactive white `Animated.View` with the original 27pt radius, half of the measured inner track width, and an animated `translateX` from left (Barcode) to right (Meal Scan) and back. Use the canonical `motion.selection=190ms` timing and a restrained cubic easing with `useNativeDriver:true`. Do not add a spring, bounce, scale, fade, visual deformation, custom gloss or another selection owner.
- Preserve first-frame appearance: `Animated.Value` starts at the real selected index. Until layout supplies the track width, the selected original Pressable keeps the original white fill. Once measured, the absolute selection background takes over at precisely the same position, without jumping from the wrong side.
- Preserve user motion accessibility: existing `useReducedMotion()` snaps the white fill directly into place when Reduce Motion is enabled. Pressables keep their accessibility labels/selected states and original mode/hold callbacks.
- The non-iOS file `CameraModeSelector.tsx` stays byte-for-byte unchanged, as do shutter/close native GlassControl, flash/gallery, FixedModal, live CameraView, capture, barcode scanning, Quick Search, other screens, shared tokens and app's global tab selection components.

## Regression and acceptance

Update the existing `cameraNativeGlassAndSegmentedMotion.test.ts`, `immersiveCameraFixedModal.test.ts`, and iOS source doctor to assert **original icons/colors/typography/layout**, one white sliding fill, no SwiftUI Picker, no spring, preserved hitboxes and mode/long-press callbacks, the 190ms shared timing, and Reduced Motion behavior.

**Source checks ≠ native QA:** Real bundling/Xcode build and camera iPhone performance are not verified in GitHub. On device, compare with `IMG_6861.jpeg` and `IMG_6862.jpeg` (approved original tab appearance) and `IMG_6863.jpeg` (regression): both icons must be visible with original white highlighted pill and dark glass rest state. Tap each mode repeatedly, observe the white pill smoothly slide across **inside the unchanged capsule**, then confirm correct photo/barcode mode, selected text contrast, no delayed hitbox/missed taps, no jumping on initial render, no new glass press animation and no impact on native glass shutter. Verify Reduce Motion setting and manual barcode hold.

**Supersedes:** Only the SwiftUI Picker selection subsection of `IOS_CAMERA_NATIVE_GLASS_PRESS_AND_SEGMENTED_MOTION_2026_11_21.md`. Its native glass shutter / close correction remains approved and must not be rolled back.
