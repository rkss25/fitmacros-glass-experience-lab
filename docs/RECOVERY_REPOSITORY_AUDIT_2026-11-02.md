# fitmacros Glass Lab — 2 November recovery repository audit

## Scope and evidence

Pinned public GitHub `main` commit `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3`; complete recursive tree `73d9fee50fbf544fd7d263d0a2f942e334ba9451` (not truncated). Inventory: 466 tracked files, 88 `src/ui/`, 87 `tests/app/`, 18 browser specs, 12 validation scripts, 122 `docs/`, 8 agent roles and 20 canonical skills. Source was read using the connected GitHub repository; no local Git clone/working-tree modification occurred.

## Root causes found

1. Many source-text tests were written for rejected or subsequently replaced UI. Selected assertions required an `All Meals` or detached Plus-era layout, `GlassEffectContainer` / `buttonStyle('glass')` per-action optics, a native More tab, variable state of a dismissed `MoreSheet`, old `NativeValueMenu<Choice>` and the old fallback header glass transform. The approved source uses five native tabs with + action, `buttonStyle('plain')` under **one** capsule glass effect, `MealChoiceField` and native `Toggle`, current navigation to Settings, and icon-only fallback press growth.
2. `tests/ui-parity-contract.test.mjs` referenced removed source paths such as `src/ui/NativeDetachedLogAction.ios.tsx` and mutations that no longer matched source; such mutations do not test a live regression. An old parity validator required the discontinued fallback header `scaleX` and other legacy signatures. Replace the mutated targets and reject true current regressions.
3. Active state/handoff/ledger documents were appended repeatedly and sometimes used stale “current” baselines and overbroad native tab remount theories. Current documents now carry one coherent snapshot and the explicit deferred validation status.

## Canonical owner/consumer map

| Responsibility | Source owner | Current consumers / reason retained |
| --- | --- | --- |
| System iOS navigation | `app/(main)/_layout.ios.tsx`, `app/(main)/log.tsx` | Logs, Insights, +, Outlook, Library and the deferred sheet-return trigger |
| Header actions | `Shell.tsx`, `headerRegistration.ts` | All main screens' `ScreenHeader` descriptors and fallback anchored popup |
| Genuine native header material | `NativeAdaptiveHeader.ios.tsx` | Persistent `Shell` header on supported iOS; one system `glassEffect` |
| Native contextual menu | `NativeActionMenu.tsx`, `NativeHeaderMenu.tsx`, `NativeMealActionMenu.ios.tsx` | Meal row/bulk actions and native fallback header menu; underlying system presentation |
| Floating and fixed sheets | `ModalPresentation.tsx` | Copy, Move, Copy Day, Go to Date, Details, Notifications; different bottom task and fixed lifecycles |
| Shared meal/date fields | `MealChoiceField.tsx`, `NativeValueMenu.ios.tsx`, `DateCalendar.ios.tsx` | System checked menus and month/year graphical picker, preserving fallback semantics |
| Optical and matte feedback | `GlassSurface.tsx`, `usePressPop.ts`, `MatteAction.tsx`, `useMattePress.ts`, `FlatIconAction.tsx`, `tokens.ts` | Native glass, fallback popup rows, widgets, flat utility glyphs, semantic press/selection roles |

## Blast radius and action

Only historical source-contract tests, the parity script, and four living status/governance documents were edited; one audit report documents the boundary. No `app/` or `src/ui/` runtime file, native Swift source, dependency, asset, product domain, navigation or production repository was modified. Tests were **corrected, not blindly disabled**. No deletion is justified without runtime and import-chain proof; deletion manifest is empty. Current Git history preserves rollback to the pinned starting commit.

## Validation schedule and statuses

Candidate diff and source-assertion checks can certify *what changed*, not running or rendered correctness. Run app-test suite, lint, typecheck, workflow/agent/parity verification, web export, existing browser tests and physical iOS/Android/PWA/accessibility checks during the user-approved **one consolidated validation campaign after all phases**. All unexecuted tests and devices are **NOT TESTED**; the latest Vercel status must be fetched for the exact published commit and is not a replacement for device QA.

## Open items

- Native one-tap delivery and UIKit host/gesture traces may still need physical-device debugging.
- Fallback menu position/interaction needs rendered wide/narrow, keyboard, dark/light and reduced-motion checks; never infer visual acceptance from source.
- The older `MoreSheet` module and any unreferenced legacy owners may be deleted only after proven dead references, route/deep-link/device checks and explicit removal plan. A source-only inventory is not sufficient.
- Some historical tests may still fail for reasons unrelated to the corrected obsolete assertions. Do not claim all 87 app tests passed without running the whole suite.
