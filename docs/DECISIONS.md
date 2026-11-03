# Glass Lab — Durable current recovery decisions

**Authority:** current explicit user direction, [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), and live pinned source. Prior dated experiments are not active approvals; historical document: [archive](archive/DECISIONS_PRE_RECOVERY_2026-11-01.md).

## Locked product/UI decisions

- Preserve actual system-owned native iOS Liquid Glass. One five-position `NativeTabs` bar (Logs / Insights / + / Outlook / Library), single native adaptive glass header, genuine system metric-period selector, original icons and app routes. Never introduce a separate Plus, fake tab occlusion or new glass surface for every button.
- Native Source Meals/Destination use compact SwiftUI `Toggle` rows in `NativeValueMenu`. The selected Boolean must drive an idempotent update. Copy may select multiple meals; Move is single; Copy Day offers only populated original source meal categories, all initially selected, no synthetic All Meals.
- Native calendar uses OS graphical DatePicker / MultiDatePicker with system month/year controls; the unlinked-binary multiple-date fallback uses Expo UI graphical picker and removable chips; web/PWA/Android use accessible fallback.
- **3 November 2026 explicit user override:** Copy Food/Meal, Move Food/Meal and Copy Day use the existing 90%-height `FixedModal`; Total expansion scrolls inside it. Go to Date alone uses the large bottom-floating `FloatingModal` `calendar` variant, with content-driven (not 76%-screen) height and no internal vertical scrolling. Keep native DatePicker/MultiDatePicker, X/title/Check, Today draft, safe areas and the existing data semantics. This supersedes the 1 November shared bottom-task layout decision.
- Press material and animation are role-owned: fallback header press grows the active glyph, **not** glass bounds; floating menu rows use the existing `MatteAction` feedback. Selection state is independent from transient pressed state. No global typography/scale/opacity replacements.

- **Palette proposal pending separate visual approval:** Screenshot samples are approximately Light canvas `#F2F2F6`, card `#FFFFFF`, warm orange `#EC5F2B`; Dark canvas `#000000`, card `#1C1C1D`, warm orange `#EC602B`. These are reference colors, **not** fitmacros palette approvals. No theme tokens or metric-semantic colors change in the modal migration; establish contrast, semantic-role and native-glass treatment before future adoption.

## Recovery and ownership decisions

- `Shell.tsx` is the persistent header/fallback popup owner; `NativeAdaptiveHeader.ios.tsx` owns the actual native glass capsule and system-native contextual menu. `NativeActionMenu` remains an intentional native bridge for other menus. `ModalPresentation.tsx` owns task and anchored modal presentations. These differ in interaction/lifecycle; **do not collapse them speculatively** without rendered/input evidence.
- Header registration key tracks menu presentation semantics and share text, not temporary inline callback identities. Stable delegates read latest callbacks.
- Keep historical regression coverage where still valid; update **obsolete assertions to current approved behavior**, and replace obsolete mutation fixtures with active invariants. Never alter application source merely to appease superseded source-text assertions.
- Preserve Workflow A guarded direct `main` as default; Workflow B is explicit opt-in only. Upstream workflow skills are immutable. No GitHub Actions, new cloud development sandbox, production changes, package churn or unapproved branches/PRs.
- No source test substitutes for device, browser, accessibility or user visual acceptance. Execute the consolidated cross-phase validation only after implementation, per user direction; source assertions may run during phases.

See [audit and deletion manifest](RECOVERY_REPOSITORY_AUDIT_2026-11-02.md), [current state](CURRENT_STATE.md) and [handoff](HANDOFF.md).
