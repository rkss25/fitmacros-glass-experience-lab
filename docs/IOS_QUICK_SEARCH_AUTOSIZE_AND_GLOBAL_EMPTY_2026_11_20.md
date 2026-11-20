> **Superseded composition detail, 21 November 2026:** The height-only implementation described below did NOT provide the user-requested full-width writing row; it kept the input squeezed beside Plus and Ask. Its all-source empty result handler remains approved and intact. The accepted corrective source candidate is documented at [Quick Search composer reflow](IOS_QUICK_SEARCH_COMPOSER_REFLOW_CORRECTIVE_2026_11_21.md). Consult that document for the current auto-reflow, measurement and scroll-clearance contract. This note preserves the original implementation history rather than silently rewriting it.

# Quick Search — auto-growing composer + one global no-results state

**Date:** 20 November 2026  
**Pinned GitHub main:** `338a85cde3d9a53d44add40b4af044166cde5e53`  
**User visual evidence:** User supplied (1) fitmacros Search or Ask showing a long, clipped one-line message above the iOS keyboard, and (2) Foodnoms' expanded multiline input with one centered global no-results state. Use the latter as an interaction/visual reference only. Do not introduce Foodnoms' external AI estimation behavior or brand copy.

## Authorized change 1: one composer dynamically expands and contracts

The current `LoggingModal.tsx` sets `TextInput.style.height=44` and `GlassSurface.style.height=48`, forcing lengthy queries into a single horizontally scrolling line. The new **single existing `TextInput`** uses `multiline`, `onContentSizeChange` and the single `taskDockGeometry.quickSearchInputHeight()` computation. It grows naturally from **44pt input height** to **132pt maximum** (a safety limit for the iOS keyboard/smaller screens) and contracts as content is deleted. After reaching its safety limit, the field scrolls internally rather than covering the page/header or keyboard. The glass parent has a **48pt minimum**, not fixed height. Plus, Ask/Mic, Scan/Close retain existing actions, icons and appearance and are bottom-aligned in the floating dock as the input becomes taller. There is **no expand/collapse button, second textbox, extra glass shell, separate editor or modal**.

The `Search` return key keeps the earlier single-line submit/blur semantics by explicitly using RN's supported `submitBehavior="blurAndSubmit"` with a multiline input. The native `onContentSizeChange` API is supported specifically for multiline fields (React Native official docs: https://reactnative.dev/docs/textinput). The existing `KeyboardAvoidingView`, shared `BottomTaskDockTransition`, **16pt focused keyboard gap**, root safe-area origin, Query/Ask and X/reset behavior are unchanged. `taskDockContentClearance(inputHeight)` adds only the height above the original 44pt input to page-two scroll-bottom clearance so results can scroll fully above the taller composer, then removes that extra space as text is deleted. Page one's unchanged single-line resting clearance remains the original source. Reset and fresh entry immediately restore the minimum input height.

## Authorized change 2: one truly empty result state

The existing five page-two data sections (`Previously Logged`, `Top Results`, `Foods`, `Recipes`, `Meals`) remain untouched in the `logFoodSearchSections` data model, source-specific ranking, Show More logic and selection flow. A small pure `hasLogFoodSearchResults(sections)` examines all five complete arrays **before** presentation caps are applied. For a nonblank query with **zero matches in every source**, the page renders one centered, unboxed `SharedList.ListSearchEmptyState` with a neutral search icon, `No Results Found` and the truthful help text `No foods match your search. Try another name or use Manual Entry.` instead of five repeated empty cards/section headings. The page's existing scroll viewport owns the centering; do not create a solid filler block, hard border, floating overlay or new scrolling owner.

For **any result in any section**, the existing grouped section layout and per-section rules stay unchanged. Page-one Favorites/Recents/Search empty placeholders remain their distinct feature-specific state. Empty initial query is not treated as a user no-results event. No external AI capability, persisted data, fake food or new API introduced.

## Owners and preservation

- `src/ui/taskDockGeometry.ts`: single, pure dynamic input geometry, five-line maximum and scroll-bottom clearance tracking the same geometry.
- `src/ui/LoggingModal.tsx`: existing one text input, native glass dock and one conditional page-two layout.
- `src/ui/SharedList.tsx`: small reusable unboxed consolidated search empty state alongside existing empty-row and create actions; do not replace their semantics.
- `src/domain/logFoodDiscovery.ts`: pure aggregate results predicate; no matching/ranking changes.
- Regression tests and `scripts/verify-ios-only-source.mjs` protect layout contracts; hardening docs kept in sync.

Do not alter the just-approved Voice Log bottom sheet, native Plus tab visibility, floating Quick Search rest placement, fixed/floating other modals, Library/Settings grouped row sizes, date navigation, Logs meal rows, food business logic or native gestures.

## Acceptance / evidence

**Source checks and model tests** should verify 44 → 74 → 132 → 60 → 44 on content changes; no repeat text input/expand button; 48pt dock minimum, dynamic result scroll clearance and unchanged keyboard safe-area gap; true aggregate-empty logic; no made-up AI claim; partial-result categories, sorting/caps and selection intact. Source checks cannot prove actual text wrapping, VoiceOver Dynamic Type behavior, native keyboard animation or iPhone visual parity.

**Mac/iPhone tests still required:** `npm run ios:doctor`, `npm run typecheck`, `npm run lint`, `npm run test:app`, Release bundle/install then iPhone QA. Test: empty input; 1 → 2 → 3 → 5+ lines with deletion/paste; very long text; iOS keyboard Search key; pressing Ask and Close; Quick Search from page one and page two; results with one populated source vs five empty; resetting query; rotating device and large Dynamic Type. Confirm dock stays above keyboard, no clipped/cut text or jumping, and one centered global empty state only for all-empty searches.

**Status:** source-only candidate until executable Mac checks and iPhone user acceptance. Do not label Xcode/installation/visual rendering as verified.
