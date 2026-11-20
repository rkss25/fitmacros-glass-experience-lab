> **21 NOV 2026 — CAP SUPERSEDED ONLY:** The user accepted the native, incremental line wrapping described below, then specifically requested **four visible rows**, internal scroll starting at row five, and a globally centered **No Results** state that does **not shift** as the editor height changes. The [four-line limit and stable empty-state corrective](IOS_QUICK_SEARCH_FOUR_LINE_CAP_AND_STABLE_EMPTY_2026_11_21.md) is the current source contract for row limits and empty-state scroll geometry. The historical five-line examples below are not the current cap; keep the rest of the approved native ownership and reflow unchanged.

# Quick Search — native multiline geometry / single-row incremental growth

**Date:** 21 November 2026  
**Pinned GitHub main:** `5a01c59c0ba1945f211d507fee5b655aeea7eaac`  
**Evidence:** The user provided two actual iPhone screenshots: `IMG_6851.png` showing the initial Quick Search glass bar with text/placeholder not optically centered, and `IMG_6852.png` showing the expanded two-row writing area still presenting the long typed string on a single line instead of gaining a line as wrapping demands. The user explicitly wants native-feeling chat-style one-line-at-a-time growth.

## Why the previous implementation failed

`LoggingModal.tsx` previously forced the same multiline iOS-backed `TextInput` to **44pt** in compact state and to at least 44pt expanded, and then asked `onContentSizeChange` to derive the next frame size. The 44pt native multiline text frame was effectively **top-aligned by iOS** even when `textAlignVertical='center'` was supplied, so adding GlassSurface padding did not vertically center the initial placeholder. In expanded mode the 44pt field and constrained-size feedback allowed the typed contents to remain visually one line with wasted writing space despite the outer pill growing to two rows.

The existing React Native `TextInput multiline` on iOS is itself backed by UIKit. **Do not add a parallel SwiftUI control or new editor** just to make this native, because changing input identity risks focus, cursor, input-method and accessibility regressions. The problem is this caller's constraint/measurement wiring, not a demand to replace React Native's native text entry.

## Canonical corrective

One owner remains `src/ui/LoggingModal.tsx` using shared pure geometry in `src/ui/taskDockGeometry.ts`:

1. **Compact**: one persistent native TextInput using a **30pt one-line text frame** (18pt font, 26pt line height, small baseline allowance). The same 48pt native Liquid Glass pill owns the background; the *pill* centers its one-line editable frame vertically via `justifyContent:'center'`. Do not try to vertically center the inner native multiline text content with iOS `textAlignVertical` — its default is top. The Plus and Mic/Ask remain in their existing 44pt overlay action row, genuinely centered in the 48pt pill.
2. **Two-row expansion trigger**: preserve the pre-existing passive, accessibility-hidden compact-width measure and `quickSearchNeedsExpandedComposer`. As soon as typed text exceeds the actual narrow space between Plus and Ask/Mic, the same persistent TextInput moves to the **full-width upper writing row**; the original actions move to their real bottom row. No extra input, reparenting, or expand/collapse button.
3. **Line-by-line editor**: A second *noninteractive Text layout measurement* reads the actual line breaks at the **expanded text width** (`composerWidth - 2 × (outer 4pt inset + inner 12pt text inset)`). This is a native Text layout event, not a second text field. `quickSearchInputGeometry(lines)` controls the native editor's visible frame from **30pt for one line**, adding **26pt for each additional wrapped line** (30, 56, 82, 108, 134pt for normal font size). It recalculates downward on deletion. Five visible lines is the cap, with the native multiline view scrolling thereafter. Larger accessibility fonts derive line height from the measured native line geometry rather than assuming 26pt indefinitely. Explicit trailing newlines are measured by an invisible zero-width character after the newline.
4. **Avoid broken feedback**: No `onContentSizeChange` from the already constrained TextInput determines its own height. Line height comes from passive native `Text.onTextLayout`, and its width remains stable while the editor grows. Both metrics share `quickSearchEditorMetrics` typography. The native TextInput retains its `value`, `onChangeText`, focus, caret, keyboard submit, IME and accessibility, with one persistent instance.
5. **Scroll and rest states**: Shared `taskDockContentClearance(searchInputHeight,composerStacked)` accounts for the physical height above the keyboard and results, adding 26pt exactly per additional visible line, then removing it as the editor contracts. Empty resets return to the compact 30pt editing frame and `scrollEnabled=false`, without altering the 48pt glass pill, 16pt keyboard gap, root safe-area, glass curvature or external X/Scan button.

## Explicit preservation

Do not touch all-source `No Results Found`, the existing category matching/ranking/caps, the page-one Favorite/Recent/Suggestion rows, native Search-role Plus tab, Logs, Library, grouped menu lists, Voice Log sheet, camera, native Liquid Glass material, theme, or unrelated business logic. No opaque backing, new modal, custom visual keyboard, timer/fake transition or hard border. The change is one native-entry sizing correction, not a new feature.

## Regression and release gates

The focused geometry regression checks **30 → 56 → 82 → 108 → 134pt** for 1–5 measured lines, line 6 scrolling, deletion reducing height, font scaling, expanded-vs-compact measuring widths, stable full-width input identity, one native GlassSurface, compact `justifyContent:'center'`, no longer using the 44pt frame feedback path, unchanged keyboard gap and unchanged global no-results behavior. The iOS source doctor is updated.

**NOT DEVICE-VERIFIED**: The iOS New Architecture, keyboard, actual native TextInput composition, hidden Text layout events, high-frequency typing, Korean/Arabic/emoji IMEs and native scrolling after five visible lines must still be verified in an Xcode Release build on the user's iPhone. A GitHub source commit does not prove visual behavior. Run `npm run ios:doctor`, `npm run typecheck`, `npm run test:app`, `npm run lint` in a current local checkout, rebuild with the existing installer, then capture compact empty/short, narrow trigger, two, three and five lines, long unbroken text, paste, backspace, keyboard dismissal and refocus. Do not regress the all-empty results handler and the Voice modal.

**Reference:** React Native TextInput documentation (`multiline`, `onContentSizeChange`, `textAlignVertical` and native keyboard behavior): https://reactnative.dev/docs/textinput.
