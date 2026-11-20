> **21 November 2026 — typography/inner alignment corrective:** The two-row reflow described below worked on the user's actual iPhone, but the first shipped visual still used an undersized 15pt text field nearly flush against the top curve. The newer [shared typography and spacing correction](IOS_QUICK_SEARCH_EDITOR_TYPOGRAPHY_SPACING_2026_11_21.md) supersedes its *inner text geometry only*, using 18pt/26pt matching text and wrap measurement plus spacing that preserves the bottom button alignment. Preserve the two-row behavior described here; do not interpret this as approval of the previous typography.

# Quick Search composer reflow — actual full-width writing area

**Date:** 21 November 2026  
**Pinned source:** `1fea12b0066c360a7c4339d5ac2fda6fd3fe6cb4` on GitHub `main`.  
**Scope:** Correct the user's iPhone-observed failure in Quick Search, without revisiting the already approved consolidated global no-results state.

## The misunderstanding and the observed failure

The preceding delivery `1fea12b` increased only the TextInput's **height**. It left Plus, the narrow text column, and Ask/Mic arranged side-by-side inside one row. Even if the narrow TextInput height increased, the editable region never gained the **full horizontal width** needed for multi-line writing. This did not match the user's supplied Foodnoms layout reference (text full width on top, Plus/Ask underneath) and was explicitly rejected by the user in a new iPhone screenshot. No user-facing expand/collapse button was requested.

## Correct interaction contract

1. **Compact:** one 48pt-minimum native Liquid Glass pill; Plus on the left, text in its normal center area, Mic or Ask on the right, with the existing separate Scan/X glass action beside the pill.
2. **Auto expansion by horizontal overflow:** when the text would wrap or exceed the **actual compact space between the controls**, the *same TextInput instance* becomes an independent **full-width writing row** within the same single glass pill. Under that row, the same Plus and Mic/Ask controls sit on a distinct 44pt **bottom action row**. No user-pressed expand arrow/button, secondary text editor, additional glass view, modal or overlay-backed task bar.
3. **Grow / shrink:** while expanded, native `onContentSizeChange` grows and shrinks the text height between 44pt and a practical 132pt internal-scroll safety cap. When the text is deleted to fit the original compact width, the controls return inline and the pill returns to 48pt. Keyboard focus and typing must persist through both layout changes; do not conditionally remount or reparent the TextInput.
4. **Stable criterion:** a separate **noninteractive, accessibility-hidden Text measurement**, not another TextInput, always measures the current query against the ORIGINAL compact width, derived from the actual glass width and the measured trailing action width. `quickSearchNeedsExpandedComposer` handles line wrapping, explicit newline and an unbroken line wider than the available space. Do not assess wrap against the new expanded width: that would cause repeated expand/collapse oscillation.
5. **Keyboard and results:** the existing shared `BottomTaskDockTransition`, root safe-area ownership, 16pt focused keyboard gap and single glass/background owner remain unchanged. Results' scroll clearance gains the height of the second action row and longer text only **while the composer is stacked**; it returns to baseline when compact. The X remains a separate floating 48pt action. Ask/Mic, native photo menu, Scan, search and submission behavior remain the existing actions.

## Architecture and protected areas

- `src/ui/taskDockGeometry.ts`: canonical compact-width geometry, wrap decision, input height and result-scroll clearance.
- `src/ui/LoggingModal.tsx`: one existing `TextInput` and one `GlassSurface`. A small action row occupies its own normal-flow space in the expanded state; in compact state that same action row is positioned over its reserved left/right input padding **inside** the single glass control. This is not an additional absolute dock or cover; no second scroll/keyboard owner.
- `tests/app/quickSearchAutosizeAndUnifiedEmpty.test.ts`: pure geometry and text-wrapping regression, actual one-TextInput/full-width-row source assertions, collapse and keyboard safeguards. Any earlier source assertions that assumed the composer can only be one fixed row must be revised to the new contract.
- `scripts/verify-ios-only-source.mjs` and governance/hardening docs stay synchronized.

Do NOT modify the already approved global no-results behavior, source-based grouping/caps, food selection, Library/Settings row sizes, Voice Log bottom-floating modal, native Plus visibility, calendar/fixed/floating modals, Logs, nutrition, tracking data or brand styling.

## Validation

**Source-level:** verify one input survives either layout, compact width accounts for live button widths, inline overflow/reflow, long unbroken strings, deletion/collapse, no expand control, one glass shell, preserved actions, keyboard 16pt gap, and result clearance. The previous height-only source checks were insufficient to establish this visual contract.

**Physical iPhone acceptance (open):** Install the updated Release build. Focus an empty Quick Search: it should remain compact. Type a phrase that fits: no change. Type beyond the narrow inline width: same pill expands into full-width text above Plus and Ask. Continue for 2–5 lines, paste long content, backspace to one line: it contracts automatically with continuous focus and cursor. Repeat with an unbroken string, large text, long food names, both dark/light, results and no-results states, Ask, Mic, X/reset, and close/reopen. Confirm keyboard margin stays 16pt and no result is permanently hidden. Only a real device recording can establish the precise transition/geometry; do not label this source commit as an iPhone pass.

**Release gates:** `npm run ios:doctor`, `npm run typecheck`, `npm run lint`, `npm run test:app`, Metro bundling, Xcode Release build, device install and accessibility/console inspection are distinct gates and remain pending until actually executed.
