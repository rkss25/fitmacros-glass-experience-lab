# Native iOS header clipping + Quick Search keyboard clearance — 19 November 2026

**Pinned baseline:** `acb2f96bbcada8114d09b5c411c162616a06bf02`  
**User evidence:** iPhone screenshots `IMG_6813.png` (Log Food), `IMG_6814(1).png` (Library), `IMG_6815.png` (focused Search or Ask); screenshots show an abrupt horizontal bar below the persistent header and a dock directly touching the keyboard.  
**Scope:** correct only the native scroll/header ownership and Quick Search keyboard gap while protecting every other approved screen component. No web, PWA, Android, new animations, arbitrary spacer patches, or date/calendar work.

## Root cause

Earlier deliveries aligned header heights and `sectionStackGap=14` but did **not** unify the scrolling viewport. `Shell` gave `scrollContent=false` a hard outer `paddingTop:headerBottom`. The nested SwiftUI `List` and Log Food ScrollViews therefore started **below** the header, and their own viewport clipped rows at a solid horizontal edge. The scroll-driven `EdgeBlur` above it could not feather the native list's clipping boundary. Changing section gaps alone could not fix this.

`LoggingModal` applied `paddingBottom:inputFocused?taskDockKeyboardPadding():spacing.screen` on a `KeyboardAvoidingView` with `behavior='padding'`. That component independently owns/rewrites its own bottom padding as the keyboard moves. It was the wrong place to enforce the visual keyboard gap. The intended token existed, but the screenshot showed it was not reflected in final layout.

On the SwiftUI List, the default section top margin was also layered on top of `listSectionSpacing(sectionStackGap)`, adding visual separation beyond the Logs standard.

## Canonical ownership and corrections

| Owner | Correction | Preserved |
| --- | --- | --- |
| `Shell.tsx` | Introduced one optional **native scroll-under-header** mode for complete native lists. A native/fullscreen-task scroll viewport now reaches the top of the screen, with the reserved header clearance inside its scrolling content through `ShellContentInsetContext`. RN nested `ShellContentScrollView` and the native SwiftUI List consume the same header-bottom + `spacing.base` content inset. | Logs and Insights existing `Shell` ScrollView, header height 74pt, header actions, `EdgeBlur`, navigation, safe-area bottom, content max widths |
| `NativeGroupedList.ios.tsx` | Uses edge-to-edge Host only when opting into the shared under-header mode, moves the header clearance into the FIRST scrollable native section's top margin, zeros further section-top margins and keeps `listSectionSpacing(sectionStackGap)`. | Native `insetGrouped` List, Lucide icons, 12pt row vertical insets, native accessibility / actions, section header data and empty messages |
| Library main, Settings hub, Notifications | Opt into the shared scroll-under-header mode because their **entire content** is one native List. | Existing grouped data, destinations, actions and design |
| Library category detail | Deliberately **not** opted in: its separate SearchField is currently outside the native List, so forcing full-viewport scrolling would strand that field behind the header. Requires explicit UX migration if it exhibits a related issue. | Search, sort, empty states, editor |
| `LoggingModal.tsx` | Removes top/bottom spacing from the KeyboardAvoidingView itself where a scroll container owns the header inset and the keyboard behavior owns padding. The dock's child wrapper carries `marginBottom:inputFocused?taskDockKeyboardPadding():0` so a real 16pt focused gap cannot be overridden. | Resting dock position, two glass surfaces, active width, one search input, SectionStack spacing, voice/barcode/photo/manual/save flows |

## Independent verification gates

- New and updated source assertions prohibit outer `Shell` padding clipping on the opt-in routes, require a true scrolling inset for both SwiftUI and nested RN, prohibit putting keyboard-gap padding back on the KAV, and protect three Log Food pages plus native menu and List density.
- Executable `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run ios:doctor` **NOT RUN in the GitHub-connector environment**; tests are authored, not represented as executed.
- Xcode/SwiftUI compilation, Expo Host `ignoreSafeArea` effect, native-tab scroll position, keyboard arrival animation and resulting physical 16pt dock gap **NOT VERIFIED**. The visual failure stays OPEN until new screenshots/device QA confirm correction.
- Specifically compare Logs, Library main and Log Food header while scrolling near the top; check no rectangular header edge or chopped row title, native List initial first-section placement, all page backgrounds light/dark, Search keyboard opening/closing and separation, plus navigating back to Logs without stale scroll opacity.

The previous implementation's source-only “PASS” label does not override contradictory physical screenshots. Future fixes must correct shared layout ownership, not simply revise arbitrary section spacing values.
