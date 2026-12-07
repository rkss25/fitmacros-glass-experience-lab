# Library alignment screenshot corrective — 7 December 2026

Pinned base eb6b4009bb6f2f5d7bff0650b52734cc0f3e1e63. Source corrective; native acceptance open.

User supplied an actual dark-mode Ingredients screenshot showing a visibly low search text baseline and empty-state composition. The previous source-only centering check did not prove visual centering.

## Scope
- The compact PageHeader row was 62pt, but Shell reserved 74pt for the header. Share SECONDARY_SCREEN_HEADER_HEIGHT between PageHeader and the Library category Shell headerRowHeight prop. The default main/other Shell consumers remain unchanged. The existing flexible category-content region centers the entire shared empty composition above the bottom search. No device-specific offset or new empty renderer.
- SearchField glass mode uses the existing Quick Search compact 30pt input height and 26pt typography line-height, explicit center alignment and zero vertical padding within the 48pt glass row; expand vertical touch slop to the original row height. Keep the 20pt search glyph, one native input, horizontal close transition, glass proximity, query and keyboard behavior. Ordinary search mode retains 52pt minimum height and original styling. Verify native baseline and larger text, as the screenshot does not establish the UIKit cause with certainty.
- Preserve all three Library category names, old route aliases, shared list and editor, Plus trigger, FixedModal, Quick Search, food data, RH-0 and prior corrections.

## Validation gates
Focused source and exact commit comparison only; native iPhone, full dependency/typecheck/lint/app suites and visual acceptance not run. On device compare the placeholder and typed text with the magnifying-glass vertical axis; verify the complete empty state centered between actual header and dock, with search no-match, keyboard, orientation, light/dark, larger text and VoiceOver. Confirm adequate hit targets and no clipping or console noise.

## Plus remains open
User again reports no color change. The diagnostic native selection trial 9fc05407fce98cd7c2742ef4a36ff920e080b532 is not on main. The published Search-role trigger still prevents native selection. No evidence identifies whether the user installed the detached trial. No navigation change in this correction; native testing is mandatory before promoting a selectable Search trigger, because it may move the previously rejected highlighter or flash the blank action route. The trial must be reapplied to the latest main after this delivery.
