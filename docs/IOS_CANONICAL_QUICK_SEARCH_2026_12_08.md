> **Superseded in part:** [9 December resting geometry correction](IOS_QUICK_SEARCH_RESTING_GEOMETRY_2026_12_09.md) overrides the persistent active-layout interpretation. Search page/outer X can persist, active geometry cannot. Long text stays expanded at rest.

# Canonical QuickSearch — 8 December 2026

Baseline: `b074e19a2caa728b8eb53a8de15363dda776f067`. Scope: Lab only; user-approved QuickSearch consolidation supersedes earlier separate voice/search dock behavior.

## Ownership

- `QuickSearch.tsx`: shared glass composition, persistent GlassSearchInput, compact/expanded measurement, action arrangement, text clear, session close, inline speech, accessibility semantics. Consumers provide query and explicit active/reset callbacks, not competing renderers.
- `LoggingModal.tsx`: suggestions, search/ranking, Ask interpretation, photo menu, barcode, existing confirmation/persistence; native fixed sheet remains host.
- `app/library/[category].tsx`: category results and secondary native page host; same QuickSearch for Ingredients, Dishes and Meals.
- `quickSearchKeyboard.ts`: shared external-store native keyboard lifecycle. Focus activates the search session but is not evidence that the keyboard has dismissed. WillHide retains keyboard clearance until DidHide; superseded transitions are rejected. Native viewport remains responsible for displacement; no synthetic animation, height estimate or navigation hiding.
- `taskDockGeometry.ts` / `BottomTaskDockTransition.tsx`: shared compact 48pt pill, resting 29pt and active 17pt margins, keyboard clearance 8pt, expanded-content reserve.
- `useInlineSpeechSearch.ts` / `NativeSpeech.ios.ts`: one leased microphone, cancellation and generation guard, native terminal event releases lease, editable transcript only.
- Remove `VoiceRecorderModal.tsx` and its exclusive Log Food state/callbacks. `SearchField.tsx` remains ordinary standalone search, without glass dock or inline speech duplication. Shared MatteAction accepts optional hitSlop for Ask's touch target without changing its visible accent.

## Behavior

Log Food rests with Plus, Mic and separate barcode action. Library rests with Search and Mic and a full-width pill. Focus or voice activates a session; outer Close remains until explicit exit, independent of keyboard, empty query, or speech phase. Clear text does not end the session or dismiss a visible keyboard. Voice cancels internally without exiting, or closes externally and resets. Stop transcribes, then hands off editable text and updates search results; only explicit Ask invokes interpretation. The same input remains mounted through recording and expansion. Passive measurements use both compact and expanded widths and reject stale epochs; four visible lines maximum, then internal scroll. Dynamic text sizing preserves measured row height. Existing native glass, theme, feedback, and native presentation owners remain.

## Root cause and evidence boundary

The prior dock accepted keyboardFocused as geometry authority; blur from keyboard Search changed the clearance before the native keyboard dismissal completed, while the native host continued changing its viewport. The new lifecycle separates these states. This is a source-supported cause, not a claim that physical-device settling has been reproduced or verified. Native geometry, cursor preservation and visual polish still require direct device evidence.

## Regression and acceptance

Focused tests cover both modes, explicit activation/clear/close, voice states and stale callbacks, repeated sessions and lease ownership, keyboard Search and interrupted transitions, four-line cap, stale measurement and scroll reserve. Historical source assertions that encoded the superseded separate Library/voice path are migrated to the new owner. Preserve catalog, diary durability, save context, camera, Ask, confirmation, and navigation regression coverage. No dependency, catalog, native project, persistence or navigation changes are authorized.

Source review and isolated syntax checks are distinct from dependency-backed typecheck/lint, full regression suites, native compilation, Simulator and physical-device verification. Run the existing repository checks on an environment with dependencies; unavailable checks are NOT TESTED, not passed. No production deployment, new CI or phone installation.

### iPhone acceptance order

1. Log Food and each Library category: compare resting/active spacing, focus, type, press keyboard Search, refocus; verify query, results, outer Close and final active bottom position.
2. Clear with keyboard visible and hidden; close and verify original resting state. Paste long text, delete rapidly, verify four lines/internal scroll, cursor and no flicker.
3. Record from rest and active keyboard; cancel with both X actions, Stop, transcribe, repeat. Check permission denial, background, interruption and route/modal dismissal. Verify transcript stays editable and only explicit Ask opens interpretation.
4. Verify photo menu, barcode, Ask, Confirm Food, durable logging, selected date and scroll; verify Library editors, catalog and favorites.
5. Light/dark, accents, large Dynamic Type, VoiceOver, Reduce Motion/Transparency. Native visual/keyboard and accessibility sign-off remains pending.
