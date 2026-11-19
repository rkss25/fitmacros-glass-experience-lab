# iOS Edit Goals fixed-sheet native header + Log Food section rhythm
**Date:** 19 November 2026  
**Pinned source:** `2b128c3cb2bf067f26db09d669664263ddced32e`

## Actual iPhone evidence / user request

The user's latest Edit Goals photo (`IMG_6834.png`) confirms that after the rejected top/bottom custom overlays were removed, the native fixed sheet still has (a) no scroll-responsive Liquid Glass in the title/X/Check area, so scrolled content overlaps the controls, and (b) a hard cutoff at the bottom of the native-sheet content host. The Log Food photo (`IMG_6835.png`) confirms its page-one sections feel visually too tight compared with the established Logs screen. The user also confirms that Library and Log Food's earlier full-screen structural black bars are gone. Do not regress them.

## Ownership correction — shared source, no new visual system

**Native fixed sheet:** `src/ui/ModalPresentation.tsx` remains the SINGLE `FixedModal` owner using `@expo/ui/swift-ui` `BottomSheet`, `RNHostView`, `Group`, and native sheet detents. Preserve its existing sheet height and top position, native X and Check buttons, all content, 78pt header height, 17pt horizontal inset, inner content paddings, dirty-dismiss handling, and fixed-modal full width. The shared existing `HeaderChrome.EdgeBlur` is rendered **inside the existing 78pt header**, behind the title/actions, at scroll progress greater than zero only. It uses exactly the same Apple `expo-glass-effect` and graded optical fade already used by `Shell` in Logs. Do not add `ModalHeaderBlur` wrappers, `ModalFooterBlur`, separate shaded header/footer panels, backdrop/tint/shadow hacks, another scroll owner, or a new glass implementation.

**Bottom native sheet safe area:** `Group` gains Expo SDK 58's documented `ignoreSafeArea({edges:'bottom',regions:'container'})` modifier, allowing its flexible RN-hosted ScrollView to reach the actual sheet bottom rather than ending at an internal SwiftUI container safe-area boundary. It does **not** ignore the top or keyboard safe area. The existing internal `paddingBottom:Math.max(insets.bottom,8)+spacing.lg` remains intact to keep the last content reachable; no visual bottom overlay is added. This is a source-level hypothesis for the hard cutoff; real device acceptance is mandatory.

**Shared primary section geometry:** `src/ui/tokens.ts` now owns `sectionHeading` with `minHeight:44`, `fontSize:18`, `fontWeight:'500'`, matching the EXISTING Logs `MealSection` visual geometry exactly. `MealSection` reads these tokens without changing any of its actual dimensions. `LoggingModal` applies the same token to Favorites, Recents, Search, and every page-two grouped result heading. The existing `sectionStackGap=14`, `spacing.xs` title-to-card gap, food-list rows, card heights, count caps, action behavior, and color/material remain untouched. Do not add page-specific arbitrary margins.

## Preserved accepted screens

- Library main already uses the Logs `Shell` scrolling system; **no Library source changed**.
- Log Food + Search glass dock, native Plus/Scan/X controls, focused 16pt keyboard gap, width, first/second page navigation, keyboard avoidance, scroll-behind, and rest position are **not changed**.
- No new dark bar, bottom glass overlay, extra floating panel, secondary gradient or custom backing screen.
- No adjustments to calendar/date/Go To Date, simulator, food quantities, nutrition, user favorites, route structure, native tabs, native menu ownership, Android/web or Vercel.
- Keep the existing React Native + SwiftUI/UIKit hybrid architecture; do not describe the whole sheet body as SwiftUI-native when it is RN hosted.

## Source regression gates and open native gates

Focused source checks require the native `BottomSheet` ownership, ONE top `EdgeBlur` within the existing nativeHeader, scroll gating, absence of opaque header/footer overlays, safe-area modifier, preservation of existing internal paddings/height, and exactly four shared Log Food heading uses. The Logs heading source consumes the identical token.

**PENDING (not tested here):** TypeScript/lint/project tests, Xcode/Pods/device build, sheet SwiftUI modifier rendering, bottom sheet native safe-area behavior, actual top Liquid Glass scroll activation, iPhone light/dark color/contrast, accessibility/touch, all FixedModal consumers (Edit Goals, Copy/Move, etc.), both Log Food pages including keyboard and extreme scrolling, and no new console warnings. Do not label any of those passed from source checks.

**Physical iPhone acceptance:** (1) Edit Goals at rest/mid-scroll/end with correct top-only glass behind header, no overlap of text/X/Check, no hard bottom line or rounded-inset footer, with all rows reachable; (2) Log Food Favorites/Recents/Search and page-two section headings aligned vertically with Logs, normal section rhythm, no artificial big gaps, native dock/keyboard unchanged; (3) Library, Logs, Insights remain visually identical to the accepted checkpoint. If the native modifier fails to remove the hard bottom edge, capture native sheet view bounds rather than inventing a new rectangular blur.
